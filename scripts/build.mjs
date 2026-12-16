import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {bundle} from './support.mjs';

const fixture=process.argv.includes('--fixture');
const src=fixture?'fixtures/main.ts':'src/app/main.ts';
const js=await bundle(src,{minify:true,legalComments:'none',globalName:undefined});
function embed(id,file){
  const bytes=readFileSync(file);
  if(!bytes.length)throw Error('Empty asset '+id);
  return '<script id="lane-'+id+'" type="application/octet-stream">'+bytes.toString('base64')+'</script>';
}
const data=fixture?'':embed('market','assets/market/lane.gz')+
  ['rain','crowd','wok','traffic','club'].map(k=>{
    const base='assets/sound/'+k;
    return embed(k,base+(existsSync(base+'.mp3')?'.mp3':'.ogg'));
  }).join('');
const logo='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 54" fill="none" stroke-linejoin="round" stroke-width="2.6"><g stroke="#80fff2"><path d="M43 29 31 16 3 4l9 21 18 8 13-4-12 16-13-5-5-14M45 29l12-13L85 4l-9 21-18 8-13-4 12 16 13-5 5-14"/><path d="M31 16l-1 17L3 4m54 12 1 17L85 4"/></g><path d="M44 43V25l-7-10m7 10 7-10" stroke="#ff797d" stroke-width="3.5"/></svg>';
const splash=fixture?'':'<div role="status" id="loading" style="position:fixed;inset:0;display:grid;justify-items:center;align-content:center;gap:18px;text-transform:uppercase;font:600 12px monospace;letter-spacing:3px;color:#affff4"><div style="width:96px;filter:drop-shadow(0 0 14px #65e1dd65)">'+logo+'</div>Loading Mercury Lane<div style="height:2px;width:206px;background:#1a3949;overflow:hidden"><div style="height:100%;width:42%;background:#83fff2;animation:load 1.2s ease-in-out infinite alternate"></div></div></div>';
const read=path=>readFileSync(path,'utf8').replaceAll('\r\n','\n').trim();
const notices=fixture?'':['Mercury Lane — original set and motion',read('assets/market/NOTICE.txt'),
  'Three.js',read('node_modules/three/LICENSE'),read('audio/README.md').split('## Rebuild')[0]].join('\n\n');
const html='<!doctype html><html lang="en"><head><meta charset="utf-8">'+
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'+
  '<link rel="icon" href="data:image/svg+xml,'+encodeURIComponent(logo)+'"><meta name="theme-color" content="#090d18"><title>Mercury Lane · Night Market</title>'+
  '<style>html,body,#app{margin:0;width:100%;height:100%;overflow:hidden;background:#080c16;color:white}canvas{display:block}@keyframes load{from{transform:translateX(-20%)}to{transform:translateX(160%)}}</style>'+
  '</head><body><div id="app">'+splash+'</div>'+data+'<!--'+notices.replaceAll('--','- -')+'-->'+'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script></body></html>';
const file=fixture?'.scratch/T00/fixture.html':'dist/index.html';
mkdirSync(fixture?'.scratch/T00':'dist',{recursive:true});
writeFileSync(file,html);
console.log(file,Buffer.byteLength(html),'bytes');
