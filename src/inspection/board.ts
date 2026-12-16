import { ExtrudeGeometry, Path, Shape } from 'three';
import { alloy, bone, brass, dark, iron, steel, tau, Workbench } from './workbench';
import type { Ink } from './workbench';

// Both layers share the same outline, mounting drills and keyed edge connector.
const outline = [
  [-91,-67],[-85,-73],[17,-73],[17,-60],[23,-60],[23,-73],[85,-73],
  [91,-67],[91,67],[85,73],[-85,73],[-91,67]
];
const holes = [[-81,63],[81,63],[-81,-63],[81,-63]];
const contacts = [-47,-41,-35,-29,-23,-17,-11,-5,1,7,13,27,33,39,45,51,57,63];
const bank = [36,3,-30];
const silk = '#d6f2cf';

function circuitry(i: Ink, reverse: boolean) {
  const p = i.pen;
  const side = reverse ? -1 : 1;
  // Route in board coordinates. Mirror traces on the underside, but keep the silk readable.
  p.save();
  p.translate(91,73);
  p.scale(side,-1);
  p.beginPath();
  for (const [x,y] of outline) p.lineTo(x,y);
  p.closePath();
  for (const [x,y] of holes) {
    p.moveTo(x+3.5,y);
    p.arc(x,y,3.5,0,tau);
  }
  p.clip('evenodd');
  const mask = p.createLinearGradient(-85,73,80,-65);
  mask.addColorStop(0, '#148262');
  mask.addColorStop(1, '#075840');
  i.rect(mask,-91,-73,182,146);
  p.translate(-91,-73);
  i.grain(182,146,2400);
  p.translate(91,73);
  p.lineJoin = 'round';

  function path(color: string, width: number, ...xy: number[]) {
    p.beginPath();
    for (let j=0; j<xy.length; j+=2) p.lineTo(xy[j],xy[j+1]);
    p.lineWidth = width;
    p.strokeStyle = color;
    p.stroke();
  }
  function via(x: number, y: number) {
    i.dot('#d2a963', x,y,1.2);
    i.dot('#203d31', x,y,.63);
  }
  function route(...xy: number[]) {
    path('#063f39', 1.6, ...xy);
    path(reverse ? '#4fa275' : '#42b580', .85, ...xy);
    via(xy[xy.length-2],xy[xy.length-1]);
  }

  path('#96c879', .55, -86,-54, -86,54, -72,67, 70,67, 86,52, 86,-51, 72,-65);
  for (let j=0; j<7; j++) {
    const x = -41+j*6;
    route(x,52, x,44, x+5,39, x+5,26);
    route(-50,21-j*5, -54,21-j*5, -63,12-j*5, -70,12-j*5);
    if (reverse) {
      route(-42,24-j*7, -36,24-j*7, -29,17-j*7, -8,17-j*7);
      route(7,23-j*7, 13,23-j*7, 21,31-j*7, 41,31-j*7);
    }
  }
  for (const y of bank) {
    for (let j=0; j<5; j++) {
      const ay = y+9-j*4;
      route(43,ay, 30,ay, 22,ay-Math.sign(y)*8, 10,ay-Math.sign(y)*8);
      route(60,ay, 68,ay, 73,ay-5, 79,ay-5);
    }
    p.strokeStyle = silk;
    p.lineWidth = .5;
    p.strokeRect(29,y-13.5,42,27);
  }
  contacts.forEach((x,n) => {
    const dx = (n%5-2)*2.7;
    const y = -49+(n%3)*1.8;
    route(x,-62, x,y, x+dx,y+Math.abs(dx), x+dx,-33+(n%2)*4);
  });
  for (const y of [-40,40]) {
    p.beginPath();
    p.arc(-70,y,12.5,0,tau);
    p.strokeStyle = silk;
    p.lineWidth = .7;
    p.stroke();
    route(-67,y, -60,y, -54,y+6, -54,Math.sign(y)*56);
    route(-73,y, -82,y, -82,Math.sign(y)*24, -76,Math.sign(y)*18);
  }
  for (let j=0; j<4; j++) {
    route(5+j*4,37, 5+j*4,43, 15+j*4,53, 58+j*4,53);
    route(-55,-52+j*3, -45,-52+j*3, -38,-45+j*3, -24,-45+j*3);
  }
  if (reverse) {
    for (let col=0; col<5; col++) for (let row=0; row<5; row++) via(-31+col*7,16-row*7);
  } else {
    // Screen-print outlines and small contact shadows below the raised packages.
    p.lineWidth = .55;
    p.strokeStyle = silk;
    p.strokeRect(-48.5,-30.5,65,65);
    p.strokeRect(-81,-17,22,34);
    p.shadowColor = '#001b19';
    p.shadowBlur = 20;
    p.shadowOffsetX = 8;
    p.shadowOffsetY = 13;
    i.rect('#033229',-45,-27,58,58);
    for (const y of bank) i.rect('#053b30',32,y-9,36,18);
    for (const y of [-40,40]) i.dot('#063126',-70,y,10.5);
  }
  p.restore();

  const label = (s: string, x: number, y: number, size: number, w: number) =>
    i.text(silk,s,x+91,73-y,size,w);
  label('PATCH BAY', -39,61,8.5,52);
  label('B 07', 1,61,6.8,16);
  label('REV  03   /   ML–8', 46,61,5.1,45);
  label('01', -side*54,-66,4.2,7);
  label('18', side*70,-66,4.2,7);
  if (!reverse) {
    label('SW1', -70,22,4.3,12);
    label('J2', -49,49,4.7,9);
    label('U1', -53,32,4,7);
    for (const [n,y] of bank.entries()) label('U'+(n+2), 79,y+10,4,8);
    label('C1 +', -68,55,4,14);
    label('C2 +', -70,-22,4,14);
  } else {
    i.rect('#d6f2cf', 21,114,41,8);
    i.text('#075840','SOLDER SIDE',41.5,118.5,5.7,37);
    label('J2     1  •  •  •  •  •  •  7', 21,43,4.2,42);
  }
}

