/** A real bundled photograph becomes a reference; preparing it never submits inference. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import { mkdtemp, rm, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createStudio } from '../studio.js'

test('color enhancement uploads the real photograph, preserves the source and commits only on success', async () => {
  const root = await mkdtemp(join(tmpdir(), 'danqing-enhancement-'))
  const input = { image_id:'a'.repeat(32), name:'Original', url:'/files/'+'a'.repeat(32)+'.png' }
  const reference = { preset_id:'old-reference', name:'Old reference' }, selected='b'.repeat(32)
  const uploaded='c'.repeat(32), calls=[], started=Promise.withResolvers(), release=Promise.withResolvers()
  let failed=false, studio
  try {
    await writeFile(join(root,'studio.json'), JSON.stringify({chat:{mode:'sr',input,reference,selected,assets:[input]}}))
    studio = await createStudio({root,getTasks:()=>[],refreshJob:async()=>{},request:async(path,options)=>{
      calls.push(path)
      assert.equal(path,'/api/upload')
      assert.equal(options.method,'POST')
      const photo=options.body.get('image')
      assert.equal(photo.name,'color-enhancement.jpg')
      assert.equal(photo.type,'image/jpeg')
      assert.deepEqual(Buffer.from(await photo.arrayBuffer()),await readFile(new URL('../assets/color-enhancement.jpg',import.meta.url)))
      started.resolve();await release.promise
      return {status:failed?503:200,bytes:Buffer.from(JSON.stringify({image_id:uploaded,width:1280,height:853}))}
    }})
    const call=async(method='GET',patch)=>{
      const req=Readable.from(patch?[Buffer.from(JSON.stringify(patch))]:[]);req.method=method
      return (await studio.handle(req,new URL('http://localhost/api/painting-workbench/studio?session=chat'))).body
    }
    const pending=call('PATCH',{action:'enhance'})
    // An explicit barrier keeps the request in flight while the stale-input guard is observed.
    await started.promise
    try {
      assert.throws(()=>studio.assertReady('chat'),/仍在上传/)
      assert.deepEqual((await call()).reference,reference)
    } finally {release.resolve();await pending}
    studio.assertReady('chat')
    const board=await call()
    assert.deepEqual(board.input,input)
    assert.equal(board.selected,selected)
    assert.equal(board.mode,'transfer')
    assert.equal(board.reference.image_id,uploaded)
    assert.equal(board.reference.purpose,'color-enhancement')
    assert.equal(board.reference.strength,0.35)
    assert.deepEqual(calls,['/api/upload'])
    const snapshot={context:studio.context('chat')}
    const fixture=new URL('./enhancement.snapshot.json',import.meta.url)
    if(process.env.UPDATE_DANQING_SNAPSHOT==='1')await writeFile(fixture,JSON.stringify(snapshot,null,2)+'\n')
    assert.deepEqual(snapshot,JSON.parse(await readFile(fixture,'utf8')))
    await call('PATCH',{slot:'reference',clear:true})
    failed=true
    await assert.rejects(call('PATCH',{action:'enhance'}),/检查图像服务后重试/)
    assert.equal((await call()).reference,null)
    assert.deepEqual((await call()).input,input)
    studio.assertReady('chat')
  } finally {
    release.resolve()
    await studio?.dispose()
    await rm(root,{recursive:true,force:true})
  }
})
