import {desktop,play} from './play.mjs';
import {devices} from './touch.mjs';
await play(process.argv[2],1280,720,desktop);
await devices(process.argv[2]);
