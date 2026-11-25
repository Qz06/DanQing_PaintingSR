import React from 'react'
import {afterEach,beforeEach,expect,it,vi} from 'vitest'
import {cleanup,fireEvent,render,screen} from '@testing-library/react'
import {Comparison} from '../comparison.jsx'
import {MessageResultCards,ResultCard,resultId} from '../result-card.jsx'

afterEach(()=>{cleanup();vi.unstubAllGlobals();vi.restoreAllMocks()})
beforeEach(()=>{
  vi.stubGlobal('ResizeObserver',class{constructor(callback){this.callback=callback}observe(){this.callback([{contentRect:{width:900,height:700}}])}disconnect(){}})
  vi.stubGlobal('PointerEvent',class extends MouseEvent{constructor(type,options={}){super(type,options);this.pointerId=options.pointerId??1}})
})
const props={original:{url:'/original',width:256,height:256},result:{url:'/result',width:1024,height:1024},mode:'side',t:key=>key,imageUrl:asset=>asset.url,onOpen:vi.fn()}
it('wheel and pointer gestures move both panes together, and fitting resets the common camera',()=>{
  const view=render(<Comparison {...props}/>),canvas=view.container.querySelector('.dq-canvas')
  canvas.setPointerCapture=()=>{}
  const pane=view.container.querySelector('.dq-pane')
  pane.getBoundingClientRect=()=>({left:0,top:0,width:438,height:700})
  const transforms=()=>[...view.container.querySelectorAll('.dq-pane>img')].map(img=>img.style.transform)
  fireEvent.wheel(pane,{deltaY:-100,clientX:219,clientY:350})
  const zoomed=transforms()
  expect(zoomed[0]).toBe(zoomed[1]);expect(zoomed[0]).not.toContain('scale(1)')
  fireEvent.pointerDown(canvas,{button:0,clientX:200,clientY:300})
  fireEvent.pointerMove(canvas,{clientX:240,clientY:330})
  fireEvent.pointerUp(canvas)
  const moved=transforms();expect(moved[0]).toBe(moved[1]);expect(moved).not.toEqual(zoomed)
  fireEvent.click(screen.getByRole('button',{name:'fit'}))
  expect(transforms()[0]).toContain('scale(1)')
})
it('wipe gestures and keyboard reveal original pixels without moving the camera',()=>{
  const view=render(<Comparison {...props} mode="wipe"/>),slider=screen.getByRole('slider')
  slider.setPointerCapture=vi.fn();slider.hasPointerCapture=()=>false
  slider.parentElement.getBoundingClientRect=()=>({left:0,width:900})
  fireEvent.pointerMove(slider,{clientX:225})
  expect(slider.getAttribute('aria-valuenow')).toBe('50')
  fireEvent.pointerDown(slider,{button:0,clientX:450})
  expect(slider.setPointerCapture).toHaveBeenCalledWith(1)
  fireEvent.pointerMove(slider,{pointerId:2,clientX:675})
  expect(slider.getAttribute('aria-valuenow')).toBe('50')
  fireEvent.pointerMove(slider,{clientX:225})
  expect(slider.getAttribute('aria-valuenow')).toBe('25')
  expect(view.container.querySelector('.dq-wipe-original').style.clipPath).toBe('inset(0 75% 0 0)')
  fireEvent.pointerUp(slider)
  fireEvent.pointerMove(slider,{clientX:675})
  expect(slider.getAttribute('aria-valuenow')).toBe('25')
  for(const stop of [fireEvent.pointerCancel,fireEvent.lostPointerCapture]){
    fireEvent.pointerDown(slider,{button:0,clientX:225})
    stop(slider)
    fireEvent.pointerMove(slider,{clientX:675})
    expect(slider.getAttribute('aria-valuenow')).toBe('25')
  }
  fireEvent.keyDown(slider,{key:'End'});expect(slider.getAttribute('aria-valuenow')).toBe('100')
  fireEvent.keyDown(slider,{key:'Home'});expect(slider.getAttribute('aria-valuenow')).toBe('0')
  view.rerender(<Comparison {...props} mode="single"/>);expect(screen.queryByRole('slider')).toBeNull()
  expect(view.container.querySelectorAll('.dq-pane img')).toHaveLength(1)
})
it('result cards select a session-owned version and preserve ordinary attachment galleries',async()=>{
  const id='a'.repeat(32),fetchMock=vi.fn(async(_url,opts)=>({ok:true,json:async()=>({results:[{id,url:'/files/'+id+'.png',width:1024,height:1024}]})}))
  vi.stubGlobal('fetch',fetchMock)
  const view=render(<ResultCard sessionId="chat" matched={id} t={key=>key}/>)
  const button=await screen.findByRole('button',{name:/edition 01/})
  fireEvent.click(button)
  await screen.findByText('1024 × 1024 · shownOnCanvas')
  expect(fetchMock.mock.calls[1][0]).toContain('session=chat')
  expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toEqual({selected:id})
  view.unmount()
  const factory=vi.fn(()=> <span>Native gallery</span>)
  render(<MessageResultCards images={[{attachment:{attachmentId:'user',name:'user.png'}}]} renderFactorySlot={factory}/>)
  expect(screen.getByText('Native gallery')).toBeTruthy()
  expect(resultId('https://unrelated.example/api/painting-workbench/files/'+id+'.png')).toBeNull()
  expect(resultId('/api/painting-workbench/files/'+id+'.png')).toBe(id)
})