function substrate(m: Workbench) {
  const profile = new Shape();
  outline.forEach(([x,y], n) => n ? profile.lineTo(x,y) : profile.moveTo(x,y));
  profile.closePath();
  for (const [x,y] of holes) {
    const drill = new Path();
    drill.absarc(x,y,3.5,0,tau,true);
    profile.holes.push(drill);
  }
  m.shape(new ExtrudeGeometry(profile, { depth:4, bevelEnabled:false, curveSegments:8 }),
    0x8ba35c, 0,0,-2, 'matte');
}

function face(m: Workbench, reverse: boolean) {
  const side = reverse ? -1 : 1;
  m.print(0,0,2.08,182,146, i=>circuitry(i,reverse), { density: 5 });
  for (const x of contacts) {
    m.box(brass, side*x,-64,2.16, 4.45,15.4,.4, .2, 'metal');
    m.box(0xf4c169, side*x,-63,2.41, 3.5,12.7,.16, 0, 'metal');
  }
  for (const [x,y] of holes) {
    m.ring(brass,x,y,2.12,4.75,1.24);
    m.ring(alloy,x,y,2.25,3.62,.33);
  }
}

function processor(m: Workbench) {
  const x = -16, y = 2;
  for (let j=0; j<15; j++) {
    const offset = (j-7)*3.45;
    for (const s of [-1,1]) {
      m.box(alloy, x+offset,y+s*29,3.35, 1.7,5.7,2.4, .45,'metal');
      m.box(alloy, x+s*29,y+offset,3.35, 5.7,1.7,2.4, .45,'metal');
    }
  }
  m.box(dark, x,y,6, 56,56,7, 1.9, 'matte');
  m.disc(bone, x-24,y+24,9.53, 1.35,.25);
  m.box(steel, x,y,10, 42,41,3.8, 1.6, 'metal');
  m.box(alloy, x,y,11.9, 39,38,1.3, .65, 'metal');
  m.print(x,y,12.64, 38,37, i=>{
    i.rect('#b7bfc2',0,0,38,37);
    const c = '#253545';
    for (let j=0; j<3; j++) {
      i.pen.save();
      i.pen.transform(1,0,-.38,1,11+j*6,5);
      i.rect(c,0,0,4,8);
      i.pen.restore();
    }
    i.text(c,'PB–08',19,21,10,32,'italic 900');
    i.text(c,'VECTOR LOGIC',19,29,4,31);
    i.grain(38,37,140);
  });
}

