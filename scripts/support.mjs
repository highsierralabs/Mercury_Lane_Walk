import {build} from 'esbuild';
import {chromium} from 'playwright';
import {existsSync,mkdirSync,mkdtempSync} from 'node:fs';
import {resolve} from 'node:path';

export function soundFile(key) {
  const base='assets/sound/'+key;
  return base+(existsSync(base+'.mp3')?'.mp3':'.ogg');
}

export async function bundle(entry,extra={}) {
  return (await build({entryPoints:[entry],bundle:true,write:false,format:'iife',globalName:'Lane',
    target:'es2022',loader:{'.css':'text'},...extra})).outputFiles[0].text;
}
export async function pageFor(task,options={}) {
  const dir=resolve('.scratch',task);
  mkdirSync(dir,{recursive:true});
  const profile=mkdtempSync(resolve(dir,'browser-'));
  const context=await chromium.launchPersistentContext(profile,{
    headless:true,executablePath:chromium.executablePath(),
    args:['--ignore-gpu-blocklist','--use-angle=d3d11'],viewport:{width:1280,height:720},...options});
  return {context,page:context.pages()[0]};
}
