/** The workspace persists session assets and never resolves another chat's result. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import { mkdtemp, rm, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createStudio } from '../studio.js'

test('uploads, presets, historical selection, source roles and persistence are scoped to a conversation', async () => {
  const root = await mkdtemp(join(tmpdir(), 'danqing-studio-'))
  const tasks = [], input = 'a'.repeat(32), result = 'b'.repeat(32)
  const presets = Array.from({length:10},(_,i)=>({id:'preset-'+i,title:'Painting '+i,url:'/api/color-presets/preset-'+i+'/image'}))
  const options = { root, getTasks:()=>tasks, refreshJob:async()=>{}, request:async path=>({ status:200,
    bytes:Buffer.from(JSON.stringify(path==='/api/upload'?{image_id:input,width:256,height:256}:{presets})) }) }
  const studio = await createStudio(options)
  const call = async (session, method='GET', payload, suffix='') => {
    const req = Readable.from(payload===undefined?[]:[Buffer.from(typeof payload==='string'?payload:JSON.stringify(payload))])
    req.method=method;req.headers={'content-type':'multipart/form-data; boundary=test'}
    return (await studio.handle(req,new URL('http://localhost/api/painting-workbench/studio'+suffix+'?session='+session+(suffix?'&slot=input&name=landscape.png':'')))).body
  }
  try {
    assert.equal(studio.context('chat-a'),'')
    await call('chat-a','POST','test image','/upload')
    assert.equal((await call('chat-a')).input.image_id,input)
    assert.equal((await call('chat-b')).input,null)
    await call('chat-a','PATCH',{slot:'reference',preset_id:'preset-9'})
    const context = studio.context('chat-a')
    assert.match(context,/超分只使用input，不使用reference/)
    assert.match(context,/preset-9/)
    assert.equal((await call('chat-a')).mode,'sr')
    await assert.rejects(call('chat-a','PATCH',{slot:'reference',preset_id:'unknown'}),/参考画作不存在/)
    tasks.push({id:result,sessionId:'chat-a',action:'pipeline',payload:{route:'sr'},state:{status:'done',result:{url:'/files/'+result+'.png',output_size:[1024,1024]}}})
    await call('chat-a','PATCH',{selected:result})
    await assert.rejects(call('chat-b','PATCH',{selected:result}),/此对话/)
    await call('chat-a','PATCH',{slot:'input',result_id:result})
    assert.equal((await call('chat-a')).input.result_id,result)
    await call('chat-a','PATCH',{slot:'input',clear:true})
    assert.equal((await call('chat-a')).input,null)
    assert.match(studio.context('chat-a'),/available_inputs/)
    await call('chat-a','PATCH',{slot:'input',image_id:input})
    await studio.complete('chat-a', result)
    const fixture = new URL('./studio.snapshot.json', import.meta.url)
    const snapshot = { context: studio.context('chat-a') }
    if (process.env.UPDATE_DANQING_SNAPSHOT === '1') await writeFile(fixture, JSON.stringify(snapshot,null,2)+'\n')
    assert.deepEqual(snapshot, JSON.parse(await readFile(fixture,'utf8')))
    await studio.dispose()
    const restored = await createStudio(options)
    assert.match(restored.context('chat-a'),new RegExp(result))
    assert.equal(restored.context('chat-b'),'')
    await restored.dispose()
    await assert.rejects(call('../not-a-session'),/选择或新建/)
  } finally { await studio.dispose();await rm(root,{recursive:true,force:true}) }
})

test('an in-flight upload prevents using an old source for a new image operation', async () => {
  const root=await mkdtemp(join(tmpdir(),'danqing-pending-'))
  let release
  const studio=await createStudio({root,getTasks:()=>[],refreshJob:async()=>{},request:()=>new Promise(resolve=>{release=()=>resolve({status:200,bytes:Buffer.from(JSON.stringify({image_id:'a'.repeat(32)}))})})})
  const req=Readable.from([Buffer.from('image')]);req.method='POST';req.headers={}
  try {
    const pending=studio.handle(req,new URL('http://localhost/api/painting-workbench/studio/upload?session=chat-a&slot=input'))
    await new Promise(resolve=>setImmediate(resolve))
    assert.throws(()=>studio.assertReady('chat-a'),/仍在上传/)
    assert.doesNotThrow(()=>studio.assertReady('chat-b'))
    assert.match(studio.context('chat-a'),/不要使用之前的图片/)
    release();await pending
    assert.doesNotThrow(()=>studio.assertReady('chat-a'))
  } finally {await studio.dispose();await rm(root,{recursive:true,force:true})}
})

test('older chat results restore their corresponding originals without requiring another upload', async () => {
  const root=await mkdtemp(join(tmpdir(),'danqing-legacy-'))
  const first='a'.repeat(32), second='b'.repeat(32), original='c'.repeat(32), other='d'.repeat(32)
  const tasks=[{id:first,sessionId:'legacy',action:'pipeline',payload:{image_id:original},state:{status:'done',result:{url:'/files/'+first+'.png',original_size:[256,256]}}},
    {id:second,sessionId:'legacy',action:'pipeline',payload:{image_id:other},state:{status:'done',result:{url:'/files/'+second+'.png',original_size:[256,256]}}}]
  const studio=await createStudio({root,getTasks:()=>tasks,refreshJob:async()=>{},request:async()=>{throw Error('No upload needed')}})
  async function call(method='GET',patch) {
    const req=Readable.from(patch?[Buffer.from(JSON.stringify(patch))]:[]);req.method=method
    return (await studio.handle(req,new URL('http://localhost/api/painting-workbench/studio?session=legacy'))).body
  }
  try {
    assert.equal((await call()).input.image_id,original)
    assert.equal((await call()).results.find(item=>item.id===first).original.image_id,original)
    assert.equal((await call()).results.find(item=>item.id===second).original.image_id,other)
    assert.equal((await call()).assets.length,2)
    await call('PATCH',{selected:second})
    assert.equal((await call()).input.image_id,other)
    await call('PATCH',{slot:'input',clear:true})
    assert.equal((await call()).input,null)
    await call('PATCH',{slot:'input',image_id:original})
    assert.equal((await call()).input.image_id,original)
  } finally {await studio.dispose();await rm(root,{recursive:true,force:true})}
})
