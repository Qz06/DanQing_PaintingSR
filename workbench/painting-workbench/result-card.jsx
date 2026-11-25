/** Compact processed-image cards replace only assets that the current session owns. */
import React, {useEffect,useState} from 'react'

const PREFIX='/api/painting-workbench'
export function resultId(src) {
  try {
    const url=new URL(src,document.baseURI)
    if(url.origin!==location.origin)return null
    return /^\/api\/painting-workbench\/files\/([a-f0-9]{32})(?:-sr|-ct)?\.png$/.exec(url.pathname)?.[1]||null
  }catch{return null}
}
export function ResultCard({sessionId,matched,src,alt,t,images,renderFactorySlot,loadImage,align,compact,thumbnail}) {
  const image=images?.[0], name=image?.attachment?.name||''
  const id=matched||/^painting-([a-f0-9]{32})-preview\./.exec(name)?.[1]
  const [result,setResult]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[active,setActive]=useState(false)
  useEffect(()=>{
    let live=true;setResult(null)
    if(id&&sessionId)fetch(PREFIX+'/studio?session='+encodeURIComponent(sessionId)).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
      const index=data.results.findIndex(item=>item.id===id)
      if(live)setResult(index<0?null:{...data.results[index],version:data.results.length-index})
    }).catch(()=>{})
    return()=>{live=false}
  },[sessionId,id])
  if(!result) return images?renderFactorySlot('conversation.images.content',{images,loadImage,align,compact:true,thumbnail:true}):<img className="dq-chat-fallback" src={src} alt={alt}/>
  const url=PREFIX+result.url
  async function select(){
    setBusy(true);setError('')
    try{
      const response=await fetch(PREFIX+'/studio?session='+encodeURIComponent(sessionId),{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({selected:id})})
      if(!response.ok)throw Error(t('loadError'))
      setActive(true)
    }catch(e){setError(e.message)}finally{setBusy(false)}
  }
  return <span className="dq-result-card">
    <button className="dq-result-card-main" disabled={busy} onClick={select} title={t('showOnCanvas')}><img src={url} alt="" loading="lazy"/><span><strong>{t('edition')} {String(result.version).padStart(2,'0')}</strong><small>{result.width&&result.height?`${result.width} × ${result.height} · `:''}{busy?t('busy'):active?t('shownOnCanvas'):t('showOnCanvas')}</small></span><span aria-hidden="true">↗</span></button>
    <a href={url} download title={t('download')} aria-label={t('download')}>↓</a>
    {error&&<small role="alert">{error}</small>}
  </span>
}

/** Preserve the native gallery for nonpainting attachments and mixed groups. */
export function MessageResultCards(props){
  const {images,...rest}=props
  return <div className="dq-message-cards">{images.map((image,i)=>/^painting-([a-f0-9]{32})-preview\./.test(image.attachment?.name||'')?<ResultCard key={image.attachment.attachmentId} {...rest} images={[image]}/>:props.renderFactorySlot('conversation.images.content',{images:[image],loadImage:props.loadImage,align:props.align,compact:props.compact,thumbnail:props.thumbnail}))}</div>
}
