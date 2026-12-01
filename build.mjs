import {readFileSync, readdirSync, mkdirSync, writeFileSync, cpSync, rmSync} from 'node:fs';
const read = name => readFileSync(name, 'utf8');
const html = read('index.html');
const files = ['index.html','style.css','storybook.css','paper.css','energy-task.html','energy-task.js','energy-follow.js','energy-offline-sw.js', ...Array.from(html.matchAll(/<script src="([^"]+)"/g), m=>m[1])];
const assets = Object.fromEntries(files.map(f=>['/'+f,read(f)]));
const binaryAssets = Object.fromEntries(['link-cover-v2.png','favicon.ico','city-lab-icon.png','madinati-tab-32.png'].map(name=>
  ['/'+name,readFileSync(name).toString('base64')]));
for(const folder of ['activity-images','experiment-report','experiment-report/en','experiment-report/uk']){
  for(const name of readdirSync(folder).filter(name=>/\.(jpg|pdf)$/.test(name))){
    const path=folder+'/'+name;
    binaryAssets['/'+path]=readFileSync(path).toString('base64');
  }
}
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist/server',{recursive:true});
cpSync('.openai','dist/.openai',{recursive:true});
writeFileSync('dist/server/index.js','const teacherOwnerEmail = '+JSON.stringify((process.env.TEACHER_OWNER_EMAIL||'').trim().toLowerCase())+';\nconst assets = '+JSON.stringify(assets)+';\nconst binaryAssets = '+JSON.stringify(binaryAssets)+';\n'+['hebron-rules.js','energy-follow-server.js','signals.js','practice-server.js','power-project-server.js','lab-rules.js','room-practice-server.js','sessions-server.js','extension-server.js','sector-inbox-server.js','city-service.js','recall-server.js','server.mjs'].map(read).join('\n'));
