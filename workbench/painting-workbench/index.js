/** Same-origin painting service bridge; submissions are never automatically retried. */
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { AsyncLocalStorage } from 'node:async_hooks'
import { setTimeout as delay } from 'node:timers/promises'
import { resolvePersona, personaState, personaPrompt } from './persona.js'
import { createStudio } from './studio.js'

const PREFIX = '/api/painting-workbench'
const allowed = /^(?:\/mcp|\/api\/(?:config|color-presets|upload|select-image|caption|restore|transfer|server-files|server-thumbnail)|\/api\/color-presets\/[\w-]+\/(?:image|thumbnail)|\/api\/jobs\/[a-f0-9]{32}|\/files\/[a-f0-9]{32}(?:-sr|-ct)?\.png)$/

/** Register a scoped bridge and an Agent tool sharing its operations. */
export async function apply(ctx, config) {
  const persona = resolvePersona(config.persona)
  const claimed = new WeakMap()
  ctx.on('agent/inbox/claimed', ({ agent, message, turn }) => {
    const previous = claimed.get(agent)
    if (!previous || previous.turn !== turn) claimed.set(agent, { turn, messages: [message] })
    else previous.messages.push(message)
  })
  const stateFor = agent => {
    if (!agent) return { active: false }
    const history = agent.session.deriveMessages()
    const ids = new Set(history.map(message => message.id))
    return personaState([...history, ...(claimed.get(agent)?.messages ?? []).filter(message => !ids.has(message.id))], persona)
  }
  const base = new URL(config.serviceUrl)
  if (!['http:', 'https:'].includes(base.protocol)) throw new Error('serviceUrl requires HTTP or HTTPS')
  const timeout = config.requestTimeoutMs
  if (!Number.isInteger(timeout) || timeout < 1000 || timeout > 120000) throw new Error('requestTimeoutMs must be between 1000 and 120000')
  const root = join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'storages', 'painting-workbench')
  await mkdir(root, { recursive: true })
  const file = join(root, 'tasks.json')
  let tasks = []
  try { tasks = JSON.parse(await readFile(file, 'utf8')); if (!Array.isArray(tasks)) throw new Error('Invalid painting task history') }
  catch (error) { if (error.code !== 'ENOENT') throw error }
  const studio = await createStudio({ root, request, getTasks: () => tasks, refreshJob: id => operation('job', { id }) })
  let writes = Promise.resolve()
  const personaContext = new AsyncLocalStorage()
  let noticeSeq = 0
  const notices = []
  const announce = (kind, key = kind) => {
    if (notices.some(item => item.key === key)) return
    const current = personaContext.getStore()
    notices.push({ seq: ++noticeSeq, kind, key, persona: current ? { enabled: current.active, intensity: current.intensity } : persona })
    if (notices.length > 32) notices.shift()
  }
  const controllers = new Set()
  const pending = new Set()
  let disposed = false
  const persist = () => {
    const data = JSON.stringify(tasks)
    const next = writes.then(async () => {
      const temp = `${file}.${randomUUID()}.tmp`
      await writeFile(temp, data + '\n', { mode: 0o600 }); await rename(temp, file)
    })
    writes = next.catch(error => { console.error('Painting history save failed', error.message) })
    return next
  }
  function request(path, options = {}, signal) {
    const promise = fetchRequest(path, options, signal)
    pending.add(promise)
    promise.then(() => pending.delete(promise), () => pending.delete(promise))
    return promise
  }
  async function fetchRequest(path, options = {}, signal) {
    if (disposed) throw new Error('Painting plugin is unloading')
    const url = new URL(path, base)
    if (!allowed.test(url.pathname)) throw new Error('Unsupported painting operation')
    const abort = new AbortController(); controllers.add(abort)
    const timer = setTimeout(() => abort.abort(new Error('Painting service response timed out; submitted task may still be running')), timeout)
    const forward = () => abort.abort(signal.reason)
    signal?.addEventListener('abort', forward, { once: true })
    if (signal?.aborted) forward()
    try {
      const response = await fetch(url, { ...options, signal: abort.signal, redirect: 'error' })
      const bytes = Buffer.from(await response.arrayBuffer())
      if (response.status >= 500) announce('unavailable', `http-${response.status}`)
      return { status: response.status, contentType: response.headers.get('content-type') || 'application/octet-stream', bytes }
    } catch (error) {
      if (!signal?.aborted && !disposed) announce('uncertain', 'connection')
      throw error
    } finally { clearTimeout(timer); signal?.removeEventListener('abort', forward); controllers.delete(abort) }
  }
  let mcpReady
  async function mcpRpc(method, params, signal) {
    const headers = { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'mcp-protocol-version': '2025-06-18' }
    const notification = method.startsWith('notifications/')
    const r = await request('/mcp', { method: 'POST', headers, body: JSON.stringify({
      jsonrpc: '2.0', ...(notification ? {} : { id: 1 }), method, params,
    }) }, signal)
    if (notification && r.status === 202) return
    if (r.status >= 400) throw new Error(`Painting MCP HTTP ${r.status}`)
    const body = JSON.parse(r.bytes.toString())
    if (body.error || !body.result) throw new Error(body.error?.message || 'Painting MCP returned no result')
    return body.result
  }
  async function mcpOperation(name, args, signal) {
    mcpReady ??= (async () => {
      const result = await mcpRpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'painting-workbench', version: '0.3.0' } })
      if (result.protocolVersion !== '2025-06-18') throw new Error('Unsupported painting MCP version')
      await mcpRpc('notifications/initialized', {})
    })().catch(error => { mcpReady = undefined; throw error })
    await mcpReady
    const result = await mcpRpc('tools/call', { name, arguments: args }, signal)
    const data = result.structuredContent
    if (result.isError || !data) throw new Error(data?.error || 'Painting MCP operation failed')
    return data
  }
  async function operation(action, payload, signal) {
    const path = action === 'job' ? `/api/jobs/${payload.id}` : `/api/${action}`
    const read = ['config', 'color-presets', 'job'].includes(action)
    if (!['config', 'color-presets', 'job', 'select-image', 'caption', 'restore', 'transfer', 'pipeline'].includes(action)) throw new Error('Unsupported action')
    const mcpName = action === 'pipeline' ? 'painting_process' : config.usePaintingMcp && action === 'transfer' ? 'painting_transfer' :
      action === 'job' && tasks.some(task => task.id === payload.id && task.action === 'pipeline') ? 'painting_job' : undefined
    let data
    if (mcpName) {
      const { source_result_id, source_image_id, repair_strength, ...params } = payload
      if (action === 'pipeline' && params.image_id && source_image_id && params.image_id !== source_image_id) {
        throw new Error('Choose one source image.')
      }
      const args = action === 'pipeline' ? { ...params, ...(source_image_id ? { image_id: source_image_id } : {}), ...(repair_strength ? { strength: repair_strength } : {}), ...(source_result_id ? { result_id: source_result_id } : {}) } : payload
      data = await mcpOperation(mcpName, args, signal)
    } else {
      const r = await request(path, read ? {} : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) }, signal)
      try { data = JSON.parse(r.bytes.toString()) } catch { throw new Error(`Painting service returned a non-JSON response (${r.status})`) }
      if (r.status >= 400) throw new Error(data.error || `Painting service HTTP ${r.status}`)
    }
    const id = ['caption', 'restore', 'transfer', 'pipeline'].includes(action) ? data.job_id || data.id : undefined
    if (id) {
      tasks.unshift({ id, action, createdAt: new Date().toISOString(), payload, state: data }); tasks = tasks.slice(0, 200)
      await persist()
    }
    if (data.status === 'error') announce('failed', `job-${data.id}`)
    if (action === 'job') {
      const entry = tasks.find(t => t.id === payload.id)
      if (entry) { const completed = entry.state?.status !== 'done' && data.status === 'done'; entry.state = data; await persist(); if (completed) await studio.complete(entry.sessionId, entry.id) }
    }
    return data
  }
  ctx.effect(() => ctx.webServer.register({ kind: 'prefix', path: PREFIX, handler: async (req, res) => {
    const rejection = ctx.connection.requestRejection(req)
    if (rejection !== undefined) { res.statusCode = rejection; res.end(); return }
    const reply = (status, data) => { res.statusCode = status; res.setHeader('content-type', 'application/json'); res.setHeader('cache-control', 'no-store'); res.end(JSON.stringify(data)) }
    try {
      const url = new URL(req.url, 'http://localhost')
      const studioResponse = await studio.handle(req, url)
      if (studioResponse) { reply(studioResponse.status, studioResponse.body); return }
      const path = url.pathname.slice(PREFIX.length) + url.search
      if (url.pathname === PREFIX + '/notices' && req.method === 'GET') {
        const after = Number(url.searchParams.get('after') || 0)
        reply(200, { notices: notices.filter(item => item.seq > after), pollIntervalMs: config.pollIntervalMs, persona }); return
      }
      if (path === '/history') { reply(200, { tasks }); return }
      if (path === '/operation' && req.method === 'POST') {
        const chunks = []; let size = 0
        for await (const chunk of req) { size += chunk.length; if (size > 65536) { reply(413, { error: 'Operation request exceeds 64 KiB' }); return } chunks.push(chunk) }
        const { action, payload = {} } = JSON.parse(Buffer.concat(chunks).toString())
        reply(200, await operation(action, payload)); return
      }
      if (path === '/mcp' || !allowed.test(new URL(path, base).pathname)) { reply(404, { error: 'Unknown painting endpoint' }); return }
      if (!['GET', 'HEAD'].includes(req.method) && !(req.method === 'POST' && new URL(path, base).pathname === '/api/upload')) { reply(405, { error: 'Unsupported method' }); return }
      let body
      if (req.method === 'POST') {
        const chunks = []; let size = 0
        for await (const chunk of req) { size += chunk.length; if (size > 26 * 1024 * 1024) { reply(413, { error: 'Image upload exceeds 25 MB' }); return } chunks.push(chunk) }
        body = Buffer.concat(chunks)
      }
      const r = await request(path, { method: req.method, ...(body ? { body, headers: { 'content-type': req.headers['content-type'] || 'application/octet-stream' } } : {}) })
      res.statusCode = r.status; res.setHeader('content-type', r.contentType); res.setHeader('cache-control', 'no-store'); res.end(r.bytes)
    } catch (error) { reply(error.status || 502, { error: error.message, outcome: 'unknown', nextStep: 'Check task history before resubmitting.' }) }
  } }), 'painting-workbench: bridge')
  ctx.effect(() => async () => { disposed = true; for (const c of controllers) c.abort(new Error('Painting plugin unloaded')); await Promise.allSettled([...pending]); await writes; await studio.dispose() }, 'painting-workbench: requests')
  /** Use only attachments already present in this Agent's committed user messages. */
  function chatImages(exec) {
    if (!exec.agent) throw new Error('Chat images require an active Agent session')
    const images = []
    const seen = new Set()
    for (const message of [...exec.agent.session.deriveMessages()].reverse()) {
      if (message.role !== 'user') continue
      for (const block of message.content) {
        if (block.type !== 'image' || !block.attachment || seen.has(block.attachment.attachmentId)) continue
        seen.add(block.attachment.attachmentId)
        images.push(block.attachment)
      }
    }
    return images
  }
  async function present(data, signal) {
    if (data.status !== 'done' || !data.result?.url) return data
    const downloadUrl = ctx.webServer.getOrigin() + PREFIX + data.result.url
    const response = await request(data.result.url + '?preview=1', {}, signal)
    if (response.status !== 200) return { ...data, downloadUrl, previewError: 'Result preview unavailable; download may be retried.' }
    const attachment = await ctx.attachments.saveImage({ data: response.bytes, mediaType: response.contentType.split(';')[0].trim(), name: `painting-${data.id}-preview.${response.contentType.startsWith('image/jpeg') ? 'jpg' : 'png'}` })
    return { status: 'done', id: data.id, kind: data.kind, downloadUrl, previewAttachment: attachment,
      modelId: data.result.model_id, checkpointStep: data.result.checkpoint_step,
      sourceResultId: tasks.find(task => task.id === data.id)?.payload.source_result_id,
      route: data.result.route, maskPixels: data.result.mask_pixels, scale: data.result.scale,
      originalSize: data.result.original_size, processedSize: data.result.processed_size,
      outputSize: data.result.output_size, reducedInput: data.result.reduced_input,
      replyHint: (data.result.route === 'preview_spots' ? 'Show the mask preview, explain that the overlay marks candidates, then wait for the user before making irreversible-looking edits to the depicted artwork. ' : '') + 'Deliver the returned image and download link first, then a short acknowledgement in the current conversation tone. Do not add quality judgments or follow-up offers unless requested.' + (data.result.route === 'repair_downsample_sr' ? ' State that the final image retains the input dimensions. The model processed a 256 x 256 bicubic copy and reconstructed 1024 x 1024.' : '') + (data.result.reduced_input ? ' Explicitly state that this result used a reduced-resolution copy and give the original, processed and output dimensions. Do not describe it as 4x the original upload.' : '') }
  }
  /** Import a generated PNG through the painting service's normal input path. */
  async function uploadImage(bytes, mediaType, name, signal) {
    const form = new FormData()
    form.append('image', new Blob([bytes], { type: mediaType }), name)
    const response = await request('/api/upload', { method: 'POST', body: form }, signal)
    const data = JSON.parse(response.bytes.toString())
    if (response.status >= 400) throw new Error(data.error || `Image upload HTTP ${response.status}`)
    return data
  }
  async function importPreviousResult(id, sessionId, signal) {
    if (typeof id !== 'string' || !/^[a-f0-9]{32}$/.test(id)) throw new Error('Invalid previous painting task ID.')
    const task = sessionId && tasks.find(entry => entry.id === id && entry.sessionId === sessionId)
    const suffix = task?.action === 'restore' ? 'sr' : task?.action === 'transfer' ? 'ct' : undefined
    if (!suffix) throw new Error('Choose a completed restoration or color transfer from this conversation.')
    // Recorded completions survive an upstream restart; other states must be checked live.
    const state = task.state?.status === 'done' ? task.state : await operation('job', { id }, signal)
    const path = `/files/${id}-${suffix}.png`
    if (state.status !== 'done' || state.result?.url !== path) throw new Error('The previous task has no completed image to restore. Check its status first.')
    const response = await request(path, {}, signal)
    if (response.status !== 200 || response.contentType.split(';')[0].trim() !== 'image/png') {
      throw new Error('The previous result image is unavailable. Choose another completed result or attach the saved image.')
    }
    const imported = await uploadImage(response.bytes, 'image/png', `painting-${id}.png`, signal)
    if (typeof imported.image_id !== 'string' || !/^[a-f0-9]{32}$/.test(imported.image_id)) throw new Error('The service did not return an input image ID. No restoration was submitted.')
    return imported.image_id
  }
  async function chatOperation(action, payload, exec) {
    const signal = exec.signal
    const sessionId = exec.agent?.session.id
    if (['pipeline','restore','transfer'].includes(action)) studio.assertReady(sessionId)
    if (action === 'chat-images') return { images: chatImages(exec).slice(0, 20).map((ref, index) => ({ index, ...ref })) }
    if (action === 'import-chat-image') {
      const refs = chatImages(exec)
      const ref = payload.attachment_id ? refs.find(ref => ref.attachmentId === payload.attachment_id) : refs[payload.image_index ?? 0]
      if (!ref) throw new Error('No matching user image in this chat. Ask the user to attach an image here.')
      const stored = await ctx.attachments.readImage(ref, signal)
      const data = await uploadImage(stored.data, ref.mediaType, ref.name || 'chat-image.png', signal)
      await studio.rememberImage(sessionId, data, ref.name)
      return { ...data, originalDimensions: ref.originalDimensions, attachmentId: ref.attachmentId }
    }
    if (action === 'history') return { tasks: tasks.filter(task => task.sessionId === sessionId).slice(0, 20), assets: studio.assets(sessionId) }
    if (action === 'wait') {
      if (!Number.isFinite(config.waitTimeoutMs) || !Number.isFinite(config.pollIntervalMs)) throw new Error('Configure waitTimeoutMs and pollIntervalMs for chat polling')
      const deadline = Date.now() + config.waitTimeoutMs
      let data
      do {
        data = await operation('job', { id: payload.id }, signal)
        if (!['queued', 'running'].includes(data.status)) return present(data, signal)
        await delay(Math.min(config.pollIntervalMs, Math.max(1, deadline - Date.now())), undefined, { signal })
      } while (Date.now() < deadline)
      return { ...data, nextStep: 'Task still running. Call wait again with the same id; do not submit a new task.' }
    }
    if ((action === 'pipeline' || action === 'transfer') && payload.source_result_id) {
      const source = sessionId && tasks.find(task => task.id === payload.source_result_id && task.sessionId === sessionId)
      if (!source || !['restore','transfer','pipeline'].includes(source.action) || source.payload.route === 'preview_spots') {
        throw new Error('Choose a processed image from this conversation, not a mask preview.')
      }
      const state = source.state?.status === 'done' ? source.state : await operation('job', { id: source.id }, signal)
      if (state.status !== 'done' || !state.result?.url) throw new Error('The source image job has not completed.')
    }
    let requestPayload = payload
    if (action === 'restore' && Object.hasOwn(payload, 'source_result_id')) {
      if (Object.hasOwn(payload, 'image_id')) throw new Error('Choose either an input image or a previous result for restoration.')
      const { source_result_id, ...params } = payload
      const image_id = await importPreviousResult(source_result_id, sessionId, signal)
      requestPayload = { ...params, image_id }
    }
    const data = await operation(action, requestPayload, signal)
    if (['caption', 'restore', 'transfer', 'pipeline'].includes(action)) {
      const task = tasks.find(task => task.id === data.id)
      if (task) {
        task.sessionId = sessionId
        if (action === 'restore' && payload.source_result_id) task.payload.source_result_id = payload.source_result_id
        await persist()
        await studio.recordTask(sessionId, action, payload)
      }
    }
    return action === 'job' ? present(data, signal) : data
  }
  ctx.effect(() => ctx.systemPrompt.section({ name: 'danqing.assets', order: 75, text: ({ agent }) => studio.context(agent?.session.id) }), 'danqing: session assets')
  ctx.effect(() => ctx.systemPrompt.section({ name: 'painting-workbench.persona', order: 80, text: context => personaPrompt(stateFor(context.agent)) }), 'painting-workbench: scoped persona')
  ctx.effect(() => ctx.tools.register({
    name: 'painting_workbench',
    description: 'Restore or upscale user images x4 with DiT4SR, and match reference colors with ColorFM, directly in this conversation. Import attached chat images, perform the requested operation, wait for the task, then show the returned image and download link in chat. When the user asks to continue restoring the last generated image, use the pipeline with source_result_id from a completed result in this chat for repair or upscaling. Check history or job if necessary. If multiple results could match, ask which one. Do not re-import the original user image for that request. Use pipeline for new upscaling requests so large images are tiled at native resolution, and for OpenCV spot removal. Use legacy restore only if explicitly requested. Read config for output caps. For white-spot removal, default to repair_white_spots, even when the user does not name a method. It selects whole-image model repair for 1024 x 1024 inputs and OpenCV for other sizes or a specified region. When the user explicitly requests OpenCV or preserving all unmasked pixels, select repair_spots. Use repair_downsample_sr for an explicit request to require that method on a 1024 x 1024 whole image. For a request to remove spots and then upscale, complete the same white-spot step first, then call sr with its completed source_result_id. Use repair_then_sr only when OpenCV followed by 4x is explicitly requested. Use sr_repair_sr only when the user asks for two 4x passes with OpenCV repair between them. Use preview_spots when the user wants to inspect the mask or the region is uncertain. Continue a pipeline from this chat with source_result_id. The optional gallery is for presentation only; never require the user to open it. Preserve original images. After an uncertain submission, check its task before retrying. Color transfer changes overall colors, not contrast alone.',
    parameters: { type: 'object', properties: {
      action: { type: 'string', enum: ['chat-images','import-chat-image','config','color-presets','select-image','caption','restore','transfer','pipeline','job','wait','history'], description: 'Start with chat-images/import-chat-image for attachments, config for defaults, color-presets for references. restore/transfer return task ids; wait polls for at most the configured wait period. job checks once.' },
      payload: { type: 'object', properties: {
        route: { type: 'string', enum: ['preview_spots','repair_spots','sr','repair_then_sr','sr_repair_sr','repair_downsample_sr','repair_white_spots'], description: 'Use repair_white_spots by default for spot removal. The service chooses model repair for a 1024 x 1024 whole image and OpenCV otherwise. repair_spots requires OpenCV, and repair_downsample_sr requires model repair.' },
        repair_strength: { type: 'string', enum: ['gentle','balanced'], description: 'pipeline: start with gentle unless the user asks to cover more candidates.' },
        region: { type: 'array', items: {type:'number',minimum:0,maximum:1}, minItems:4,maxItems:4, description: 'pipeline: optional normalized [left, top, right, bottom] rectangle on the whole source image.' },
        image_index: { type: 'integer', minimum: 0, description: 'import-chat-image: index from chat-images, most recent user message first; defaults to 0.' },
        attachment_id: { type: 'string', description: 'import-chat-image: exact id listed by chat-images; takes priority over image_index.' },
        path: { type: 'string', description: 'select-image: server path inside paintingSR; use only when user supplied or requested server files.' },
        purpose: { type: 'string', enum: ['sr','transfer'] },
        image_id: { type: 'string', description: 'pipeline/caption/restore: input ID returned as image_id by import-chat-image or select-image.' },
        positive_prompt: { type: 'string', description: 'restore: concise user-directed restoration prompt. Read config for text token limits and image preparation limits; keep within all encoders. Retain composition and identities; describe preservation requirements.' },
        negative_prompt: { type: 'string', description: 'restore: use config defaults unless the user changes them.' },
        cfg: { type: 'number' }, steps: { type: 'integer' }, seed: { type: 'integer' }, color: { type: 'string', enum: ['adain','wavelet','nofix'], description: 'restore only: SR color alignment. This parameter does not select a ColorFM transfer mode.' },
        source_image_id: { type: 'string', description: 'Input image ID for transfer; also accepted by pipeline as an alias for image_id.' }, source_result_id: { type: 'string', description: 'pipeline: completed image task in this chat instead of image_id. restore: completed restoration or color-transfer task ID from this chat instead of image_id. transfer: completed restoration or pipeline result instead of source_image_id.' },
        reference_image_id: { type: 'string', description: 'transfer: imported reference image, instead of preset_id.' }, preset_id: { type: 'string', description: 'transfer: exact id from color-presets.' }, strength: { type: 'number', minimum: 0, maximum: 1 },
        id: { type: 'string', description: 'job/wait: existing task id.' },
      }, additionalProperties: false },
    }, required: ['action'], additionalProperties: false },
    output: { schema: { type: 'string' }, render: (_args, value) => {
      const data = JSON.parse(value)
      const { previewAttachment, ...facts } = data
      return [{ type: 'text', text: JSON.stringify(facts) }, ...(previewAttachment ? [{ type: 'image', attachment: previewAttachment }] : [])]
    } },
    execute: async ({ action, payload = {} }, exec) => {
      const data = await personaContext.run(stateFor(exec.agent), () => chatOperation(action, payload, exec))
      if (data.status === 'error') return JSON.stringify({ ...data, userNoticeShown: true, replyHint: 'The failure notice is shown in the UI. Briefly acknowledge that no result is ready, without technical explanation or automatic retry.' })
      return JSON.stringify(data)
    },
  }), 'painting-workbench: conversational tools')
}
export const inject = ['webServer', 'tools', 'connection', 'attachments', 'systemPrompt']
