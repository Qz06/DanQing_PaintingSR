/** DanQing image workspace; the native DSH composer and message lifecycle remain the owner of chat. */
import React, { useEffect, useRef, useState } from 'react'
import styles from './studio.css'
import { Comparison } from './comparison.jsx'
import { ResultCard, MessageResultCards, resultId } from './result-card.jsx'

const PREFIX = '/api/painting-workbench'
const zh = {
  brand:'丹青', title:'图像工作室', atelier:'DANQING · DIGITAL ATELIER', subtitle:'以像素为墨，让画意新生。',
  sr:'清晰修复', transfer:'色彩迁移', light:'浅色', dark:'深色', connecting:'正在连接图像服务…', online:'图像服务已连接', offline:'图像服务未连接', retry:'重试连接',
  input:'原作', inputTag:'INPUT', inputEmpty:'从一幅画开始', inputHint:'拖入画作，或点击上传', inputNote:'也可以直接在右侧对话中调用历史资产',
  reference:'参考', referenceTag:'REFERENCE', referenceEmpty:'放入一幅色彩参考', referenceHint:'超分时不使用参考图', referenceTransfer:'迁移时使用它的色彩',
  upload:'上传画作', replace:'更换', clear:'移除', choosePreset:'画作色谱', presetTitle:'十幅画，十种色彩灵感', presetHint:'选取参考画作，不会立即执行任务', close:'关闭',
  current:'当前作品', currentTag:'CURRENT', emptyTitle:'静候一笔新意', emptyHint:'在右侧说说你的想法，成品会在这里铺开',
  history:'作品叠栈', historyEmpty:'每次生成，都会留下一页', selected:'已选', edition:'作品', inputUse:'设为原作', referenceUse:'设为参考', download:'下载作品', zoom:'查看大图',
  assets:'历史原作', assetHint:'重新使用本对话中上传过的图片', uploading:'正在上传…', busy:'正在保存…', pending:'正在创作', failed:'未能完成', session:'先选择或新建对话，即可放入画作',
  wipe:'卷帘对比', side:'并排对比', single:'仅看成图', wipePosition:'原图显示比例', zoomTools:'缩放与平移', zoomIn:'放大', zoomOut:'缩小', fit:'适应画布', compareHint:'滚轮缩放 · 拖动画面 · 双击复位', showOnCanvas:'在画布中查看', shownOnCanvas:'已切换至画布', materials:'图像素材', hideMaterials:'收起素材', showMaterials:'原作与参考', versions:'版本', originalVersion:'原图', noResult:'等待第一版作品', chat:'创作对话', navigation:'任务与工作区',
  quality:'提升清晰度', spots:'去除白点', colors:'参考配色', enhance:'色彩增强', enhancing:'正在准备参考…', enhanceHint:'使用真实照片的丰富色彩，温和提高鲜艳度与对比度', quickHint:'选择一个起点，或自由描述你的想法',
  qualityPrompt:'请把工作区原作做4倍超分，保留构图、墨线和原有色彩；不使用参考图。',
  spotsPrompt:'请去除当前选定作品中的白点；没有成品时处理工作区原作，保留画作原有风貌。',
  colorsPrompt:'请以工作区原作为来源，按参考图的色调做色彩迁移，保留原作构图。',
  enhancePrompt:'请对当前选定作品做色彩增强；没有成品时处理工作区原作。使用工作区中“色彩增强 · 真实果蔬照片”作为颜色参考，通过ColorFM色彩迁移温和提高鲜艳度与对比度，strength=0.35。保留古画的构图、墨线、纸张质感和明暗层次，不添加参考照片中的物体，不额外超分。',
  uploadError:'上传失败，请检查图片后重试', loadError:'暂时无法读取图像工作区', sizeError:'请选择25 MB以内的图片', typeError:'请选择图片文件',
  missing:'请先放入原作和参考图，或在对话中指定历史资产', previous:'上一幅', next:'下一幅', collapse:'收起画台', expand:'展开画台',
}
const en = {
  brand:'DanQing', title:'Image atelier', atelier:'DANQING · DIGITAL ATELIER', subtitle:'A new life for every brushstroke.',
  sr:'Restore', transfer:'Color study', light:'Light', dark:'Dark', connecting:'Connecting to image service…', online:'Image service connected', offline:'Image service unavailable', retry:'Reconnect',
  input:'Original', inputTag:'INPUT', inputEmpty:'Begin with an artwork', inputHint:'Drop an image, or choose a file', inputNote:'You can also work with past assets in the conversation',
  reference:'Reference', referenceTag:'REFERENCE', referenceEmpty:'Add a color reference', referenceHint:'Not used for restoration', referenceTransfer:'Its palette guides color transfer',
  upload:'Upload artwork', replace:'Replace', clear:'Remove', choosePreset:'Palette collection', presetTitle:'Ten paintings. Ten color stories.', presetHint:'Selecting a reference does not start a task', close:'Close',
  current:'Current artwork', currentTag:'CURRENT', emptyTitle:'Room for a new impression', emptyHint:'Describe your idea in chat. Your results will unfold here.',
  history:'Artwork stack', historyEmpty:'Every creation leaves another page', selected:'Selected', edition:'Artwork', inputUse:'Use as original', referenceUse:'Use as reference', download:'Download', zoom:'View full image',
  assets:'Past originals', assetHint:'Reuse an image uploaded in this conversation', uploading:'Uploading…', busy:'Saving…', pending:'Creating', failed:'Not completed', session:'Choose or create a conversation below to add artwork',
  wipe:'Wipe', side:'Side by side', single:'Result only', wipePosition:'Original image reveal', zoomTools:'Zoom and pan', zoomIn:'Zoom in', zoomOut:'Zoom out', fit:'Fit', compareHint:'Scroll to zoom · Drag to pan · Double-click to reset', showOnCanvas:'View on canvas', shownOnCanvas:'Shown on canvas', materials:'Image materials', hideMaterials:'Hide materials', showMaterials:'Original and reference', versions:'Versions', originalVersion:'Original', noResult:'Waiting for the first version', chat:'Creative dialogue', navigation:'Tasks and workspaces',
  quality:'Restore detail', spots:'Remove white spots', colors:'Match reference colors', enhance:'Enhance colors', enhancing:'Preparing reference…', enhanceHint:'Gently improve vibrancy and contrast with a colorful real photograph', quickHint:'Choose a starting point, or describe an idea below',
  qualityPrompt:'Upscale the workspace input 4x, retaining composition, ink lines and colors. Do not use the reference.',
  spotsPrompt:'Remove white spots from the selected result, or the workspace input if no result exists. Preserve the painting’s character.',
  colorsPrompt:'Transfer the workspace reference colors to the workspace input while retaining its composition.',
  enhancePrompt:'Enhance the selected result, or the workspace input if no result exists. Use the workspace reference marked color-enhancement, a real fruit-and-vegetable photograph, with ColorFM color transfer at strength=0.35 to gently improve vibrancy and contrast. Retain composition, ink lines, paper texture and tonal detail. Do not add objects from the reference or upscale the image.',
  uploadError:'Upload failed. Check the image and try again.', loadError:'The image workspace is unavailable.', sizeError:'Choose an image smaller than 25 MB.', typeError:'Choose an image file.',
  missing:'Add an original and reference, or name historical assets in chat.', previous:'Previous', next:'Next', collapse:'Collapse atelier', expand:'Expand atelier',
}

