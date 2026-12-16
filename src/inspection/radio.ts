import { alloy, brass, dark, iron, rubber, steel, tau, Workbench } from './workbench';
import type { Ink } from './workbench';

const orange = 0xff672b, graphite = 0x374258;
const ivory = '#fbeacc', blue = '#163244';

function tuner(i: Ink) {
  const glow = i.pen.createLinearGradient(0, 0, 0, 37);
  glow.addColorStop(0, '#44cbd3');
  glow.addColorStop(.48, '#92fff5');
  glow.addColorStop(1, '#52dce2');
  i.rect(glow, 0, 0, 80, 37);
  // Seven-segment liquid-crystal numerals. Leave the idle segments faintly visible.
  const bars = [[1,0,8,1.9],[9,1,1.9,7.7],[9,9.4,1.9,7.7],[1,16,8,1.9],
                [0,9.4,1.9,7.7],[0,1,1.9,7.7],[1,8,8,1.9]];
  for (const [x, active] of [[19, '012356'],[33, '1256'],[51, '012345']] as const) {
    bars.forEach(([u,v,w,h], n) => {
      i.rect(active.includes(String(n)) ? blue : '#16324417', x+u, 5+v, w, h);
    });
  }
  i.rect(blue, 46, 20, 2.8, 2.8);
  i.text(blue, 'FM', 9, 9, 6, 11);
  i.text(blue, 'MHz', 71, 21, 5, 12);
  for (let j=0; j<4; j++) i.rect(blue, 5+j*2.4, 22, 1.65, -(j+1)*1.85);
  i.rect(blue, 66, 5, 9.5, 5);
  i.rect(blue, 76, 6.5, 1, 2);
  for (let j=0; j<3; j++) i.rect('#7af3e9', 67+j*2.8, 6, 2, 3);

  for (let j=0; j<=40; j++) i.rect(blue, 4+j*1.8, 27, .45, j%5 ? 2 : 4);
  for (let j=0; j<=4; j++) i.text(blue, String(88+j*5), 4+j*18, 33.5, 3.5, 7);
  i.rect('#bf3226', 25, 25.5, 1.2, 6);
  for (let j=0; j<37; j++) i.rect('#0120380d', 0, j, 80, .25);
  i.pen.transform(1, 0, -.67, 1, 0, 0);
  i.rect('#ffffff28', 26, 0, 13, 37);
  i.rect('#ffffff28', 41, 0, 2.3, 37);
}

