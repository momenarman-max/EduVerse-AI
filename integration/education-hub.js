// Wire contracts and fixture envelopes come from the same catalogue as the activity.
const eduRoster=['city-data','curriculum','activity-design','guidance','assessment'];
const eduRoles=['Validate city readings','Define learning skills','Design activities','Guide practice','Assess learning'];
const eduPrefix='education/hub-v3/';
const eduUUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function eduFault(code,status=400){return Object.assign(new Error(code),{status,code})}
function eduTime(env){return env.EDUCATION_TEST_CLOCK||new Date().toISOString()}
function eduConfigured(env){
 try{const u=new URL(env.HUB_URL);return !!env.HUB_API_KEY&&!u.username&&!u.password&&(u.protocol==='https:'||u.protocol==='http:'&&['127.0.0.1','localhost'].includes(u.hostname))}catch{return false}
}
async function eduCall(env,path,body){
 if(!eduConfigured(env))throw eduFault('SERVICE_UNAVAILABLE',503);
 for(const delay of [0,2000,10000,30000]){
 if(delay)await new Promise(resolve=>setTimeout(resolve,delay));
 let res;try{res=await fetch(env.HUB_URL.replace(/\/$/,'')+path,{method:body?'POST':'GET',redirect:'error',signal:AbortSignal.timeout(8000),headers:{'X-API-Key':env.HUB_API_KEY,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined})}catch(err){if(delay===30000)throw err;continue}
 if((res.status===429||res.status>=500)&&delay<30000)continue;
 if(!res.ok)throw eduFault('HUB_'+res.status,res.status);return res.json();
 }
}
async function eduOnce(bucket,key,make){
 const path=eduPrefix+key,existing=await bucket.get(path);
 if(existing)return existing.json();
 const value=make();
 if(await bucket.put(path,JSON.stringify(value),{onlyIf:{etagDoesNotMatch:'*'}}))return value;
 return (await bucket.get(path)).json();
}
function eduActivity(env,base,agent,status,action,to){
 const payload={action,summary:action};if(to)payload.counterpart_agent_id='education.'+to;
 if(base.message_id)payload.related_message_id=base.message_id;
 return {schema_version:'3.0',message_type:'agent_activity',message_id:crypto.randomUUID(),correlation_id:base.correlation_id,...(base.incident_id?{incident_id:base.incident_id}:{}),scenario_id:base.scenario_id,source_module:'education',source_agent_id:'education.'+agent,target_module:'platform',timestamp:eduTime(env),simulated:true,status,payload};
}
async function eduSend(env,key,create){
 const bucket=env.BUCKET;
 const event=await eduOnce(bucket,'out/'+key,create);
 if(event.event_type==='education.facility.context')await eduOnce(bucket,'schedule-index/'+event.message_id,()=>key);
 if(await bucket.get(eduPrefix+'ack/'+key))return event;
 const ack=await eduCall(env,'/v1/events',event);
 if(ack.accepted!==true||ack.message_id!==event.message_id)throw eduFault('INVALID_HUB_ACK',503);
 await bucket.put(eduPrefix+'ack/'+key,'true');return event;
}
async function energyReceipt(request,env){
 if(request.method!=='POST')throw eduFault('METHOD_NOT_ALLOWED',405);
 if(!env.ENERGY_RECEIPT_KEY)throw eduFault('RECEIPT_CHANNEL_UNCONFIGURED',503);
 if(request.headers.get('Authorization')!=='Bearer '+env.ENERGY_RECEIPT_KEY)throw eduFault('FORBIDDEN',403);
 const raw=await request.text();
 if(raw.length>8192)throw eduFault('INVALID_RECEIPT',400);
 let e;try{e=JSON.parse(raw)}catch{throw eduFault('INVALID_RECEIPT')}
 const related=e?.payload?.related_message_id;
 if(!eduUUID.test(related)||!eduUUID.test(e?.message_id)||related===e.message_id||e.schema_version!=='3.0'||
    e.source_module!=='energy'||e.source_agent_id!=='energy.energy-analysis'||e.target_module!=='platform'||
    e.message_type!=='agent_activity'||e.simulated!==true||!['active','processing','completed','error'].includes(e.status)||
    typeof e.payload.action!=='string'||!e.payload.action.trim()||typeof e.payload.summary!=='string'||!e.payload.summary.trim()||
    !Number.isFinite(Date.parse(e.timestamp)))throw eduFault('INVALID_RECEIPT');
 const bucket=env.BUCKET,index=await bucket.get(eduPrefix+'schedule-index/'+related);
 const key=index&&await index.json(),out=key&&await bucket.get(eduPrefix+'out/'+key);
 if(!out)throw eduFault('UNKNOWN_MESSAGE',404);
 const schedule=await out.json();
 if(schedule.correlation_id!==e.correlation_id||schedule.scenario_id!==e.scenario_id||schedule.incident_id!==e.incident_id||
    Date.parse(e.timestamp)<Date.parse(schedule.timestamp)||Date.parse(e.timestamp)>Date.parse(eduTime(env))+300000)throw eduFault('RECEIPT_MISMATCH',409);
 // Keep only the identifiers and status needed to demonstrate the handoff.
 const receipt={message_id:e.message_id,related_message_id:related,correlation_id:e.correlation_id,
   source_agent_id:e.source_agent_id,timestamp:e.timestamp,status:e.status,scenario_id:e.scenario_id};
 const saved=await eduOnce(bucket,'energy-log/'+e.message_id,()=>receipt);
 if(eduStable(saved)!==eduStable(receipt))throw eduFault('CONFLICT',409);
 // Keep each observation, including a subsequent processing error.
 await eduOnce(bucket,'receipts/'+related+'/'+e.message_id,()=>receipt);
 return json({received:true,message_id:e.message_id});
}
async function energyEvidence(env,ids){
 const bucket=env.BUCKET,key=ids.join('_')+'/assess/context';
 async function acknowledged(k){
  if(!await bucket.get(eduPrefix+'ack/'+k))return null;
  return (await bucket.get(eduPrefix+'out/'+k))?.json();
 }
 const incoming=await Promise.all(ids.map(id=>acknowledged(id+'/receive')));
 const event=await acknowledged(key),receipts=[];
 if(event){
  await eduOnce(bucket,'schedule-index/'+event.message_id,()=>key);
  let cursor;
  do{const page=await bucket.list({prefix:eduPrefix+'receipts/'+event.message_id+'/',cursor});
   for(const o of page.objects)receipts.push(await (await bucket.get(o.key)).json());
   cursor=page.truncated?page.cursor:undefined;
  }while(cursor);
 }
 return {event:event||null,incoming,receipts:receipts.sort((a,b)=>Date.parse(a.timestamp)-Date.parse(b.timestamp))};
}
let eduRegistration;
async function eduRegister(env){
 if(!eduConfigured(env))throw eduFault('SERVICE_UNAVAILABLE',503);
 if(!Number.isFinite(Date.parse(eduTime(env)))||!Number.isFinite(Number(env.EDUCATION_MAX_AGE_SECONDS||86400))||Number(env.EDUCATION_MAX_AGE_SECONDS||86400)<=0)throw eduFault('INVALID_CLOCK_POLICY',503);
 if(!eduRegistration)eduRegistration=(async()=>{
  const run=crypto.randomUUID();
  for(const [i,name] of eduRoster.entries()){
   const agent_id='education.'+name;
   const reply=await eduCall(env,'/v1/agents',{agent_id,module_id:'education',display_name:'ED'+(i+1)+' '+name,role:eduRoles[i]});
   if(reply.agent_id!==agent_id||reply.registered!==true)throw eduFault('REGISTRATION_FAILED',503);
   await eduSend(env,'startup/'+run+'/'+name,()=>eduActivity(env,{correlation_id:run,scenario_id:'SCN-education-startup'},name,'idle','registered'));
  }
 })().catch(e=>{eduRegistration=null;throw e});
 await eduRegistration;
}
function eduStable(v){return !v||typeof v!=='object'?JSON.stringify(v):Array.isArray(v)?'['+v.map(eduStable).join(',')+']':'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+eduStable(v[k])).join(',')+'}'}
async function eduConsume(env,e){
 const schema=eduSchemas[e?.event_type],p=e?.payload;
 if(!schema||!Object.hasOwn(eduSchemas,e.event_type)||e.event_type==='education.facility.context'||e.target_module!=='education'||e.source_agent_id!==schema.properties.source_agent_id.const||e.source_module!==schema.properties.source_module.const||e.relationship_id!==schema.properties.relationship_id.const)throw eduFault('UNAUTHORIZED_DIRECTION',403);
 if(typeof e.scenario_id!=='string'||!eduUUID.test(e.message_id)||!eduUUID.test(e.correlation_id)||e.simulated!==true||e.schema_version!=='3.0'||e.message_type!=='event'||!/^SCN-[\w-]+$/.test(e.scenario_id)||!p)throw eduFault('INVALID_MESSAGE');
 if('incident_id' in e&&(typeof e.incident_id!=='string'||!/^INC-\d{8}-\d{4}$/.test(e.incident_id)))throw eduFault('INVALID_MESSAGE');
 if(Object.keys(e).some(k=>!Object.hasOwn(schema.properties,k)))throw eduFault('INVALID_MESSAGE');
 const def=schema.properties.payload.properties;
 if(Object.keys(p).some(k=>!Object.hasOwn(def,k)))throw eduFault('INVALID_MESSAGE');
 for(const [name,rule] of Object.entries(def)){
  const value=p[name];
  if(rule.type==='string'?typeof value!=='string'||!value.trim():!Number.isFinite(value)||value<0||rule.type==='integer'&&!Number.isInteger(value))throw eduFault('INVALID_MESSAGE');
 }
 const dated=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\dT.*(Z|[+-]\d\d:\d\d)$/.test(v)&&Number.isFinite(Date.parse(v));
 const now=Date.parse(eduTime(env)),time=Date.parse(e.timestamp);
 if(!dated(e.timestamp)||!dated(p.window_start)||!dated(p.window_end)||Date.parse(p.window_end)<=Date.parse(p.window_start)||!(def.data_kind.enum||[def.data_kind.const]).includes(p.data_kind))throw eduFault('INVALID_MESSAGE');
 if(!Number.isFinite(now)||time>now+300000||now-time>Number(env.EDUCATION_MAX_AGE_SECONDS||86400)*1000)throw eduFault('STALE_DATA');
 const stored=await eduOnce(env.BUCKET,'in/'+e.message_id,()=>e);
 if(eduStable(stored)!==eduStable(e))throw eduFault('CONFLICT',409);
 await eduSend(env,e.message_id+'/receive',()=>eduActivity(env,e,'city-data','processing','validated_dataset'));
}
async function eduPoll(env){
 const bucket=env.BUCKET,key=eduPrefix+'cursor',old=await bucket.get(key),since=old?await old.text():'0';
 const batch=await eduCall(env,'/v1/events?since='+encodeURIComponent(since));
 if(!Array.isArray(batch.items)||typeof batch.next_cursor!=='string')throw eduFault('INVALID_HUB_BATCH',503);
 const rejected=[];
 for(const e of batch.items){try{await eduConsume(env,e)}catch(err){
  if(!['INVALID_MESSAGE','UNAUTHORIZED_DIRECTION','STALE_DATA','CONFLICT'].includes(err.code))throw err;
  const reason={message_id:eduUUID.test(e?.message_id)?e.message_id:null,code:err.code};
  await bucket.put(eduPrefix+'reject/'+(reason.message_id||crypto.randomUUID())+'/'+err.code,JSON.stringify(reason));rejected.push(reason);
 }}
 await bucket.put(key,batch.next_cursor,{onlyIf:old?{etagMatches:old.etag}:{etagDoesNotMatch:'*'}});
 return {received:batch.items.length-rejected.length,rejected};
}
async function eduStep(env,body){
 const ids=body.ids;
 if(!Array.isArray(ids)||!ids.length||ids.length>2||!ids.every(id=>eduUUID.test(id))||new Set(ids).size!==ids.length)throw eduFault('INVALID_MESSAGE');
 const events=await Promise.all(ids.map(async id=>(await env.BUCKET.get(eduPrefix+'in/'+id))?.json()));
 if(events.some(e=>!e))throw eduFault('UNKNOWN_MESSAGE',404);
 const first=events[0],last=events.at(-1);
 if(events.length===2&&(first.incident_id!==last.incident_id||first.event_type!==last.event_type||first.correlation_id!==last.correlation_id||first.scenario_id!==last.scenario_id||['facility_group','zone_id','source_ref','material','data_kind'].some(k=>first.payload[k]!==last.payload[k])||first.payload.dataset_id===last.payload.dataset_id||Date.parse(last.payload.window_start)<Date.parse(first.payload.window_end)||Date.parse(last.payload.window_end)-Date.parse(last.payload.window_start)!==Date.parse(first.payload.window_end)-Date.parse(first.payload.window_start)))throw eduFault('INVALID_COMPARISON');
 if(['energy.consumption.summary','waste.collection.summary'].includes(first.event_type)&&events.length!==2)throw eduFault('MISSING_READING');
 const route={design:[[0,1],[0,2],[1,2]],guide:[[1,3],[2,3]],assess:[[1,4],[2,4],[3,4]]}[body.step];
 if(!Array.isArray(route))throw eduFault('INVALID_STEP');
 const trace=[],base=ids.join('_'),key=base+'/'+body.step;
 const prior={guide:'design',assess:'guide'}[body.step];
 if(prior&&!await env.BUCKET.get(eduPrefix+'step/'+base+'/'+prior))throw eduFault('STEP_OUT_OF_ORDER',409);
 for(const [from,to] of route){
  for(const [agent,status,other] of [[from,'sending',to],[to,'processing',from]]){
   const row=await eduSend(env,key+'/'+from+to+status,()=>eduActivity(env,last,eduRoster[agent],status,body.step,eduRoster[other]));trace.push(row);
  }
 }
 if(body.step==='assess'){
  trace.push(await eduSend(env,key+'/completed',()=>eduActivity(env,last,'assessment','completed','independent_check_recorded')));
  if(last.event_type==='energy.consumption.summary'&&events.length===2){
   const start=Date.parse(last.payload.window_end);
   trace.push(await eduSend(env,key+'/context',()=>({schema_version:'3.0',message_id:crypto.randomUUID(),correlation_id:last.correlation_id,...(last.incident_id?{incident_id:last.incident_id}:{}),message_type:'event',event_type:'education.facility.context',relationship_id:'R15',source_module:'education',source_agent_id:'education.city-data',target_module:'energy',simulated:true,timestamp:eduTime(env),scenario_id:last.scenario_id,payload:{facility_group:last.payload.facility_group,window_start:new Date(start).toISOString(),window_end:new Date(start+52*60000).toISOString(),schedule_label:'class session',source_ref:'FIX-MAP-01'}})));
  }
 }
 await env.BUCKET.put(eduPrefix+'step/'+key,'true');
 return trace;
}
async function educationIntegration(request,url,env){
 try{
  if(url.pathname==='/health'){
   if(request.method!=='GET')throw eduFault('METHOD_NOT_ALLOWED',405);
   await eduRegister(env);return json({status:'ok',version:'3.0',time:eduTime(env)});
  }
  if(url.pathname==='/api/education/hub/energy-receipt')return await energyReceipt(request,env);
  if(!siteOwner(request))throw eduFault('FORBIDDEN',403);
  if(request.method!=='POST'||request.headers.get('origin')!==url.origin)throw eduFault('FORBIDDEN',403);
  if(url.pathname==='/api/education/hub/context'){
   const {ids}=await request.json();
   if(!Array.isArray(ids)||ids.length!==2||!ids.every(id=>typeof id==='string'&&eduUUID.test(id))||ids[0]===ids[1])throw eduFault('INVALID_MESSAGE');
   return json(await energyEvidence(env,ids));
  }
  await eduRegister(env);
  if(url.pathname==='/api/education/hub/step')return json({trace:await eduStep(env,await request.json())});
  if(url.pathname!=='/api/education/hub/sync')throw eduFault('NOT_FOUND',404);
  const result=await eduPoll(env),items=[];
  let cursor;
  do{const page=await env.BUCKET.list({prefix:eduPrefix+'in/',cursor});
   for(const o of page.objects)items.push(await(await env.BUCKET.get(o.key)).json());
   cursor=page.truncated?page.cursor:undefined;
  }while(cursor);
  return json({...result,items});
 }catch(err){return json({error:{code:err.code||'SERVICE_UNAVAILABLE',message:err.code||'Integration Hub unavailable',details:{}}},err.status||503)}
}