async function read(path, options = {}) {
  const response = await fetch(PREFIX + path, options)
  const data = await response.json()
  if (!response.ok) throw Error(data.error || 'HTTP ' + response.status)
  return data
}
const imageUrl = asset => asset?.url ? PREFIX + asset.url : undefined
const displayName = (asset,t) => asset?.result_id ? ({sr:t('sr'),restore:t('sr'),pipeline:t('current'),transfer:t('transfer'),repair_spots:t('spots'),repair_downsample_sr:t('spots'),repair_then_sr:t('spots')+' · '+t('sr')})[asset.name] || t('current') : asset?.name
const dimensions = asset => asset?.width && asset?.height ? `${asset.width} × ${asset.height}` : ''

function Landscape() {
  return <svg className="dq-landscape" viewBox="0 0 360 130" fill="none" aria-hidden="true"><path d="M5 119 64 82 98 93 149 31 189 77 213 63 265 110 305 89 355 119"/><path d="m96 119 54-70 9 33 20 12 23 25M17 125h325M61 80l13 19 15 3M224 71l-3 33 26 15"/><circle cx="272" cy="26" r="12"/></svg>
}

function Studio(props) {
  const { sessionId, inputActions, toggleNavigation, t } = props
  const [board, setBoard] = useState(null), [error, setError] = useState(''), [busy, setBusy] = useState('')
  const [online, setOnline] = useState(null), [presets, setPresets] = useState([]), [showPresets, setShowPresets] = useState(false)
  const [showAssets, setShowAssets] = useState(false), [view, setView] = useState(null)
  const [compareMode,setCompareMode]=useState('wipe'), [originalOnly,setOriginalOnly]=useState(false), [showMaterials,setShowMaterials]=useState(false)
  const [useWorkspaceOriginal,setUseWorkspaceOriginal]=useState(false)
  const [theme, setTheme] = useState(() => { const saved=localStorage.getItem('danqing.theme');return ['light','dark'].includes(saved)?saved:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light') })
  const inputRef = useRef(null), referenceRef = useRef(null), dialogRef = useRef(null), presetRef = useRef(null), assetRef = useRef(null)
  const materialRef=useRef(null),materialToggleRef=useRef(null)
  const scope = useRef(sessionId), mutation = useRef(0)
  scope.current = sessionId
  const currentBoard = board?.sessionId === sessionId ? board : null
  const results = currentBoard?.results || []
  const selected = results.find(item => item.id === currentBoard?.selected) || results[0]
  const comparisonOriginal = (useWorkspaceOriginal ? currentBoard?.input : selected?.original) || currentBoard?.input
  const ordered = [...results].reverse()
  useEffect(()=>{setOriginalOnly(false);setUseWorkspaceOriginal(false)},[currentBoard?.selected,currentBoard?.selectedRevision,results[0]?.id])
  const endpoint = '/studio?session=' + encodeURIComponent(sessionId || '')
  const alive = target => scope.current === target

  useEffect(() => {
    document.title = '丹青 · DanQing'
  }, [])
  useEffect(() => {
    document.documentElement.dataset.danqingTheme = theme
    localStorage.setItem('danqing.theme', theme)
    // The plugin lifetime owns this attribute, so navigation retains the theme.
  }, [theme])
  useEffect(() => {
    const target = sessionId, controller = new AbortController()
    let stopped = false, timer
    setOriginalOnly(false);setUseWorkspaceOriginal(false);setShowMaterials(false);setError(''); setBusy(''); setShowPresets(false); setShowAssets(false); setView(null)
    const poll = async () => {
      if (target && !document.hidden) {
        const version = mutation.current
        try {
          const data = await read('/studio?session=' + encodeURIComponent(target), { signal: controller.signal })
          if (stopped || !alive(target)) return
          if (version !== mutation.current) { timer = setTimeout(poll, 2200); return }
          setBoard(old => JSON.stringify(old) === JSON.stringify(data) ? old : data)
          setError(old => old === t('loadError') ? '' : old)
        } catch (e) { if (!stopped && !controller.signal.aborted && alive(target)) setError(t('loadError')) }
      }
      if (!stopped) timer = setTimeout(poll, 2200)
    }
    poll()
    return () => { stopped = true; clearTimeout(timer); controller.abort() }
  }, [sessionId, t])
  const connect = async () => {
    try { await read('/api/config'); setOnline(true) } catch { setOnline(false) }
  }
  useEffect(() => { let live = true; read('/api/config').then(() => { if(live)setOnline(true) }, () => { if(live)setOnline(false) }); return () => { live=false } }, [])
  useEffect(() => { if (view) dialogRef.current?.showModal(); else dialogRef.current?.close() }, [view])
  useEffect(() => { if (showPresets) presetRef.current?.showModal(); else presetRef.current?.close() }, [showPresets])
  useEffect(() => { if (showAssets) assetRef.current?.showModal(); else assetRef.current?.close() }, [showAssets])
  useEffect(()=>{
    if(!showMaterials)return
    const close=event=>{
      if(event.type==='keydown'&&event.key!=='Escape')return
      if(event.type==='pointerdown'&&(materialRef.current?.contains(event.target)||materialToggleRef.current?.contains(event.target)))return
      const restore=materialRef.current?.contains(document.activeElement)
      setShowMaterials(false)
      if(restore)materialToggleRef.current?.focus()
    }
    document.addEventListener('pointerdown',close)
    document.addEventListener('keydown',close)
    return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',close)}
  },[showMaterials])

  async function mutate(patch) {
    const target = sessionId; if (!target || busy) return
    const version = ++mutation.current; setBusy(patch.action==='enhance'?'enhance':'save'); setError('')
    try {
      await read(endpoint, { method:'PATCH', headers:{'content-type':'application/json'}, body:JSON.stringify(patch) })
      const data = await read(endpoint)
      if (alive(target) && mutation.current === version) { setBoard(data); if(patch.slot==='input'){setUseWorkspaceOriginal(true);setOriginalOnly(true)} return data }
    } catch(e) { if(alive(target))setError(e.message) }
    finally { if(alive(target) && mutation.current === version)setBusy('') }
  }
  async function upload(slot, file) {
    if (!sessionId || !file || busy) return
    if (!file.type.startsWith('image/')) { setError(t('typeError')); return }
    if (file.size > 25*1024*1024) { setError(t('sizeError')); return }
    const target = sessionId, version = ++mutation.current
    setBusy(slot);setError('')
    const form = new FormData();form.append('image',file,file.name)
    try {
      await read('/studio/upload?session='+encodeURIComponent(target)+'&slot='+slot+'&name='+encodeURIComponent(file.name), {method:'POST',body:form})
      const data = await read(endpoint)
      if(alive(target) && mutation.current===version){setBoard(data);if(slot==='input'){setUseWorkspaceOriginal(true);setOriginalOnly(true)}}
    } catch(e) { if(alive(target))setError(e.message || t('uploadError')) }
    finally { if(alive(target) && mutation.current===version)setBusy('') }
  }
  const drop = slot => e => { e.preventDefault();e.stopPropagation();upload(slot,e.dataTransfer.files[0]) }
  const drag = e => {e.preventDefault();e.stopPropagation()}
  const pickPresets = async () => {
    setError('')
    try { const data=await read('/api/color-presets');setPresets(data.presets);setShowPresets(true) } catch(e){setError(e.message)}
  }
  const prompt = key => {
    if (!inputActions) return
    if (key==='colorsPrompt' && (!currentBoard?.input || !currentBoard?.reference)) { setError(t('missing')); return }
    inputActions.insertText(t(key), inputActions.captureInsertion())
  }
  const enhance = async () => {
    if (!inputActions || !sessionId || busy) return
    const target = sessionId, insertion = inputActions.captureInsertion()
    const data = await mutate({action:'enhance'})
    if (data && alive(target)) {
      if (data.reference?.purpose!=='color-enhancement') { setError(t('loadError')); return }
      inputActions.insertText(t('enhancePrompt'), insertion)
    }
  }
  const backdrop = setter => e => { if(e.target===e.currentTarget)setter(false) }
  const mode = currentBoard?.mode || 'sr'
  return <section className="dq-studio" aria-label={t('title')}>
    <header className="dq-mast">
      <div className="dq-identity"><button className="dq-nav-toggle" onClick={toggleNavigation} title={t('navigation')} aria-label={t('navigation')}>☰</button><span className="dq-seal" aria-hidden="true">丹</span><h1>{t('brand')}<span> / {t('title')}</span></h1></div>
      <div className="dq-tools"><span className={'dq-service '+(online?'is-online':'')} title={online?t('online'):t('offline')}><i/>{online===null?t('connecting'):online?t('online'):t('offline')}</span>{online===false&&<button onClick={connect}>{t('retry')}</button>}<button aria-label={theme==='light'?t('dark'):t('light')} onClick={()=>setTheme(theme==='light'?'dark':'light')}>{theme==='light'?t('dark'):t('light')}</button></div>
    </header>
    <div className="dq-workspace">
      <div className="dq-canvas-top"><div className="dq-compare-modes" role="group" aria-label={t('title')}>{['wipe','side','single'].map(value=><button key={value} aria-pressed={compareMode===value&&!originalOnly} onClick={()=>{setCompareMode(value);setOriginalOnly(false)}}>{t(value)}</button>)}</div><button className="dq-material-toggle" ref={materialToggleRef} aria-expanded={showMaterials} onClick={()=>setShowMaterials(!showMaterials)}>{t('showMaterials')} {showMaterials?'−':'＋'}</button></div>
      <div className="dq-stage">
        <Comparison original={comparisonOriginal} result={selected} mode={compareMode} originalOnly={originalOnly} t={t} imageUrl={imageUrl} onOpen={setView}/>
        {!selected&&!currentBoard?.input&&<div className="dq-welcome" onDragOver={drag} onDrop={drop('input')}><Landscape/><h2>{t('inputEmpty')}</h2><p>{t('subtitle')}</p><button disabled={!sessionId||!!busy} onClick={()=>inputRef.current?.click()}>{t('upload')} ＋</button><small>{sessionId?t('inputHint'):t('session')}</small></div>}
        {showMaterials&&<aside className="dq-materials" ref={materialRef} aria-label={t('materials')}>
          <div className="dq-material-head"><strong>{t('materials')}</strong><button aria-label={t('hideMaterials')} onClick={()=>setShowMaterials(false)}>×</button></div>
          <div className="dq-material" onDragOver={drag} onDrop={drop('input')}><button className="dq-material-image" disabled={!sessionId||!!busy} onClick={()=>inputRef.current?.click()} aria-label={t('input')}>{currentBoard?.input?<img src={imageUrl(currentBoard.input)} alt=""/>:'＋'}</button><div><strong>{t('input')}</strong><p>{currentBoard?.input?.name||t('inputHint')}</p><small>{dimensions(currentBoard?.input)}</small><div className="dq-material-actions"><button disabled={!sessionId||!!busy} onClick={()=>inputRef.current?.click()}>{currentBoard?.input?t('replace'):t('upload')}</button><button disabled={!sessionId||!!busy} onClick={()=>setShowAssets(true)}>{t('assets')}</button>{currentBoard?.input&&<button disabled={!!busy} onClick={()=>mutate({slot:'input',clear:true})}>{t('clear')}</button>}</div></div></div>
          <div className="dq-material" onDragOver={drag} onDrop={drop('reference')}><button className="dq-material-image" disabled={!sessionId||!!busy} onClick={()=>referenceRef.current?.click()} aria-label={t('reference')}>{currentBoard?.reference?<img src={imageUrl(currentBoard.reference)} alt=""/>:'＋'}</button><div><strong>{t('reference')}</strong><p>{currentBoard?.reference?.name||t('referenceEmpty')}</p><small>{mode==='sr'?t('referenceHint'):t('referenceTransfer')}</small><div className="dq-material-actions"><button disabled={!sessionId||!!busy} onClick={()=>referenceRef.current?.click()}>{t('replace')}</button><button disabled={!sessionId||!!busy} onClick={pickPresets}>{t('choosePreset')}</button>{currentBoard?.reference&&<button disabled={!!busy} onClick={()=>mutate({slot:'reference',clear:true})}>{t('clear')}</button>}</div></div></div>
          {selected&&<div className="dq-material-actions"><button disabled={!!busy} onClick={()=>mutate({slot:'input',result_id:selected.id})}>{t('inputUse')}</button><button disabled={!!busy} onClick={()=>mutate({slot:'reference',result_id:selected.id})}>{t('referenceUse')}</button></div>}
        </aside>}
        <div className="dq-filmstrip" aria-label={t('history')}><span className="dq-film-label">{t('versions')}</span><div className="dq-film-scroll">
          {comparisonOriginal&&<button aria-pressed={originalOnly} onClick={()=>setOriginalOnly(true)} title={t('originalVersion')}><img src={imageUrl(comparisonOriginal)} alt=""/><span>{t('originalVersion')}</span></button>}
          {ordered.map((item,i)=><button key={item.id} aria-pressed={!originalOnly&&selected?.id===item.id} aria-label={t('edition')+' '+(i+1)} title={t('edition')+' '+(i+1)} onClick={()=>{setOriginalOnly(false);mutate({selected:item.id})}} disabled={!!busy}><img src={imageUrl(item)} alt=""/><span>{String(i+1).padStart(2,'0')}</span></button>)}
          {!results.length&&<small>{t('noResult')}</small>}
        </div>{selected&&<a className="dq-film-download" href={imageUrl(originalOnly?comparisonOriginal:selected)} download title={t('download')}>{t('download')} ↓</a>}</div>
      </div>
      <div className="dq-canvas-status"><span>{dimensions(originalOnly?comparisonOriginal:selected||currentBoard?.input)}</span><span>{t('compareHint')}</span><span>{selected&&!originalOnly?t('edition')+' '+(results.length-results.findIndex(item=>item.id===selected.id)):t('originalVersion')}</span></div>
      <footer className="dq-bottom"><div className="dq-quick"><button disabled={!inputActions||!!busy} onClick={()=>prompt('qualityPrompt')}>{t('quality')} ↗</button><button disabled={!inputActions||!!busy} onClick={()=>prompt('spotsPrompt')}>{t('spots')} ↗</button><button disabled={!inputActions||!!busy} onClick={()=>{setShowMaterials(true);prompt('colorsPrompt')}}>{t('colors')} ↗</button><button disabled={!inputActions||!sessionId||!!busy} aria-busy={busy==='enhance'} title={t('enhanceHint')} onClick={enhance}>{busy==='enhance'?t('enhancing'):t('enhance')} ↗</button></div></footer>
      {(busy||currentBoard?.pending?.length>0)&&<div className="dq-progress" role="status">{busy?(busy==='enhance'?t('enhancing'):busy==='input'||busy==='reference'?t('uploading'):t('busy')):currentBoard.pending.map(job=>job.status==='error'?t('failed'):t('pending')).join(' · ')}</div>}
      {error&&<p className="dq-error" role="alert">{error}</p>}
    </div>
    <input ref={inputRef} className="dq-file" type="file" accept="image/*" aria-label={t('input')} onChange={e=>{upload('input',e.target.files?.[0]);e.target.value=''}}/>
    <input ref={referenceRef} className="dq-file" type="file" accept="image/*" aria-label={t('reference')} onChange={e=>{upload('reference',e.target.files?.[0]);e.target.value=''}}/>
    <dialog ref={presetRef} className="dq-dialog dq-preset-dialog" onCancel={()=>setShowPresets(false)} onClick={backdrop(setShowPresets)}><div className="dq-modal-head"><div><p className="dq-kicker">PALETTE COLLECTION</p><h2>{t('presetTitle')}</h2><p>{t('presetHint')}</p></div><button onClick={()=>setShowPresets(false)}>{t('close')} ×</button></div><div className="dq-presets">{presets.map(preset=><button disabled={!!busy} key={preset.id} aria-pressed={currentBoard?.reference?.preset_id===preset.id} onClick={async()=>{await mutate({slot:'reference',preset_id:preset.id});setShowPresets(false)}}><img src={PREFIX+preset.thumbnail_url} alt=""/><span>{preset.title||preset.name||preset.id}</span><small>{preset.artist||preset.author||''}</small></button>)}</div></dialog>
    <dialog ref={assetRef} className="dq-dialog" onCancel={()=>setShowAssets(false)} onClick={backdrop(setShowAssets)}><div className="dq-modal-head"><div><h2>{t('assets')}</h2><p>{t('assetHint')}</p></div><button onClick={()=>setShowAssets(false)}>{t('close')} ×</button></div><div className="dq-presets">{currentBoard?.assets?.map(asset=><button key={asset.image_id} disabled={!!busy} onClick={async()=>{await mutate({slot:'input',image_id:asset.image_id});setShowAssets(false)}}><img src={imageUrl(asset)} alt=""/><span>{asset.name}</span></button>)}{!currentBoard?.assets?.length&&<p>{t('inputHint')}</p>}</div></dialog>
    <dialog ref={dialogRef} className="dq-dialog dq-lightbox" onCancel={()=>setView(null)} onClick={e=>{if(e.target===e.currentTarget)setView(null)}}><div className="dq-modal-head"><span>{displayName(view,t)||t('current')} · {dimensions(view)}</span><button onClick={()=>setView(null)}>{t('close')} ×</button></div>{view&&<img src={imageUrl(view)} alt={displayName(view,t)||t('current')}/>}<div className="dq-lightbox-nav">{view?.id&&results.length>1&&<>{['previous','next'].map((direction,i)=><button key={direction} onClick={()=>{const n=results.findIndex(x=>x.id===view.id);setView(results[(n+(i?1:-1)+results.length)%results.length])}}>{t(direction)}</button>)}</>}</div></dialog>
  </section>
}

export const inject = ['slots','locale','layout']
/** Register the atelier above the native chat and replace only the brand seats. */
export function apply(ctx) {
  ctx.effect(() => {
    const sheet=document.createElement('style'), old=document.documentElement.dataset.danqingTheme, title=document.title
    sheet.textContent=styles;sheet.dataset.danqing='';document.head.appendChild(sheet)
    const saved=localStorage.getItem('danqing.theme')
    document.documentElement.dataset.danqingTheme=['light','dark'].includes(saved)?saved:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')
    document.title='丹青 · DanQing'
    return () => {sheet.remove();document.title=title;if(old===undefined)delete document.documentElement.dataset.danqingTheme;else document.documentElement.dataset.danqingTheme=old}
  },'danqing: application theme')
  ctx.effect(()=>ctx.locale.register('danqing',{zh,en}),'danqing: dictionaries')
  const t=ctx.locale.bind('danqing')
  ctx.slots.inject('conversation.chat.markdown.image',()=>ctx.slots.register({name:'conversation.chat.markdown.image',locale:'danqing',select:({src})=>resultId(src)},ResultCard))
  ctx.slots.inject('conversation.chat.message.images',()=>ctx.slots.register({name:'conversation.chat.message.images',priority:200,locale:'danqing'},MessageResultCards))
  const registration={name:'conversation.workspace',priority:200,locale:'danqing',inject:()=>({toggleNavigation:()=>ctx.layout.toggleSidebar()})}
  ctx.slots.inject('conversation.workspace',()=>ctx.slots.register(registration,Studio))
  const Mark=()=> <span className="dq-sidebar-seal" aria-hidden="true" style={{fontFamily:'serif',color:'var(--dq-accent,#9f4436)',fontSize:17,border:'1px solid currentColor',padding:'2px 4px',transform:'rotate(-3deg)'}}>丹</span>
  const Name=()=> <span style={{fontFamily:'Songti SC, Noto Serif SC, serif',fontSize:22,letterSpacing:5,fontWeight:500}}>{t('brand')}</span>
  ctx.slots.inject('sidebar.brand.mark',()=>ctx.slots.register({name:'sidebar.brand.mark',priority:200},Mark))
  ctx.slots.inject('sidebar.brand.name',()=>ctx.slots.register({name:'sidebar.brand.name',priority:200},Name))
}