export function radio(m: Workbench) {
  // Moulded clamshell with a blue anodised waist and cushioned corners.
  m.box(dark, 0,0,0, 111,169,42, 8);
  m.box(rubber, 0,0,-11, 112,170,25, 7, 'matte');
  m.box(0x256091, 0,0,2, 113,170,5, 2, 'metal');
  m.box(graphite, 0,0,14, 112,170,24, 7);
  m.box(iron, 0,0,25, 102,161,5, 2.5);
  for (const s of [-1,1]) {
    for (const y of [-71,71]) {
      m.box(dark, s*53,y,1, 11,25,42, 4, 'matte');
      for (let j=-1; j<=1; j++) m.box(0x394057, s*58,y+j*5,1, 2,2,32, .8);
    }
    for (let j=0; j<8; j++) m.box(iron, s*56,-46+j*6,0, 3,3,27, 1);
    for (const y of [-73,73]) m.screw(s*44, y, 27.5, 1.8);
  }

  // Tuning window, keys and cast speaker louvres.
  m.print(0,73,27.62, 76,10, i => {
    [3,6,9,6,3].forEach((h,j)=>i.rect('#f67f35',1+2*j,5-h/2,1.25,h));
    i.text(ivory, 'SHORTWAVE', 33,5.6, 8,40, 'italic 900');
    i.text('#8bdcde', 'SR–94', 66,5.7, 6.1,19);
  }, { lettering:true });
  m.box(steel, 0,41,28, 95,52,6, 3, 'metal');
  m.box(dark, 0,41,30, 91,49,7, 3);
  m.box(0x286976, 0,41,33, 83,40,2, 1, 'enamel');
  m.print(0,41,34.05, 80,37, tuner, { light: .48 });
  const keys = ['BAND', '–', '+', 'SCAN'];
  keys.forEach((text, n) => {
    const x = (n-1.5)*22;
    m.box(dark, x,3,28, 21,16,5, 2);
    m.box(n === 3 ? orange : steel, x,3,31, 18.3,13.2,6.3, 2);
    m.print(x,3,34.25, 16,10, i => {
      i.text(n===3 ? '#241932' : '#fff6ec', text, 8,5.8, n%3 ? 10 : 4.7, 14);
    }, { lettering:true });
  });
  m.box(graphite, 0,-37,27, 94,58,5, 2.5);
  m.print(0,-37,29.6, 88,53, i => {
    i.rect('#121825', 0,0, 88,53);
    i.dot('#222d44', 44,26.5, 25.5);
    for (let row=0; row<29; row++) {
      for (let col=0; col<48; col++) i.dot('#040910', 1+col*1.8+(row%2)*.9, 1+row*1.8, .65);
    }
  });
  for (let j=0; j<7; j++) {
    const y = -37+(j-3)*7.1;
    m.box(graphite, 0,y,30.4, 89,4.3,4.5, 1.4);
    m.box(steel, 0,y+.85,32.5, 87,1.4,1, .45, 'metal');
  }
  m.print(0,-73,27.63, 74,8, i => {
    i.rect('#ff7c42', 0,3, 11,1.7);
    i.rect('#ff7c42', 63,3, 11,1.7);
    i.text(ivory, 'FM   /   AM     •     STEREO', 37,4.5, 4.3,47);
  }, { lettering:true });

  // Knurled volume wheel and three nested antenna sections.
  m.disc(dark, -30,86,1, 15,6, 'matte', 24, 'y');
  m.disc(orange, -30,90,1, 13,3, 'enamel', 24, 'y');
  m.disc(rubber, -30,98,1, 12,14, 'matte', 24, 'y');
  for (let n=0; n<20; n++) {
    const a = n*tau/20;
    m.box(graphite, -30+Math.sin(a)*12,98,1+Math.cos(a)*12, 1.9,12,1.9, .6, 'shell', [0,a,0]);
  }
  m.disc(graphite, -30,105,1, 10,1.3, 'metal', 24, 'y');
  m.box(orange, -30,105.8,8, 2,.5,7);
  m.disc(brass, 4,86,0, 7,5, 'metal', 16, 'y');
  m.disc(dark, 4,88.6,0, 4.3,1, 'matte', 16, 'y');
  for (const [y,r,h,c] of [[87,10,7,dark],[93,8.5,6,brass],[99,6,8,iron],
    [110,4.5,15,steel],[118,5,3,dark],[129,3.1,20,alloy],[139,4,3,iron],[143,3.6,6,orange]]) {
    m.disc(c,34,y,-3,r,h,'metal',12,'y');
  }
  m.box(dark, 56,32,0, 5,36,24, 2);
  m.box(orange, 59,34,0, 4,25,17, 2);
  for (let j=0; j<3; j++) m.box(0xa33b1c, 61,28+j*6,0, 1,1.5,13);

  m.box(iron, -56,28,0, 4,43,26, 2);
  for (const y of [19,37]) {
    m.disc(brass, -58.5,y,0, 6,2.4, 'metal', 12, 'x');
    m.disc(dark, -59.75,y,0, 3.8,.4, 'matte', 12, 'x');
  }

  m.turnOver();
  for (const x of [-45,45]) for (const y of [-73,73]) m.screw(x,y,23.5,2.2);
  for (let j=0; j<8; j++) m.box(dark, (j-3.5)*9,70,23.5, 4.7,11,1.5, .75);
  m.box(dark, 0,35,23, 85,47,4, 2);
  m.print(0,35,25.2, 80,42, i => {
    i.rect('#dcc796', 0,0,80,42);
    i.rect('#273144', 1,1,78,13);
    i.text(ivory, 'SHORTWAVE', 25,8,8,41, 'italic 900');
    i.text(ivory, 'SR–94', 66,8,6,21);
    i.text('#1a2331', 'DUAL BAND RECEIVER   /   DC 3 V', 40,19,5,70);
    i.text('#1a2331', 'FM  88–108 MHz      AM  530–1600 kHz', 40,25,4,70);
    i.bars(6,30,43,9);
    i.text('#1a2331', 'A 02  /  0094', 63,35,4.5,23);
    i.grain(80,42,250);
  });
  m.box(dark, 0,-33,23.5, 93,83,6, 3);
  m.box(graphite, 0,-33,26, 89,79,5, 2);
  m.box(dark, 0,3,28, 27,9,3, 1);
  m.box(steel, 0,4,30, 23,5,2, .7);
  for (let j=0; j<5; j++) m.box(rubber, 0,-10-j*4,28.5, 31,2,1.8, .9);
  m.print(0,-47,28.7, 63,28, i => {
    i.text('#d5dcec', '2 × AA    /    1.5 V', 31.5,7,6,60);
    for (const x of [12,36]) {
      i.rect('#101b28', x,14,19,9);
      i.rect('#101b28', x+19,16,2,5);
      i.text('#ced2d0', '–      +', x+10,19,6,17);
    }
  }, { lettering:true });
}
