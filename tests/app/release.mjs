import {play,desktop} from './play.mjs';
import {devices} from './touch.mjs';
import {compatibility} from './compat.mjs';
const file=process.argv[2];
await play(file,1280,720,desktop);
await devices(file);
await compatibility(file);
