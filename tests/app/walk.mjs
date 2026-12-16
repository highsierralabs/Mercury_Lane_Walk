import {desktop,play} from './play.mjs';
import {devices} from './touch.mjs';
import {compatibility} from './compat.mjs';
await play(process.argv[2],1280,720,desktop);
await devices(process.argv[2]);
await compatibility(process.argv[2]);
