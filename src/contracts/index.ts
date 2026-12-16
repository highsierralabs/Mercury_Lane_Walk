import type { Object3D } from 'three';
export type Vec3 = [number,number,number];
/** Metres, Z up. yaw = 0 along +Y; positive turns right. Pitch positive up. */
export interface Pose { x:number; y:number; z:number; yaw:number; pitch:number }
export const entrance = ():Pose => ({x:0,y:-1.12,z:1.65,yaw:0,pitch:0.065});
export type Mode = 'arrival'|'walk'|'inspect'|'pause'|'error';
export interface Disc { x:number; y:number; radius:number; name:string }
export interface Surface {
  name:string; rgb:Vec3; emission:number; alpha:number;
  roughness:number; metallic:number; pixel:number;
}
export interface Lamp { name:string; position:Vec3; rgb:Vec3; energy:number; size:number; direction?:Vec3 }
export interface Part {
  name:string; group:string; min:Vec3; step:Vec3; vertices:number; faces:number;
  // Index into tracks, or -1 for fixed geometry.
  track:number;
}
export interface Track {
  name:string; frames:number; duration:number;
  // Optional wrap of the translation component for looping vehicle passes.
  wrapX?:number;
}
export interface Market {
  version:1; surfaces:Surface[]; lights:Lamp[]; obstacles:Disc[];
  parts:Part[]; tracks:Track[];
}
export interface DecodedPart extends Part { xyz:Uint16Array; indices:Uint16Array; materials:Uint16Array }
export interface SceneData extends Market {
  parts:DecodedPart[]; matrices:Float32Array[];
}
export type SoundKey = 'rain'|'crowd'|'wok'|'traffic'|'club';
export type SoundFiles = Record<SoundKey, Uint8Array>;
export interface Soundscape {
  /** Must be called synchronously during a user gesture. Safe to repeat. */
  start():Promise<void>;
  update(pose:Pose):void;
  setMuted(muted:boolean):void;
  setPaused(paused:boolean):void;
  dispose():void;
}
export interface Controller {
  /** Mutable current pose; step in seconds, only while walking. */
  pose:Pose;
  step(dt:number):void;
  /** Clears input on every disable. requestLock only for a desktop entry gesture. */
  setActive(active:boolean,requestLock?:boolean):void;
  reset():void;
  dispose():void;
}
export interface InputOptions {
  surface:HTMLCanvasElement; touchHost:HTMLElement; touch:boolean; obstacles:Disc[];
  /** Only genuine unexpected lock loss calls pause. App owns Esc/E/R and modal controls. */
  onLockLost:()=>void;
}
export type ItemId = 'radio'|'board'|'tape';
export interface Item {id:ItemId; name:string; shop:string; code:string; detail:string; position:Vec3}
export interface Exhibit {
  object:Object3D; // origin-centred, Y up, front towards +Z. Fits a radius of 1.
  rotate(dx:number,dy:number):void; // drag distance in CSS pixels
  tick(dt:number):void;
  dispose():void;
}
export interface Street {
  draw(pose:Pose,seconds:number):void;
  resize(width:number,height:number):void;
  dispose():void;
}
export type CreateController = (options:InputOptions)=>Controller;
export type CreateSound = (files:SoundFiles)=>Soundscape;
export type CreateStreet = (canvas:HTMLCanvasElement,data:SceneData,touch:boolean)=>Street;
