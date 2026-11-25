/** One camera is shared by all image panes. The wipe clips screen space after transforming both images. */
import React, { useEffect, useRef, useState } from 'react'
import { boundCamera, clamp, fitImage, zoomCamera } from './compare-math.js'

export function Comparison({ original, result, mode, t, imageUrl, originalOnly, onOpen }) {
  const host = useRef(null), drag = useRef(null), wipeDrag = useRef(null), cameraRef = useRef({scale:1,x:0,y:0})
  const [camera,setCamera] = useState(cameraRef.current), [split,setSplit] = useState(50)
  const [size,setSize] = useState({width:1,height:1}), [natural,setNatural] = useState({})
  const update = next => { cameraRef.current=boundCamera(next);setCamera(cameraRef.current) }
  const base=result || original
  const ratio=(base?.width || natural[base?.url]?.width || 1)/(base?.height || natural[base?.url]?.height || 1)
  const paired=!!original && !!result && !originalOnly
  const side=mode==='side' && paired
  const shown=originalOnly?original:result||original
  const fit=fitImage((size.width-(side?24:0))/(side?2:1),size.height,ratio)
  const fitRef=useRef(fit);fitRef.current=fit
  useEffect(()=>{update({scale:1,x:0,y:0});setSplit(50)},[original?.url,result?.url])
  useEffect(()=>{
    const element=host.current
    const observer=new ResizeObserver(([entry])=>setSize({width:entry.contentRect.width,height:entry.contentRect.height}))
    observer.observe(element)
    // A non-passive listener keeps zoom local to the canvas instead of scrolling the transcript.
    const wheel=e=>{
      if(!base)return
      e.preventDefault()
      const pane=e.target.closest('.dq-pane')||element, rect=pane.getBoundingClientRect(), fitted=fitRef.current
      update(zoomCamera(cameraRef.current,cameraRef.current.scale*Math.exp(-clamp(e.deltaY,-120,120)*.003),
        {x:(e.clientX-rect.left-rect.width/2)/fitted.width,y:(e.clientY-rect.top-rect.height/2)/fitted.height}))
    }
    element.addEventListener('wheel',wheel,{passive:false})
    return()=>{observer.disconnect();element.removeEventListener('wheel',wheel)}
  },[!!base])
  const start=e=>{
    if(e.button!==0 || e.target.closest('button,input,[role=slider]'))return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,camera:cameraRef.current}
  }
  const move=e=>{
    const state=drag.current;if(!state||state.id!==e.pointerId)return
    update({...state.camera,x:state.camera.x+(e.clientX-state.x)/fit.width,y:state.camera.y+(e.clientY-state.y)/fit.height})
  }
  const end=()=>{drag.current=null}
  const image=(asset,label)=>asset&&<img draggable="false" src={imageUrl(asset)} alt={label} onLoad={e=>{
    const img=e.currentTarget;setNatural(old=>old[asset.url]?old:{...old,[asset.url]:{width:img.naturalWidth,height:img.naturalHeight}})
  }} style={{width:fit.width,height:fit.height,transform:`translate(calc(-50% + ${camera.x*fit.width}px),calc(-50% + ${camera.y*fit.height}px)) scale(${camera.scale})`}}/>
  return <div className="dq-canvas-shell">
    <div className={'dq-canvas '+(side?'dq-side':'')} ref={host} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end} onDoubleClick={()=>update({scale:1,x:0,y:0})}>
      {side?<><div className="dq-pane">{image(original,t('input'))}<span className="dq-canvas-label">{t('input')}</span></div><div className="dq-pane">{image(result,t('current'))}<span className="dq-canvas-label">{t('current')}</span></div></>:<div className="dq-pane">
        {paired&&mode==='wipe'?<>
          {image(result,t('current'))}
          <div className="dq-wipe-original" style={{clipPath:`inset(0 ${100-split}% 0 0)`}}>{image(original,t('input'))}</div>
          <span className="dq-canvas-label">{t('input')}</span><span className="dq-canvas-label dq-label-right">{t('current')}</span>
          <div className="dq-wipe-line" style={{left:split+'%'}}><span aria-hidden="true">‹ ›</span></div>
          <div className="dq-wipe-control" role="slider" tabIndex={0} aria-label={t('wipePosition')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(split)} style={{left:`calc(${split}% - 16px)`}}
            onPointerDown={e=>{if(e.button!==0)return;e.stopPropagation();e.preventDefault();wipeDrag.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId)}}
            onPointerMove={e=>{if(wipeDrag.current===e.pointerId){const rect=e.currentTarget.parentElement.getBoundingClientRect();setSplit(clamp((e.clientX-rect.left)/rect.width*100,0,100))}}}
            onPointerUp={()=>{wipeDrag.current=null}} onPointerCancel={()=>{wipeDrag.current=null}} onLostPointerCapture={()=>{wipeDrag.current=null}}
            onKeyDown={e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();setSplit(value=>e.key==='Home'?0:e.key==='End'?100:clamp(value+(e.key==='ArrowLeft'?-2:2),0,100))}}}/>
        </>:<>{image(shown,originalOnly||!result?t('input'):t('current'))}{shown&&<span className="dq-canvas-label">{originalOnly||!result?t('input'):t('current')}</span>}</>}
      </div>}
    </div>
    {base&&<div className="dq-camera" role="group" aria-label={t('zoomTools')}>
      <button title={t('zoomOut')} aria-label={t('zoomOut')} disabled={camera.scale<=1} onClick={()=>update(zoomCamera(cameraRef.current,camera.scale/1.25,{x:0,y:0}))}>−</button>
      <button className="dq-camera-value" title={t('fit')} onClick={()=>update({scale:1,x:0,y:0})}>{Math.round(camera.scale*100)}%</button>
      <button title={t('zoomIn')} aria-label={t('zoomIn')} disabled={camera.scale>=8} onClick={()=>update(zoomCamera(cameraRef.current,camera.scale*1.25,{x:0,y:0}))}>＋</button>
      <span className="dq-camera-divider"/><button onClick={()=>update({scale:1,x:0,y:0})}>{t('fit')}</button>
      <button onClick={()=>onOpen(shown||base)}>{t('zoom')}</button>
    </div>}
  </div>
}
