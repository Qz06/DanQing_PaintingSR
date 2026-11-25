/** Keyless transcript for model repair and continued upscaling through MCP. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { mkdtemp, rm, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply } from '../index.js'

test('white-spot routes, unchanged dimensions and continuation preserve source identity', async () => {
  const root = await mkdtemp(join(tmpdir(), 'painting-spots-'))
  const saved = process.env.DSH_HOME
  process.env.DSH_HOME = root
  const repair = 'a'.repeat(32), upscale = 'b'.repeat(32), image = 'c'.repeat(32)
  const calls = [], cleanup = []
  let tool
  const upstream = http.createServer(async (req, res) => {
    res.setHeader('content-type', 'application/json')
    if (req.url.startsWith('/files/')) {
      res.setHeader('content-type', 'image/png'); res.end(Buffer.from([137,80,78,71])); return
    }
    assert.equal(req.url, '/mcp')
    const chunks = []
    for await (const chunk of req) chunks.push(chunk)
    const rpc = JSON.parse(Buffer.concat(chunks))
    if (rpc.method === 'notifications/initialized') { res.writeHead(202); res.end(); return }
    let result
    if (rpc.method === 'initialize') result = { protocolVersion: '2025-06-18' }
    else {
      calls.push(rpc.params)
      const { name, arguments: args } = rpc.params
      if (name === 'painting_process') result = { structuredContent: { id: args.route === 'sr' ? upscale : repair, status: 'queued' } }
      else {
        assert.equal(name, 'painting_job')
        const isRepair = args.id === repair
        result = { structuredContent: { id: args.id, status: 'done', kind: 'pipeline', result: {
          url: '/files/' + args.id + '.png', route: isRepair ? 'repair_downsample_sr' : 'sr',
          original_size: [1024,1024], processed_size: isRepair ? [256,256] : [1024,1024],
          output_size: isRepair ? [1024,1024] : [4096,4096], scale: isRepair ? 1 : 4,
          reduced_input: false,
        } } }
      }
    }
    res.end(JSON.stringify({ jsonrpc: '2.0', id: rpc.id, result }))
  })
  await new Promise(resolve => upstream.listen(0, '127.0.0.1', resolve))
  const exec = { agent: { session: { id: 'spot-chat', deriveMessages: () => [] } }, signal: new AbortController().signal }
  try {
    await apply({ on: () => () => {}, systemPrompt: { section: () => () => {} },
      effect: fn => cleanup.push(fn()), connection: { requestRejection: () => undefined },
      webServer: { register: () => () => {}, getOrigin: () => 'http://127.0.0.1' },
      attachments: { saveImage: async () => ({ attachmentId: 'preview', mediaType: 'image/png' }) },
      tools: { register: value => { tool = value; return () => {} } },
    }, { serviceUrl: 'http://127.0.0.1:' + upstream.address().port, requestTimeoutMs: 1000,
      waitTimeoutMs: 100, pollIntervalMs: 10 })
    const routes = tool.parameters.properties.payload.properties.route.enum
    assert.ok(routes.includes('repair_white_spots') && routes.includes('repair_downsample_sr'))
    assert.match(tool.description, /preserving all unmasked pixels, select repair_spots/)
    assert.match(tool.description, /then call sr with its completed source_result_id/)
    const transcript = []
    const run = async args => {
      const result = JSON.parse(await tool.execute(args, exec))
      transcript.push({ request: args, response: result }); return result
    }
    await run({ action: 'pipeline', payload: { route: 'repair_white_spots', image_id: image, repair_strength: 'gentle' } })
    const done = await run({ action: 'wait', payload: { id: repair } })
    assert.deepEqual(done.outputSize, [1024,1024])
    assert.match(done.replyHint, /retains the input dimensions/)
    assert.doesNotMatch(done.replyHint, /result used a reduced-resolution copy/)
    await run({ action: 'pipeline', payload: { route: 'sr', source_result_id: repair } })
    const sr = await run({ action: 'job', payload: { id: upscale } })
    assert.equal(sr.sourceResultId, repair)
    assert.deepEqual(calls[0], { name: 'painting_process', arguments: { route: 'repair_white_spots', image_id: image, strength: 'gentle' } })
    assert.deepEqual(calls[2], { name: 'painting_process', arguments: { route: 'sr', result_id: repair } })
    const other = { ...exec, agent: { session: { id: 'other-chat', deriveMessages: () => [] } } }
    await assert.rejects(tool.execute({ action: 'pipeline', payload: { route: 'sr', source_result_id: repair } }, other), /this conversation/)
    await run({ action: 'pipeline', payload: { route: 'repair_spots', image_id: image, region: [0,0,0.5,0.5] } })
    assert.equal(calls.at(-1).arguments.route, 'repair_spots')
    assert.deepEqual(calls.at(-1).arguments.region, [0,0,0.5,0.5])
    await run({ action: 'pipeline', payload: { route: 'repair_downsample_sr', image_id: image } })
    assert.equal(calls.at(-1).arguments.route, 'repair_downsample_sr')
    const fixture = new URL('./white-spots.snapshot.json', import.meta.url)
    const actual = { toolDescription: tool.description, routes, transcript, mcpCalls: calls }
    if (process.env.UPDATE_PAINTING_SNAPSHOT === '1') await writeFile(fixture, JSON.stringify(actual, null, 2) + '\n')
    assert.deepEqual(actual, JSON.parse(await readFile(fixture, 'utf8')))
  } finally {
    for (const dispose of cleanup.reverse()) await dispose?.()
    upstream.closeAllConnections()
    await new Promise(resolve => upstream.close(resolve))
    if (saved === undefined) delete process.env.DSH_HOME; else process.env.DSH_HOME = saved
    await rm(root, { recursive: true, force: true })
  }
})
