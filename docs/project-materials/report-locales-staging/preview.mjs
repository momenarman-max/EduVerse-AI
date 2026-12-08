import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const {default:worker}=await import(pathToFileURL(resolve('city-lab/dist/server/index.js')));
for(const port of [8841,8842]){
 const rows=new Map();
 const BUCKET={
  get:async key=>rows.get(key)||null,
  put:async(key,value,opts={})=>{const id=randomUUID();const item={key,version:id,etag:id,customMetadata:opts.customMetadata,json:async()=>JSON.parse(value)};rows.set(key,item);return item},
  list:async({prefix})=>({objects:[...rows.values()].filter(v=>v.key.startsWith(prefix)),truncated:false})
 };
 createServer(async(req,res)=>{try{
  const parts=[];for await(const chunk of req)parts.push(chunk);
  const request=new Request('http://127.0.0.1:'+port+req.url,{method:req.method,headers:req.headers,body:parts.length?Buffer.concat(parts):undefined});
  const response=await worker.fetch(request,{BUCKET});res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
 }catch{res.writeHead(500);res.end()}}).listen(port,'127.0.0.1',()=>console.log('Ready on '+port));
}
