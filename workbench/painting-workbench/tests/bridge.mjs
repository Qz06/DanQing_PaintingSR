/** Run with node --test tests/bridge.mjs. All inference endpoints are local substitutes. */
import {test} from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import {mkdtemp,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {apply} from '../index.js'

test('submission, recovery, binary integrity, errors and response-body timeout',async()=>{
 const root=await mkdtemp(join(tmpdir(),'painting-test-'));const saved=process.env.DSH_HOME;process.env.DSH_HOME=root
 let mode='normal',submissions=0,uploads=0,lastRestore,tool,handler,promptSection,claimHandler,cleanup=[]
 const id='a'.repeat(32),nextId='b'.repeat(32),importedId='c'.repeat(32),png=Buffer.from('89504e470d0a1a0a00ff80','hex')
 const upstream=http.createServer(async(req,res)=>{const chunks=[];for await(const chunk of req)chunks.push(chunk);const body=Buffer.concat(chunks);res.setHeader('content-type','application/json');
 if(req.url==='/api/upload'){assert.match(req.headers['content-type'],/multipart\/form-data; boundary=/);uploads++;if(uploads===2){assert.ok(body.includes(png));assert.match(body.toString(),/painting-a{32}\.png/)}res.end(JSON.stringify({image_id:uploads===2?importedId:'upload-test'}));return}
 if(mode==='slow'){res.writeHead(200);res.write('{');return}
 if(req.url==='/api/restore'){submissions++;lastRestore=JSON.parse(body);res.statusCode=202;res.end(JSON.stringify({id:submissions===1?id:nextId}));return}
 if(req.url==='/api/jobs/'+id&&mode==='pending'){res.end(JSON.stringify({id,status:'running'}));return}
 if(req.url==='/api/jobs/'+nextId){res.end(JSON.stringify({id:nextId,status:'done',kind:'restore',result:{url:'/files/'+nextId+'-sr.png'}}));return}
 if(req.url==='/api/jobs/'+id){res.end(JSON.stringify({id,status:'done',kind:'restore',result:{url:'/files/'+id+'-sr.png',width:1024,height:1024,model_id:'dit4sr-r1-trained-18000',checkpoint_step:18000,original_size:[1095,1061],processed_size:[256,248],output_size:[1024,992],reduced_input:true}}));return}
 if(req.url.startsWith('/files/')){res.setHeader('content-type','image/png');res.end(png);return}
 res.statusCode=400;res.end(JSON.stringify({error:'invalid request'}))})
 await new Promise(r=>upstream.listen(0,'127.0.0.1',r))
 async function mount(){await apply({on:(name,callback)=>{if(name==='agent/inbox/claimed')claimHandler=callback;return()=>{}},systemPrompt:{section:s=>{assert.equal(typeof s.text,'function');promptSection=s;return()=>{}}},connection:{requestRejection:req=>req.headers['x-test-deny'] ? 401 : undefined},effect(fn){cleanup.push(fn())},attachments:{saveImage:async()=>({attachmentId:'result-ref',mediaType:'image/png',width:1024,height:1024,bytes:png.length}),readImage:async()=>({data:png})},webServer:{getOrigin:()=> 'http://127.0.0.1',register(r){handler=r.handler;return()=>{}}},tools:{register(t){tool=t;return()=>{}}}},{serviceUrl:'http://127.0.0.1:'+upstream.address().port,requestTimeoutMs:1000,waitTimeoutMs:100,pollIntervalMs:20})}
 const server=http.createServer((req,res)=>handler(req,res));await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/api/painting-workbench'
 const ref={attachmentId:'user-ref',mediaType:'image/png',width:256,height:256,bytes:png.length};const exec={signal:new AbortController().signal,agent:{session:{id:'chat-1',deriveMessages:()=>[{role:'user',content:[{type:'image',attachment:ref}]}]}}}
 async function dispose(){for(const d of cleanup.reverse())await d?.();cleanup=[]}
 try{
 await mount();const beforeAdmission={session:{deriveMessages:()=>[]}};claimHandler({agent:beforeAdmission,message:{id:'new-claim',role:'user',source:{kind:'user'},content:[{type:'text',text:'这张图片超分修复'}]},turn:1});assert.match(promptSection.text({agent:beforeAdmission}),/大肥鱼/);assert.equal(promptSection.text({agent:{session:{deriveMessages:()=>[]}}}),'');assert.equal(JSON.parse(await tool.execute({action:'chat-images'},exec)).images[0].attachmentId,'user-ref');assert.equal(JSON.parse(await tool.execute({action:'import-chat-image'},exec)).image_id,'upload-test');await assert.rejects(tool.execute({action:'import-chat-image',payload:{attachment_id:'outside-chat'}},exec),/No matching/);assert.equal(JSON.parse(await tool.execute({action:'restore',payload:{image_id:'test'}},exec)).id,id)
 const rerun={action:'restore',payload:{source_result_id:id,positive_prompt:'Preserve ink and faces',cfg:3,seed:3407}};
 mode='pending';await assert.rejects(tool.execute(rerun,exec),/no completed image/);mode='normal';
 assert.equal(uploads,1);assert.equal(submissions,1);
 const result=await tool.execute({action:'job',payload:{id}},exec);assert.equal(tool.output.render({},result)[1].type,'image');const facts=JSON.parse(result);assert.equal(facts.modelId,'dit4sr-r1-trained-18000');assert.equal(facts.checkpointStep,18000);assert.deepEqual(facts.originalSize,[1095,1061]);assert.deepEqual(facts.processedSize,[256,248]);assert.deepEqual(facts.outputSize,[1024,992]);assert.match(facts.replyHint,/reduced-resolution copy/);assert.equal(submissions,1)
 await dispose();await mount();const history=JSON.parse(await tool.execute({action:'history'},exec));assert.equal(history.tasks[0].state.status,'done')
 const otherChat={...exec,agent:{session:{...exec.agent.session,id:'chat-2'}}};
 await assert.rejects(tool.execute(rerun,otherChat),/this conversation/);
 await assert.rejects(tool.execute({...rerun,payload:{...rerun.payload,image_id:importedId}},exec),/either an input image or a previous result/);
 assert.equal(uploads,1);assert.equal(submissions,1);
 assert.equal(JSON.parse(await tool.execute(rerun,exec)).id,nextId);
 assert.deepEqual(lastRestore,{image_id:importedId,positive_prompt:'Preserve ink and faces',cfg:3,seed:3407});
 const nextResult=JSON.parse(await tool.execute({action:'job',payload:{id:nextId}},exec));
 assert.equal(nextResult.sourceResultId,id);assert.equal(nextResult.id,nextId);
 const continuedHistory=JSON.parse(await tool.execute({action:'history'},exec));
 assert.equal(continuedHistory.tasks[0].payload.source_result_id,id);
 assert.equal((await fetch(url+'/private')).status,404)
 assert.equal((await fetch(url+'/history',{headers:{'x-test-deny':'1'}})).status,401)
 const form=new FormData();form.append('image',new Blob([png],{type:'image/png'}),'test.png');const upload=await fetch(url+'/api/upload',{method:'POST',body:form});assert.equal((await upload.json()).image_id,'upload-test')
 assert.equal((await fetch(url+'/api/restore',{method:'POST'})).status,405)
 const r=await fetch(url+'/files/'+id+'-sr.png');assert.deepEqual(Buffer.from(await r.arrayBuffer()),png)
 await assert.rejects(tool.execute({action:'config'},exec),/invalid request/)
 mode='slow';const start=Date.now();await assert.rejects(tool.execute({action:'config'},exec),/timed out/);assert.ok(Date.now()-start<3000)
 assert.equal(submissions,2)
 const notices=await (await fetch(url+'/notices?after=0')).json();assert.equal(notices.notices.at(-1).kind,'uncertain');assert.equal((await (await fetch(url+'/notices?after='+notices.notices.at(-1).seq)).json()).notices.length,0)
 }finally{await dispose();server.closeAllConnections();upstream.closeAllConnections();await Promise.all([new Promise(r=>server.close(r)),new Promise(r=>upstream.close(r))]);if(saved===undefined)delete process.env.DSH_HOME;else process.env.DSH_HOME=saved;await rm(root,{recursive:true,force:true})}
})
