import { alloy, bone, dark, iron, rubber, steel, tau, Workbench } from './workbench';
import type { Ink } from './workbench';

const slate = 0x30394c, paper = '#f4e5be', rose = '#d54461', indigo = '#212139';

function artwork(i: Ink) {
  i.rect(paper, 0,0, 58,61);
  i.rect(rose, 1.5,1.5, 55,12);
  i.text('#fff2d6', 'UMBRA', 29,8.4, 13.7,51, 'italic 900');

  // The slatted sun and skyline also appear on the stall's CRT and club facade.
  const sky = i.pen.createLinearGradient(0,15,0,45);
  sky.addColorStop(0, '#181737');
  sky.addColorStop(1, '#743679');
  i.rect(sky, 1.5,15,55,31);
  for (let j=0; j<22; j++) {
    i.dot(j%3 ? '#f3ceb5' : '#a385ec', 3+(j*13)%52,16+(j*7.7)%14,j%5 ? .18 : .43);
  }
  const sun = i.pen.createLinearGradient(0,17,0,40);
  sun.addColorStop(0,'#ffc25c');
  sun.addColorStop(.52,'#ff5b6d');
  sun.addColorStop(1,'#e32787');
  i.pen.save();
  i.pen.beginPath();
  i.pen.arc(29,29,11.8,0,tau);
  i.pen.clip();
  i.rect(sun, 17,17,24,24);
  for (let j=0; j<5; j++) i.rect(sky, 16,25.5+j*2.5,26,.46+j*.22);
  i.pen.restore();
  for (let n=0; n<17; n++) {
    const x = 1.5+n*3.24;
    const h = 4 + (n*11)%7 + Math.abs(n-8)*.5;
    i.rect(n%3 ? indigo : '#302854',x,46-h,3.24,h);
    for (let j=1; j<(h-1)/2; j++) {
      if ((n+j*5)%3) i.rect((n+j)%5 ? '#eb7189' : '#f6bd66', x+.7,45-j*2,1.15,.55);
    }
  }
  i.rect(indigo, 1.5,44,55,2);
  i.rect(rose, 1.5,47.4,55,.9);
  i.text(indigo, 'LAST REWIND', 19,53,6.1,34);
  i.text(rose, 'V 09', 48,53,6.1,13.5);
  i.text(indigo, 'S T E R E O      /      1 2 0   M I N', 29,58,3.3,54);
  i.grain(58,61,600);
}

function reel(m: Workbench, x: number) {
  const y = -3;
  m.box(slate, x,y,10.45, 50,60,4.3, 2);
  m.box(dark, x,y,12, 46.8,56.8,3, 1.5, 'matte');
  m.disc(0x100e1a, x,y,13.67, 22.5,.68, 'matte', 32);
  m.ring(steel, x,y,14, 21.8,.58, 'metal', 36);
  // Unequal winding radii, reel flanges, hub sockets and the four drive holes.
  const radius = x < 0 ? 20.2 : 16.6;
  m.disc(0x503139, x,y,14.15, radius,.56, 'enamel', 40);
  for (let r=15.5; r<radius; r+=1.17) m.ring(0x241a29, x,y,14.42, r,.25, 'shell',36);
  m.disc(alloy, x,y,14.5, 15.6,1.15,'metal',24);
  m.disc(bone, x,y,15, 14.1,1.25,'shell',20);
  m.ring(0xffefc8, x,y,15.65, 13,.52,'shell');
  m.disc(0x897d6b, x,y,15.65, 7.8,.32,'matte',12);
  m.disc(dark, x,y,15.9, 6.6,.36,'matte',12);
  m.ring(bone, x,y,16.1, 7.7,.56,'shell',12);
  for (let j=0; j<4; j++) {
    const a = j*tau/4 + (x<0 ? .1 : .6);
    m.box(iron, x+10.4*Math.cos(a), y+10.4*Math.sin(a),15.7,
      3.6,4.4,.45,.2,'matte',[0,0,a]);
  }
  for (let j=0; j<6; j++) {
    const a = j*tau/6;
    m.box(bone, x+6.25*Math.cos(a), y+6.25*Math.sin(a),16.35,
      2.2,2.6,1,.3,'shell',[0,0,a]);
  }
  // Raised moulding keeps the translucent window visibly separated from the reels.
  for (const s of [-1,1]) {
    m.box(iron, x+s*23.5,y,13.6, 2.9,59.7,7.2, .95);
    m.box(iron, x,y+s*28.5,13.6, 47.5,2.9,7.2, .95);
  }
  m.print(x,y,17.17, 44.2,54.3, i=>{
    const lens = i.pen.createLinearGradient(0,0,28,54);
    lens.addColorStop(0,'#c2f4ff36');
    lens.addColorStop(.27,'#91ccff18');
    lens.addColorStop(1,'#544e7a06');
    i.rect(lens,0,0,44.2,54.3);
    i.pen.transform(1,0,-.55,1,0,0);
    i.rect('#e2f7ff26',19,0,7,55);
    i.rect('#dff8ff22',28,0,1.7,55);
  }, { glass:true });
}

