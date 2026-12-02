import { box, ellipse, flower, line, polygon } from './draw.js';
import { randomFrom } from './random.js';

const fieldColors = [
  ['#bce9f1', '#83bf84', '#b8d982', '#a4cf72'],
  ['#a9e8f7', '#75b898', '#b2d672', '#99c968'],
  ['#c5e5f8', '#8db2a1', '#d6d78a', '#c3cc7d'],
  ['#cee8f7', '#9ebed0', '#e3edd7', '#cbded0'],
];

function cloud(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 0, 39, 10, '#fbfff4b0');
  ellipse(ctx, -8, -7, 18, 12, '#fbfff4c9');
  ellipse(ctx, 12, -6, 15, 10, '#fbfff4d6');
  ctx.restore();
}

function fence(ctx) {
  for (const y of [119, 133]) box(ctx, -5, y, 770, 5, 2, '#e9ebca');
  for (let x = 0; x < 760; x += 26) {
    polygon(ctx, [[x, 143], [x, 112], [x + 4, 107], [x + 8, 112], [x + 8, 143]], '#fcf7da');
    line(ctx, [[x + 7, 114], [x + 7, 142]], '#d2d9a9', 1);
  }
}

function cottage(ctx) {
  ellipse(ctx, 632, 128, 91, 12, '#77a66477');
  polygon(ctx, [[559, 77], [601, 46], [659, 48], [696, 76], [689, 124], [560, 124]], '#fff1c9');
  polygon(ctx, [[652, 72], [696, 76], [689, 124], [651, 124]], '#e8cc9d');
  box(ctx, 655, 40, 13, 23, 2, '#ad5264');
  box(ctx, 651, 39, 21, 5, 2, '#c46c76');
  polygon(ctx, [[545, 82], [588, 48], [670, 49], [709, 79], [655, 79], [612, 59], [569, 84]], '#7f455a');
  polygon(ctx, [[545, 77], [587, 44], [669, 45], [708, 75], [656, 75], [611, 55], [569, 79]], '#b96476');
  line(ctx, [[558, 74], [587, 50], [667, 51], [691, 68]], '#e18b91', 2);
  line(ctx, [[565, 72], [592, 52], [617, 65], [650, 74]], '#d8818b', 2);
  box(ctx, 611, 87, 21, 37, [10, 10, 0, 0], '#406b68', '#bba47e');
  ellipse(ctx, 627, 108, 1.7, 1.7, '#f5d572');
  for (const x of [576, 655]) {
    box(ctx, x, 91, 22, 16, 3, '#6bafba', '#fff9de');
    line(ctx, [[x + 11, 92], [x + 11, 106]], '#fff9de');
    line(ctx, [[x + 1, 99], [x + 21, 99]], '#fff9de');
    box(ctx, x - 1, 106, 24, 5, 2, '#a46d50');
    for (const offset of [4, 11, 18]) flower(ctx, x + offset, 106, 3.7, '#eb8ea6', '#fbd76a');
  }
}

function trees(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  line(ctx, [[0, 11], [0, -19], [-8, -31]], '#846b4f', 5);
  ellipse(ctx, 0, -30, 19, 25, '#5f9b64', .1);
  ellipse(ctx, -7, -40, 13, 17, '#85b879', .4);
  ellipse(ctx, 6, -44, 10, 12, '#acd18a');
  ctx.restore();
}

function pond(ctx) {
  ellipse(ctx, 29, 449, 65, 42, '#75ada0', -.25);
  ellipse(ctx, 28, 446, 63, 39, '#53b7c3', -.25);
  ellipse(ctx, 23, 440, 50, 30, '#7ed0d3', -.25);
  for (const [x, y, size] of [[21, 423, 18], [49, 441, 21], [12, 455, 22], [51, 461, 16]]) {
    line(ctx, [[x, y], [x + size, y - 2]], '#d1f2dfb9', 2);
  }
  for (const [x, y] of [[24, 453], [57, 425], [57, 460]]) {
    ellipse(ctx, x, y, 9, 5, '#4a9d6c', -.25);
    flower(ctx, x + 1, y - 4, 5, '#f3a7bb', '#f8e29c');
  }
}