function packages(m: Workbench) {
  for (const [n,y] of bank.entries()) {
    for (let j=0; j<8; j++) for (const s of [-1,1]) {
      m.box(alloy, 36+j*4,y+s*10.1,3.3, 1.8,5.2,2.3, .4,'metal');
    }
    m.box(0x212336, 50,y,6, 37,18,7, 1.4, 'matte');
    m.disc(bone, 35,y+5.5,9.55, .75,.26);
    m.print(50,y,9.62, 28,13, i=>{
      i.text('#fff1d4', 'ML  64–0'+(n+1),14,5,5.7,26);
      i.rect('#c4ba99', 5,9,18,.9);
    }, { lettering:true });
  }
  for (const y of [-40,40]) {
    m.disc(dark, -70,y,3.1, 11.2,2, 'matte', 16);
    m.disc(alloy, -70,y,14, 10.2,21, 'metal', 16);
    m.disc(0x235b95, -70,y,23, 10.55,4, 'enamel', 16);
    m.ring(alloy, -70,y,25, 9,.9,'metal',16);
    m.disc(0x276dba, -70,y,25, 8.3,.6, 'enamel', 16);
    for (let n=0; n<3; n++) {
      const a = n*tau/3;
      m.box(iron, -70+Math.cos(a)*3,y+Math.sin(a)*3,25.37, 6.6,.8,.2,0,'metal',[0,0,a]);
    }
  }

  m.box(0xd54539, -70,0,6, 19,30,8, 1.5);
  for (let j=0; j<4; j++) {
    m.box(dark, -70,10.5-j*7,10, 12,4.4,1, .5);
    m.box(bone, -70+(j===2 ? 3 : -3),10.5-j*7,11.6, 5,4.7,3, .7);
  }
  m.box(iron, -20,49,5, 47,7.8,6, 1);
  for (let j=0; j<7; j++) {
    m.box(brass, -38+j*6,49,12.5, 2.7,2.7,12, .5,'metal');
  }
  for (let j=0; j<9; j++) {
    const x = -43+j*6.3;
    m.box(alloy, x,-42,3.55, 3.7,8.5,2.6, .5,'metal');
    m.box(j%3 ? iron : 0xe7a04a, x,-42,3.98, 3.85,5.6,2.8, .35);
  }
}

function solder(m: Workbench) {
  function pad(x: number, y: number, size: number) {
    m.disc(brass, -x,y,2.4,size,.52,'metal',10);
    m.disc(alloy, -x,y,2.88,size*.73,1,'metal',8);
  }
  for (let j=0; j<7; j++) pad(-38+j*6,49,2.4);
  for (const s of [-1,1]) {
    for (let j=0; j<4; j++) pad(-70+s*8,10.5-j*7,1.9);
    for (const y of [-40,40]) pad(-70+s*4,y,2.5);
    for (const y of bank) for (let j=0; j<8; j++) pad(36+j*4,y+s*10,1.35);
    for (let j=0; j<15; j++) {
      const offset = (j-7)*3.45;
      pad(-16+offset,2+s*29,1.12);
      pad(-16+s*29,2+offset,1.12);
    }
  }
  m.print(16,2,3, 48,29, i=>{
    i.rect('#e6ddbf',0,0,48,29);
    i.rect('#d94747',1,1,46,11);
    i.text('#fff4d0','TESTED',24,7,9,40,'italic 900');
    i.bars(4,14,40,7);
    i.text('#1f2639','P B    /    0 8 2 7',24,25,4.1,41);
    i.grain(48,29,180);
  }, { rotation: [0,0,.09] });
}

export function board(m: Workbench) {
  substrate(m);
  face(m,false);
  processor(m);
  packages(m);
  m.turnOver();
  face(m,true);
  solder(m);
}
