// Run from the walk root with Node 24 and FFmpeg 9 (libopus).
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {copyFileSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';

const source = resolve(process.argv[2] ?? '../Cyberpunk_alleyway_market', 'sound/recordings');
const staging = '.scratch/T04/loops';
const rate = 48000;
const recipes = [
  {
    role:'rain', input:'rain.flac', sha256:'484ed77b2c4c6570a33e1a62ad81330670b907fd9de1ec20f2039a38c5550257',
    start:13.6, period:39.4, fade:2.4, channels:2, kbps:104,
    filter:'highpass=f=210,lowpass=f=11300'
  },
  {
    role:'crowd', input:'crowd.flac', sha256:'c28b88c0e0c48346e76f61abff74293beee9222ccd820280250892085d4211e0',
    start:18.2, period:43.8, fade:2, channels:2, kbps:88,
    filter:'highpass=f=155,lowpass=f=4900'
  },
  {
    role:'wok', input:'wok.mp3', sha256:'9e42c4bade240a8372644f723469ffc0bc911b6105d7e55db46e1c1aab4cacda',
    start:1.18, period:23.6, fade:1.3, channels:1, kbps:64,
    filter:'highpass=f=195,lowpass=f=10500,acompressor=threshold=0.095:ratio=3:attack=5:release=140'
  },
  {
    role:'traffic', input:'traffic.flac', sha256:'caf1d3b9183207894484ec274feefc617fb5caf37f1765154652b4ee7799bca6',
    start:29.2, period:31.1, fade:2.3, channels:1, kbps:48,
    filter:'highpass=f=50,lowpass=f=2150'
  },
  {
    role:'club', input:'slampe.ogg', sha256:'9953b5f9a16c7a6b54d6ed2bea662006997b43a6946b269b7023c7c9d6929853',
    // Sixteen bars at 114 bpm. Cross over just before the kick.
    start:90.39, period:16*4*60/114, fade:0.19, channels:1, kbps:56,
    filter:'highpass=f=41,lowpass=f=1700,aecho=0.79:0.85:47|83:0.11|0.07'
  }
];

function ffmpeg(...args) {
  const {error, status, stdout, stderr} = spawnSync('ffmpeg', ['-nostdin','-hide_banner','-loglevel','error',...args],
    {timeout:30000, maxBuffer:40_000_000});
  if (error) throw error;
  assert.equal(status, 0, stderr.toString());
  return stdout;
}
function decode(file, channels, filters = []) {
  const bytes = ffmpeg('-i', file, '-map','0:a:0', ...filters, '-ac',String(channels),'-ar',String(rate),'-f','f32le','-');
  return new Float32Array(bytes.buffer, bytes.byteOffset, bytes.length/4);
}
const rms = pcm => Math.sqrt(pcm.reduce((sum, v) => sum+v*v, 0) / pcm.length);
const db = x => (20*Math.log10(x)).toFixed(1);
const frames = seconds => Math.round(rate*seconds);

function prepare({role, input, sha256, start, period, fade, channels, kbps, filter}) {
  const path = resolve(source, input);
  assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'), sha256, 'Source changed: '+input);
  const length = frames(period)*channels;
  const overlap = frames(fade);
  const pcm = decode(path, channels, ['-ss', String(start), '-t', String(period+fade+0.05), '-af',filter]);
  assert(pcm.length >= length + channels*overlap, 'Short recording: '+input);

  // Continue from the end across the splice, easing into the head at equal power.
  for (let frame=0; frame<overlap; frame++) {
    const angle = Math.PI/2 * frame/overlap;
    for (let ch=0; ch<channels; ch++) {
      const i = frame*channels+ch;
      pcm[i] = pcm[length+i]*Math.cos(angle) + pcm[i]*Math.sin(angle);
    }
  }
  const loop = pcm.subarray(0,length);
  const normalize = 0.112/rms(loop);
  for (let i=0; i<length; i++) {
    const x = loop[i]*normalize;
    // Leave the body alone, easing sharp raindrops and pan strikes under the codec ceiling.
    loop[i] = Math.abs(x)<0.45 ? x : Math.sign(x)*(0.45+0.32*Math.tanh((Math.abs(x)-0.45)/0.32));
  }
  const file = staging+'/'+role+'.ogg';
  const raw = staging+'/'+role+'.f32';
  writeFileSync(raw, loop);
  ffmpeg('-y','-f','f32le','-ar',String(rate),'-ac',String(channels),'-i',raw,
    '-map','0:a:0','-map_metadata','-1','-c:a','libopus','-b:a',kbps+'k','-fflags','+bitexact','-flags:a','+bitexact', file);

  const decoded = decode(file, channels);
  const level = rms(decoded);
  const peak = decoded.reduce((max,x) => Math.max(max,Math.abs(x)),0);
  assert(decoded.length === length && level>0.08 && level<0.14 && peak<1, 'Check encoded level or duration: '+role);
  const edge = frames(0.1)*channels;
  const tail = rms(decoded.subarray(length-edge));
  const head = rms(decoded.subarray(0,edge));
  assert(head>0.01 && tail>0.01 && Math.abs(db(head/tail))<10, 'Check transition: '+role);
  console.log(role, (decoded.length/rate/channels).toFixed(3)+'s', db(level)+' dBFS RMS',db(peak)+' peak',
    db(tail)+' to '+db(head)+' dBFS RMS across seam', readFileSync(file).length+' bytes');
  return file;
}

mkdirSync(staging, {recursive:true});
const files = recipes.map(prepare);
mkdirSync('assets/sound', {recursive:true});
for (const [i,file] of files.entries()) copyFileSync(file, 'assets/sound/'+recipes[i].role+'.ogg');