export function makeLandscape(season) {
  const layer = document.createElement('canvas');
  layer.width = 760;
  layer.height = 510;
  const ctx = layer.getContext('2d');
  const [sky, hills, grass, deepGrass] = fieldColors[season];
  const wash = ctx.createLinearGradient(0, 0, 0, 510);
  wash.addColorStop(0, sky);
  wash.addColorStop(.25, '#ebf4ce');
  wash.addColorStop(.255, grass);
  wash.addColorStop(1, deepGrass);
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 760, 510);
  ellipse(ctx, 433, 40, 22, 22, '#ffedaa');
  cloud(ctx, 164, 40, 1);
  cloud(ctx, 323, 71, .72);
  cloud(ctx, 521, 25, .82);
  ellipse(ctx, 188, 135, 228, 68, hills, .03);
  ellipse(ctx, 592, 132, 256, 64, hills, -.07);
  ellipse(ctx, 290, 158, 380, 58, grass, -.06);
  ellipse(ctx, 677, 159, 251, 63, grass, .04);
  for (const [x, y, scale] of [[30, 125, .68], [61, 128, .95], [92, 119, .6], [719, 122, .83], [748, 122, .62]]) {
    trees(ctx, x, y, scale);
  }
  cottage(ctx);
  fence(ctx);
  ctx.beginPath();
  ctx.moveTo(578, 139);
  ctx.bezierCurveTo(568, 202, 539, 277, 658, 359);
  ctx.bezierCurveTo(697, 392, 680, 458, 620, 510);
  ctx.lineTo(721, 510);
  ctx.bezierCurveTo(797, 382, 706, 319, 661, 271);
  ctx.bezierCurveTo(611, 218, 631, 162, 639, 139);
  ctx.closePath();
  ctx.fillStyle = '#e7d9a1';
  ctx.fill();
  const random = randomFrom(141);
  for (let i = 0; i < 800; i++) {
    const x = random() * 760;
    const y = 148 + random() * 362;
    if (x > 600 && x < 693) continue;
    const bright = random() > .48;
    if (i < 110) {
      const height = 3 + random() * 7;
      line(ctx, [[x - 4, y - height * .45], [x, y], [x + 2, y - height]], '#6aab654d', 1);
      if (i % 5 === 0) flower(ctx, x + 2, y - height, 3.1, bright ? '#fff3cc' : '#e88eab', '#f9ca65');
    } else {
      ellipse(ctx, x, y, 1 + random() * 1.9, .7, bright ? '#edf4ba69' : '#549d5942');
    }
  }
  pond(ctx);
  return layer;
}

export function drawWell(ctx, x, y, water, hovered) {
  ellipse(ctx, x, y + 24, 37, 12, '#4b765a5c');
  box(ctx, x - 25, y - 2, 50, 25, 8, hovered ? '#d8e9d0' : '#a5b9a9', '#648273');
  line(ctx, [[x - 22, y + 13], [x + 23, y + 13]], '#759688', 1);
  line(ctx, [[x - 9, y + 14], [x - 9, y + 21]], '#759688', 1);
  line(ctx, [[x + 10, y + 14], [x + 10, y + 22]], '#759688', 1);
  ellipse(ctx, x, y - 2, 25, 9, '#dde8ca', 0, '#718c76');
  ellipse(ctx, x, y - 2, 19, 5, '#54aab5');
  line(ctx, [[x - 21, y - 5], [x - 21, y - 36], [x + 21, y - 36], [x + 21, y - 5]], '#7f7550', 4);
  polygon(ctx, [[x - 32, y - 29], [x, y - 50], [x + 32, y - 29]], '#347d78');
  line(ctx, [[x - 29, y - 29], [x, y - 48], [x + 29, y - 29]], '#81bb9d', 2);
  if (!water) ellipse(ctx, x, y - 52, 4, 5, '#f9db78');
}

export function drawScarecrow(ctx, x, y) {
  line(ctx, [[x, y + 16], [x, y - 33]], '#947c57', 4);
  line(ctx, [[x - 24, y - 20], [x + 24, y - 20]], '#b68e58', 4);
  polygon(ctx, [[x - 12, y - 28], [x + 11, y - 28], [x + 14, y + 2], [x - 14, y + 2]], '#c57564');
  ellipse(ctx, x, y - 35, 10, 10, '#edb982');
  box(ctx, x - 10, y - 53, 20, 13, 4, '#d9ad5e');
  ellipse(ctx, x, y - 42, 18, 4, '#eec676');
}

export function drawSprinkler(ctx, x, y, time) {
  box(ctx, x - 8, y, 16, 6, 2, '#547e76');
  line(ctx, [[x, y + 2], [x, y - 11], [x + 8, y - 11]], '#467e7f', 4);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const arc = (time * .0008 + i * .22) % 1;
      ellipse(ctx, x + side * (8 + arc * 21), y - 10 - Math.sin(arc * Math.PI) * 10, 2, 1.4, '#9ce9ec');
    }
  }
}

export function drawPollinators(ctx, time) {
  for (let i = 0; i < 4; i++) {
    const x = [71, 705, 696, 66][i] + Math.sin(time / 940 + i * 2) * 14;
    const y = [171, 222, 329, 372][i] + Math.cos(time / 630 + i) * 8;
    const flutter = 1.8 + Math.abs(Math.sin(time / 65 + i)) * 3;
    ellipse(ctx, x - 4, y - 2, 5, flutter, i % 2 ? '#ffe2ad' : '#fff5d0', .52);
    ellipse(ctx, x + 4, y - 2, 5, flutter, i % 2 ? '#ff9bad' : '#fff5d0', -.52);
    ellipse(ctx, x, y, 3, 4, i % 2 ? '#84616a' : '#e5a945', .2);
    if (!(i % 2)) line(ctx, [[x - 2, y], [x + 2, y]], '#725e47', 1.5);
  }
}

export function drawRain(ctx, weather, time) {
  if (weather !== 'Rain' && weather !== 'Mist') return;
  const rain = weather === 'Rain';
  ctx.beginPath();
  for (let i = 0; i < (rain ? 120 : 65); i++) {
    const x = ((i * 193 + 810 - time * .055 % 760) % 760);
    const y = (i * 157 + time * (rain ? .31 : .18)) % 510;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 3, y + (rain ? 11 : 7));
  }
  ctx.strokeStyle = rain ? '#e2fbff91' : '#fbffff91';
  ctx.lineWidth = rain ? 1.6 : 1.1;
  ctx.stroke();
}
