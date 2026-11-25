import {test} from 'node:test'
import assert from 'node:assert/strict'
import {fitImage,zoomCamera,boundCamera} from '../compare-math.js'

test('a common fit preserves image proportions for portrait, square and landscape canvases',()=>{
  assert.deepEqual(fitImage(900,700,1),{width:700,height:700})
  assert.deepEqual(fitImage(600,800,.5),{width:400,height:800})
  assert.deepEqual(fitImage(600,800,2),{width:600,height:300})
})
test('cursor-anchored zoom preserves the same image coordinate and constrains panning',()=>{
  const before={scale:2,x:.2,y:-.3}, anchor={x:.1,y:.25}
  const after=zoomCamera(before,4,anchor)
  assert.ok(Math.abs((anchor.x-before.x)/before.scale-(anchor.x-after.x)/after.scale)<1e-10)
  assert.ok(Math.abs((anchor.y-before.y)/before.scale-(anchor.y-after.y)/after.scale)<1e-10)
  assert.deepEqual(boundCamera({scale:1,x:100,y:-100}),{scale:1,x:0,y:0})
  assert.deepEqual(boundCamera({scale:2,x:100,y:-100}),{scale:2,x:.5,y:-.5})
  assert.equal(zoomCamera(before,50,anchor).scale,8)
  assert.equal(zoomCamera(before,.1,anchor).scale,1)
})
