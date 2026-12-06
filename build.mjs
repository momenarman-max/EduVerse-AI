import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { transform } from 'esbuild';

const read = filename => readFileSync(filename, 'utf8');
const hash = content => createHash('sha256').update(content).digest('hex');
const assets = {};
let html = read('index.html');

async function packEntry(pattern, loader, renderTag) {
  const tags = [...html.matchAll(pattern)];
  if (!tags.length) throw Error('Missing entry assets for ' + loader);
  // Classic scripts share top-level bindings. Preserve their document order and
  // statement boundaries while reducing them to one parser-blocking request.
  const source = tags.map(match => read(match[1].replace(/^\//, ''))).join(loader === 'js' ? '\n;\n' : '\n');
  const { code } = await transform(source, {loader, target: 'es2022', minify: true, charset: 'utf8', legalComments: 'inline'});
  const url = '/assets/classroom.' + hash(code).slice(0, 16) + '.' + loader;
  assets[url] = code;
  let first = true;
  html = html.replace(pattern, () => {
    if (!first) return '';
    first = false;
    return renderTag(url);
  });
}
await packEntry(/<script src="([^"]+)"><\/script>/g, 'js', url => '<script src="' + url + '"></script>');
await packEntry(/<link rel="stylesheet" href="([^"]+)">/g, 'css', url => '<link rel="stylesheet" href="' + url + '">');
assets['/index.html'] = html;
const coverPhoto=readFileSync('activity-images/energy-scene.jpg').toString('base64');
const educationPage=read('education-v8.html')
  .replace('src="activity-images/energy-scene.jpg"', 'src="data:image/jpeg;base64,'+coverPhoto+'"')
  .replace(/<script>\r?\n/, () => '<script>\n'+read('nm-site.js')+'\n;\n');
assets['/education-offline.html'] = educationPage;
assets['/education-v8.html'] = educationPage.replace(/<script>([\s\S]+?)<\/script>/, (_, script) => {
  const path = '/assets/education.' + hash(script).slice(0, 16) + '.js';
  assets[path] = script;
  return '<script src="' + path + '"></script>';
});

// The offline page and its service worker keep a small, stable set of URLs.
assets['/energy-task.html'] = read('energy-task.html');
const offlineScripts = [...assets['/energy-task.html'].matchAll(/<script src="\/?([^"]+)"><\/script>/g)].map(m => m[1]);
for (const name of new Set([...offlineScripts, 'energy-offline-sw.js', 'paper.css'])) assets['/' + name] = read(name);
if (existsSync('locales')) {
  for (const lang of ['en', 'uk']) assets['/locales/' + lang + '.json'] = read('locales/' + lang + '.json');
}

// Worker archives have no static asset binding. Store only metadata here and
// populate R2 on first access using the matching immutable GitHub release source.
const revision = process.env.EDUVERSE_ASSET_REVISION || '25157908f4d3f612727b620c3349550919cc20fe';
if (!/^[0-9a-f]{40}$/.test(revision)) throw Error('EDUVERSE_ASSET_REVISION must be a full commit SHA.');
const binaryAssets = {};
function binary(filename, source = filename) {
  const bytes = readFileSync(filename);
  binaryAssets['/' + filename] = {hash: hash(bytes), size: bytes.byteLength, source};
}
for (const name of ['favicon.ico','madinati-tab-32.png','city-lab-icon.png','link-cover-v2.png']) binary(name);
if (existsSync('social-preview.jpg')) binary('social-preview.jpg', process.env.EDUVERSE_ASSET_REVISION ? 'social-preview.jpg' : 'project-materials/social-preview.jpg');
for (const folder of ['activity-images','experiment-report','experiment-report/en','experiment-report/uk']) {
  for (const name of readdirSync(folder).filter(n => /\.(jpg|pdf)$/.test(n))) binary(folder + '/' + name);
}

const server = ['hebron-rules.js','energy-follow-server.js','signals.js','reading-rules.js','practice-server.js','power-project-server.js','lab-rules.js','room-practice-server.js','sessions-server.js','extension-server.js','sector-inbox-server.js','city-service.js','recall-server.js','asset-server.js','server-access.js','water-hints-server.js','water-study-rules.js','water-study-server.js','integration/education-hub.js','server.mjs'];
const eduSchemas = JSON.parse(read('integration/contracts.json')).$defs;
const settings = {eduSchemas,
  teacherOwnerEmail: (process.env.TEACHER_OWNER_EMAIL || '').trim().toLowerCase(),
  assets, binaryAssets, assetRevision: revision
};
const definitions = Object.entries(settings).map(([name,value]) => 'const ' + name + '=' + JSON.stringify(value) + ';');
const {code} = await transform([...definitions, ...server.map(read)].join('\n'), {format: 'esm', target:'es2022', minify:true, charset:'utf8', legalComments:'inline'});
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist/server',{recursive:true});
cpSync('.openai','dist/.openai',{recursive:true});
writeFileSync('dist/server/index.js', code);
console.log('Worker:', Buffer.byteLength(code), 'bytes;', Object.keys(binaryAssets).length, 'binary assets served separately.');
