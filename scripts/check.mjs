import {spawnSync} from 'node:child_process';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {strict as assert} from 'node:assert';
import {readPlans,findPlan} from './plans-check.mjs';
import {pageFor} from './support.mjs';
const start=Date.now(),mode=process.argv[2],id=process.argv[3];
const stages=['foundation','conversion','render','movement','sound','inspection','app','polish','release'];
const plans=readPlans(),task=mode==='task'?findPlan(plans,id):null;
if(mode==='task')assert(task,'Pass a valid task ID');
const index=task?Number(task.id.slice(1,3)):-1;
const module=stages[index];
const integrated=existsSync('src/app/main.ts');
const fixtureOnly=!integrated && !['in-progress','done'].includes(findPlan(plans,'T06').status);
function node(...args){
  const r=spawnSync(process.execPath,args,{stdio:'inherit',timeout:Math.max(1,575000-(Date.now()-start))});
  if(r.error)throw r.error;
  assert.equal(r.status,0,'Command failed: '+args.join(' '));
}
function logic(){
  const dirs=task?[module]:stages;
  const files=dirs.flatMap(k=>existsSync('tests/'+k)?
    readdirSync('tests/'+k).filter(f=>f.endsWith('.test.mjs')).map(f=>'tests/'+k+'/'+f):[]);
  if(files.length)node('--test','--test-concurrency=1',...files);
  else console.log('No separate logic tests for',module);
}
function types(){
  const args=['node_modules/typescript/bin/tsc','--pretty','false'];
  if(task){
    const files=['src/contracts/index.ts','src/contracts/packet.ts'];
    if([2,3,4,5,6].includes(index))files.push('src/'+module+'/'+(index===6?'main':'index')+'.ts');
    if(index===0)files.push('fixtures/main.ts','fixtures/scene.ts');
    args.push('--skipLibCheck','--strict','--module','esnext','--moduleResolution','bundler','--target','es2022','--noEmit','--verbatimModuleSyntax','--isolatedModules',...files);
  }
  node(...args);
}
async function smoke(file){
  const {context,page}=await pageFor('gate');
  try{
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
    await context.setOffline(true);
    await page.goto(pathToFileURL(resolve(file)).href);
    await page.locator('canvas').first().waitFor({state:'visible',timeout:30000});
    if(!fixtureOnly)await page.locator('[data-action="enter"]:enabled').waitFor({timeout:45000});
    await page.screenshot({path:'.scratch/gate/entry.jpg',quality:89});
    assert.deepEqual(errors,[]);
    console.log('Opened offline:',file);
  }finally{await context.close()}
}
if(mode==='tests')logic();
else if(mode==='release'){
  assert(existsSync('delivery/index.html'),'Release not packaged yet');
  node('scripts/build.mjs');
  assert(readFileSync('delivery/index.html').equals(readFileSync('dist/index.html')),'Package differs from clean build');
  node('tests/app/release.mjs','delivery/index.html');
  node('scripts/links.mjs');
}else{
  if(!task)node('scripts/plans-check.mjs','--unowned');
  types();logic();
  if(index===1)assert(existsSync('assets/market/lane.gz'));
  if(index===4)for(const k of ['rain','crowd','traffic','wok','club']){
    assert(['mp3','ogg'].some(ext=>existsSync('assets/sound/'+k+'.'+ext)),'Missing '+k);
  }
  if(index===0||!task||index>=6){
    if(index===0||fixtureOnly){
      assert(index<6,'Integration entry missing');
      node('scripts/build.mjs','--fixture');
      await smoke('.scratch/T00/fixture.html');
      console.log('Foundation fixture only. Production checks pending.');
    }else{
      node('scripts/build.mjs');
      await smoke('dist/index.html');
      node('tests/app/walk.mjs','dist/index.html');
    }
  }
}
console.log(mode,id??'', 'OK in',((Date.now()-start)/1000).toFixed(1),'s');
