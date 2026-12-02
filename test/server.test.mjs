import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {localBucket} from '../dev.mjs';
execFileSync(process.execPath,['build.mjs'],{env:{...process.env,TEACHER_OWNER_EMAIL:'owner@example.test'}});
const worker=(await import('../dist/server/index.js')).default;
const base='http://127.0.0.1:4173',owner={'oai-authenticated-user-id':'t1','oai-authenticated-user-email':'owner@example.test'},guest={'oai-authenticated-user-id':'t2','oai-authenticated-user-email':'t2@example.test'};
test('API responses, room isolation and write limits',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'eduverse-test-'));t.after(()=>rmSync(dir,{force:true,recursive:true}));
  const env={BUCKET:localBucket(dir)};
  const req=(url,method='GET',headers={},body)=>worker.fetch(new Request(base+url,{method,headers:{origin:base,...headers},body:body===undefined?undefined:typeof body==='string'?body:JSON.stringify(body)}),env);
  const list=()=>req('/api/sessions?action=list','GET',guest);
  assert.equal((await list()).status,403);
  assert.equal((await req('/api/teachers','POST',owner,{action:'grant',email:guest['oai-authenticated-user-email']})).status,200);
  const create=async who=>(await (await req('/api/sessions?action=create','POST',who,{lesson:'energy',place:'school'})).json()).code;
  const one=await create(owner),two=await create(guest);
  assert.ok(one&&two&&one!==two);assert.deepEqual((await (await list()).json()).map(r=>r.code),[two]);
  assert.equal((await req('/api/sessions?action=review&code='+one,'GET',guest)).status,403);
  assert.equal((await req('/api/class?key=class/'+('a'.repeat(64))+'/shelter','PATCH',owner,'{')).status,400);
  assert.equal((await req('/api/teachers','POST',owner,{action:'revoke',email:guest['oai-authenticated-user-email']})).status,200);assert.equal((await list()).status,403);
  const page=await req('/');assert.match(page.headers.get('content-security-policy'),/frame-ancestors/);assert.equal(page.headers.get('x-content-type-options'),'nosniff');
  const answer={name:'اختبار',activity:'energy',rows:[]},learner={'X-Learner-Key':crypto.randomUUID(),'cf-connecting-ip':'local-test'};
  for(let n=0;n<80;n++)assert.equal((await req('/api/attempt','POST',learner,answer)).status,200);
  const address='shared-school',bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(address)),ipHash=Buffer.from(bytes).toString('hex');
  await env.BUCKET.put('limits/ip/'+ipHash,JSON.stringify({count:299,until:Date.now()+60000}));
  for(const status of [200,429])assert.equal((await req('/api/attempt','POST',{'X-Learner-Key':crypto.randomUUID(),'cf-connecting-ip':address},answer)).status,status);
  const limit=await req('/api/attempt','POST',learner,answer);assert.equal(limit.status,429);assert.ok(Number(limit.headers.get('retry-after'))>0);
});

test('a scheduled water task retains its exact readings through correction and a second check',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'eduverse-recall-'));t.after(()=>rmSync(dir,{force:true,recursive:true}));
  const env={BUCKET:localBucket(dir)},token=crypto.randomUUID(),student=Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))).toString('hex');
  await env.BUCKET.put('class/'+student+'/water','{}');
  const teacherQuery='?class&activity=water&student='+student,studentQuery='?activity=water';
  async function call(query,method,body){
    const response=await worker.fetch(new Request(base+'/api/recall'+query,{method,headers:{origin:base,...(query.includes('class')?owner:{'X-Learner-Key':token})},body:body===undefined?undefined:JSON.stringify(body)}),env);
    assert.equal(response.status,200);return response.json();
  }
  const key='recall/'+student+'/water';
  async function makeDue(stage){
    const record=await (await env.BUCKET.get(key)).json();
    (stage==='initial'?record:record[stage]).due=Date.now()-1;
    await env.BUCKET.put(key,JSON.stringify(record));
  }
  const first=await call(teacherQuery,'POST');
  assert.deepEqual((await call(teacherQuery,'POST')).readings,first.readings);
  assert.deepEqual(await call('','GET'),[]);
  await makeDue('initial');
  const [issued]=await call('','GET');
  assert.equal(issued.prompt,(await call(teacherQuery,'GET')).prompt);
  assert.equal(issued.values,undefined);
  assert.equal((await call(studentQuery,'POST',{values:[0,0],choice:0,reason:'test'})).status,'review');
  for(const stage of ['repair','recheck']){
    await call(teacherQuery+'&'+stage,'POST');
    if(stage==='recheck')await makeDue(stage);
    const record=await call(teacherQuery,'GET'),rows=record.readings[stage];
    assert.notDeepEqual(rows,record.readings.initial);
    const question=(await call('','GET')).find(q=>q[stage]);
    assert.equal(question.prompt,record.stagePrompts[stage==='repair'?0:1]);
    const values=rows.map(([litres,percent])=>litres*percent/100);
    assert.equal((await call(studentQuery+'&'+stage,'POST',{values,choice:values.indexOf(Math.max(...values)),reason:'test'})).status,'retained');
  }
});
