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
const html='<!doctype html><html lang="en"><head><meta charset="utf-8">'+
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'+
  '<meta name="theme-color" content="#090d18"><title>Mercury Lane · Night Market</title>'+
  '<style>html,body,#app{margin:0;width:100%;height:100%;overflow:hidden;background:#080c16;color:white}canvas{display:block}</style>'+
  '</head><body><div id="app"></div>'+data+'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script></body></html>';
const file=fixture?'.scratch/T00/fixture.html':'dist/index.html';
mkdirSync(fixture?'.scratch/T00':'dist',{recursive:true});
writeFileSync(file,html);
console.log(file,Buffer.byteLength(html),'bytes');