function drive(m: Workbench, x: number) {
  const y = -3;
  m.disc(iron, x,y,10.7, 23.4,1.8,'matte',28);
  m.ring(slate, x,y,11.7, 22,.88);
  m.disc(dark, x,y,11.9, 18,1.6,'matte',24);
  m.disc(bone, x,y,12.9, 14,.9,'shell',18);
  m.ring(alloy, x,y,13.4, 13.4,.61);
  m.disc(dark, x,y,13.5, 10,.6,'matte',12);
  for (let j=0; j<6; j++) {
    const a = j*tau/6;
    m.box(bone,x+9*Math.cos(a),y+9*Math.sin(a),14, 4.5,4.3,1.5,.5,'shell',[0,0,a]);
  }
}

export function tape(m: Workbench) {
  m.box(dark, 0,-7,0, 188,96,18, 3, 'matte');
  for (const s of [-1,1]) {
    m.box(0x222a3b, 0,-7,s*5.75, 188,95,9.5, 2.1);
    m.box(slate, s*92.5,45,0, 3.5,18,21, 1.6);
    m.disc(dark, s*94.2,46,0, 5.3,1.2,'matte',16,'x');
    m.disc(steel, s*94.8,46,0, 3.1,1.1,'metal',12,'x');
    for (let j=0; j<6; j++) m.box(rubber,s*93.7,-45+j*4,0, 1.2,2.6,16,.5);
  }
  m.box(dark, 0,46,0, 185,18,21, 2);
  m.box(steel, 0,47,4, 184,16,17, 1.5);
  m.box(iron, 0,39,11, 184,1.6,3, .6);
  m.box(alloy, 0,53,12.3, 181,.85,1,.4,'metal');
  m.print(0,46.5,12.62, 178,10, i=>{
    i.text('#ecebe3', 'T–120', 12,5.8,6.8,20,'italic 900');
    i.text('#eaf0e9', 'VHS', 166,5.8,9.5,21,'italic 900');
    i.text('#192237', 'I N S E R T', 89,7.5,3.8,31);
    for (let j=0; j<4; j++) i.rect('#192237', 89-j,1+j*.7,1+j*2,.8);
    for (const x of [31,114]) i.rect('#27364b',x,5,33,.8);
  }, { lettering:true });
  for (const s of [-1,1]) {
    for (let n=0; n<14; n++) m.box(slate, s*86,-28+n*4,10.75, 6,1.4,1.1,.48);
    for (const y of [-47,32]) m.screw(s*86,y,10.56,2.3);
    reel(m,s*56);
  }
  m.box(dark, 0,-3,10.95, 61,65,2.4,1.1);
  m.box(bone, 0,-3,12.1, 58.7,61.8,.7,.35,'matte');
  m.print(0,-3,12.54, 58,61, artwork, { density:9 });
  for (let j=0; j<3; j++) {
    m.box(slate, 0,-41-j*3.7,10.54, 151,1.5,1.2,.53);
  }
  m.box(slate, 0,-54.8,0, 168,1.1,18, .5);
  m.print(0,-55.49,0, 163,15, i=>{
    i.rect(paper, 0,0,163,15);
    i.rect(rose, 1,1,46,13);
    i.text('#fff0d0','UMBRA',24,8.3,11,41,'italic 900');
    i.text(indigo,'LAST REWIND    /    V 09',83,8.3,7.3,63);
    i.bars(121,2,39,11);
  }, { rotation:[Math.PI/2,0,0], density:5 });

  m.turnOver();
  m.box(slate, 0,42,10, 178,8,4, 1);
  for (const s of [-1,1]) {
    drive(m,s*56);
    for (const y of [-46,31]) m.screw(s*85,y,10.55,2.75);
    for (let j=0; j<6; j++) m.box(iron, s*85,-16+j*5,10.7, 8,2,1, .45);
    m.box(dark, s*52,32,11, 41,6,2, 1);
    m.disc(dark, s*43,-41,11, 5.3,1.65,'matte');
    m.ring(slate,s*43,-41,11.75,5.5,1.1);
    m.disc(dark, s*65,-41,11, 3.7,1.35,'matte');
    m.box(iron, s*22,-47,10.58, 9,12,1.64, .8);
  }
  m.screw(0,-36,10.55,3.1);
  m.box(iron, 0,-2,10.65, 55,57,1.5,.75);
  m.print(0,14,11.53, 50,21, i=>{
    i.text('#b4b9c0', 'VHS',25,6.5,12,30,'italic 900');
    i.text('#98a4ae','VIDEO  CASSETTE',25,16.5,4.6,45);
  }, { lettering:true });
  m.print(0,-12,11.6, 48,23, i=>{
    i.rect(paper,0,0,48,23);
    i.rect(rose,1,1,46,9);
    i.text('#ffefd6', 'PLEASE REWIND',24,6,5.4,43);
    i.bars(3,12,25,8);
    i.text(indigo, 'V 09',38,16.4,6.3,14);
    i.grain(48,23,140);
  }, { rotation:[0,0,-.073] });
}
