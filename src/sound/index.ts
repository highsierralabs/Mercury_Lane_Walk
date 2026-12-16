import {entrance} from '../contracts/index';
import type {CreateSound, Pose, SoundKey} from '../contracts/index';

// Counter centres (metres) and relative cooking intensity. Leave a lull at the tea shops.
const kitchens = [
  [-3.65, 7, 0.62], [-3.65, 15, 1], [3.65, 15, 0.55], [3.65, 23, 0.82],
  [-3.65, 41, 0.65], [3.65, 50, 0.82], [-3.65, 58, 0.7]
];

// The prepared loops already crossfade. Opus and output resampling can still
// leave a small endpoint step. Ease both sides to their midpoint over 1.5 ms.
function smoothSeam(buffer:AudioBuffer) {
  const width = Math.round(buffer.sampleRate*0.0015);
  for (let ch=0; ch<buffer.numberOfChannels; ch++) {
    const pcm = buffer.getChannelData(ch);
    const end = pcm.length-1;
    const delta = pcm[end]-pcm[0];
    for (let i=0; i<width; i++) {
      const shift = delta*0.25*(1+Math.cos(Math.PI*i/width));
      pcm[i] += shift;
      pcm[end-i] -= shift;
    }
  }
}

function mixer(context:AudioContext) {
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);

  function channel(spatial:boolean) {
    const level = context.createGain();
    level.gain.value = 0;
    level.connect(master);
    const source = context.createBufferSource();
    source.loop = true;
    const pan = spatial ? context.createStereoPanner() : null;
    const wall = spatial ? context.createBiquadFilter() : null;
    if (wall && pan) {
      wall.type = 'lowpass';
      wall.Q.value = -3;
      source.connect(wall).connect(pan).connect(level);
    } else {
      source.connect(level);
    }
    function place(gain:number, side=0, cutoff=10000) {
      const now = context.currentTime;
      level.gain.setTargetAtTime(gain, now, 0.075);
      pan?.pan.setTargetAtTime(side, now, 0.045);
      wall?.frequency.setTargetAtTime(cutoff, now, 0.085);
    }
    return {source, place};
  }

  const tracks = {
    rain:channel(false), crowd:channel(false), wok:channel(true),
    traffic:channel(true), club:channel(true)
  };
  function update({x,y,yaw}:Pose) {
    const rightX = Math.cos(yaw), rightY = -Math.sin(yaw);
    const side = (dx:number,dy:number) => (dx*rightX+dy*rightY)/Math.hypot(dx,dy,1);
    const street = 1/(1+(Math.max(0,y+1)/5.8)**2);
    const doors = 1/(1+(x*x+(64.4-y)**2)/57);
    tracks.traffic.place(0.77*street, 0.52*side(-x,-4-y), 550+1800*street);
    tracks.club.place(0.94*doors, 0.81*side(-x,64.4-y), 185+1020*doors);

    // One pan recording shared across the active kitchens. Weight pan by
    // sound energy so crossing between stalls never switches voices abruptly.
    let energy = 0, lateral = 0;
    for (const [cx,cy,strength] of kitchens) {
      const dx = cx-x, dy = cy-y;
      const power = (strength/(1+(dx*dx+dy*dy)/5.8))**2;
      energy += power;
      lateral += power*side(dx,dy);
    }
    const heat = Math.sqrt(energy);
    tracks.wok.place(0.68*heat, 0.86*lateral/energy, 1850+8300*heat);
    tracks.rain.place(0.24-0.04*heat);
    tracks.crowd.place(0.245-0.12*street-0.09*doors);
  }
  return {master, tracks, update};
}

export const createSound:CreateSound = files => {
  let context:AudioContext | undefined;
  let mix:ReturnType<typeof mixer> | undefined;
  let loading:Promise<void> | undefined;
  let muted = false, paused = false, disposed = false;
  let suspendTimer:number | undefined;
  const listener = entrance();

  function fade() {
    if (!mix) return;
    const now = mix.master.context.currentTime;
    const gain = mix.master.gain;
    if(typeof gain.cancelAndHoldAtTime==='function')gain.cancelAndHoldAtTime(now);
    else {
      const current=gain.value;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(current,now);
    }
    const silent = muted || paused;
    gain.linearRampToValueAtTime(silent ? 0 : 0.9, now+(silent ? 0.025 : 0.12));
  }

  async function load(context:AudioContext) {
    const graph = mixer(context);
    const keys = Object.keys(graph.tracks) as SoundKey[];
    await Promise.all(keys.map(async key => {
      // The inline loader can return a view with padding outside its bounds.
      const decoded = await context.decodeAudioData(files[key].slice().buffer);
      smoothSeam(decoded);
      graph.tracks[key].source.buffer = decoded;
    }));
    if (disposed) return;
    mix = graph;
    mix.update(listener);
    const when = context.currentTime;
    for (const key of keys) mix.tracks[key].source.start(when);
    fade();
  }

  return {
    async start() {
      if (disposed) return;
      // Unlock inside the caller's gesture, before waiting for any decoding.
      context ??= new AudioContext();
      const wake = paused ? context.suspend() : context.resume();
      loading ??= load(context);
      await Promise.all([wake, loading]);
    },
    update(pose) {
      if (pose.x === listener.x && pose.y === listener.y && pose.yaw === listener.yaw) return;
      Object.assign(listener,pose);
      mix?.update(listener);
    },
    setMuted(value) {
      if (value === muted) return;
      muted = value;
      fade();
    },
    setPaused(value) {
      if (paused === value) return;
      paused = value;
      fade();
      window.clearTimeout(suspendTimer);
      if (!context) return;
      if (paused) {
        // Let the ramp finish before freezing all five playheads together.
        suspendTimer = window.setTimeout(() => {
          if (paused && !disposed) void context?.suspend();
        }, 120);
      } else {
        void context.resume();
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      window.clearTimeout(suspendTimer);
      void context?.close();
      context = undefined;
      mix = undefined;
    }
  };
};
