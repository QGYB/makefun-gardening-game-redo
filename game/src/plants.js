import { crops } from './config.js';
import { box, ellipse, flower, leaf, line } from './draw.js';

const greens = ['#62a746', '#83c64b', '#b6de66', '#37945d', '#6ec692', '#a1d969'];

function roots(ctx, beet) {
  const color = beet ? '#b74485' : '#f25278';
  for (const [x, y, angle] of [[-15, -7, -.4], [14, -6, .45], [0, 1, -.2]]) {
    leaf(ctx, x, y - 9, 21, 8, -1.05 + angle, beet ? '#7fc26c' : '#98ce52');
    leaf(ctx, x, y - 9, 19, 7, -2.1 + angle, '#449b56');
    ellipse(ctx, x, y, 10, beet ? 10 : 12, color, angle, '#872d62');
    ellipse(ctx, x - 2, y - 3, 3, 5, '#ffafbf', angle);
    line(ctx, [[x + 2, y + 8], [x + 4, y + 13]], '#ffd8ca', 1.5);
  }
}

function tomatoes(ctx) {
  line(ctx, [[5, 9], [6, -40]], '#ddb284', 3);
  for (const [x, y] of [[-14, -18], [11, -25], [15, -6], [-3, 0]]) {
    ellipse(ctx, x, y, 11, 10, '#fa624d', 0, '#af4239');
    ellipse(ctx, x - 3, y - 3, 3, 2, '#ffae75');
    leaf(ctx, x, y - 7, 10, 4, -.4, '#4a9254');
    leaf(ctx, x, y - 7, 9, 4, -2.8, '#77bb4d');
  }
}

function peas(ctx) {
  for (const [x, y, angle] of [[-15, -13, .91], [7, -21, .68], [12, -1, -.37]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ellipse(ctx, 0, 0, 14, 6, '#a9dd57', 0, '#569b48');
    for (const dot of [-6, 0, 6]) ellipse(ctx, dot, -1, 2.6, 2.4, '#daef82');
    ctx.restore();
  }
}

function pumpkin(ctx) {
  for (const [x, y, rx, ry, color] of [
    [-17, 0, 13, 13, '#e67b3c'], [17, 0, 13, 13, '#e67b3c'],
    [-10, 0, 12, 16, '#ff9b4b'], [10, 0, 12, 16, '#ff9b4b'],
    [0, 0, 10, 17, '#ffba62'],
  ]) ellipse(ctx, x, y, rx, ry, color, 0, '#c96b35');
  line(ctx, [[0, -15], [1, -22], [6, -24]], '#668341', 4);
}

function kale(ctx) {
  for (let index = 0; index < 7; index++) {
    const angle = -Math.PI + index * Math.PI / 6;
    leaf(ctx, 0, 5, 31, 17, angle, greens[index % greens.length]);
    ellipse(ctx, Math.cos(angle) * 24, 5 + Math.sin(angle) * 24, 7, 5,
      greens[index % greens.length], angle);
  }
}

function leeks(ctx) {
  for (const [x, angle] of [[-13, -.34], [10, .32], [0, .08]]) {
    ctx.save();
    ctx.translate(x, 9);
    ctx.rotate(angle);
    box(ctx, -4, -24, 8, 27, 4, '#fbefd5', '#9bad79');
    leaf(ctx, 0, -17, 26, 7, -1.15, '#78bf8c');
    leaf(ctx, 0, -19, 21, 6, -2.05, '#439b7e');
    ctx.restore();
  }
}

const ripePlants = [
  ctx => roots(ctx, false), peas, tomatoes,
  ctx => flower(ctx, 0, -25, 21, '#ffd65b', '#835936', 12),
  ctx => roots(ctx, true), pumpkin, kale, leeks,
];

export function drawPlant(ctx, index, stage, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (stage === 'Sprout') {
    line(ctx, [[0, 4], [0, -11]], '#79b750', 3);
    leaf(ctx, 0, -4, 13, 8, -2.55, greens[index % greens.length]);
    leaf(ctx, 0, -7, 15, 9, -.65, '#b9dd69');
    ellipse(ctx, 0, -10, 2.3, 3, crops[index].color);
  } else {
    const tall = index === 3 || index === 7;
    line(ctx, [[0, 7], [1, -14], [0, tall ? -36 : -26]], '#82bc50', 3);
    leaf(ctx, -1, 2, 26, 13, -2.8, greens[index % greens.length]);
    leaf(ctx, 1, 0, 27, 12, -.45, '#81bf4b');
    leaf(ctx, 0, -14, 22, 10, -2.5, '#599c4d');
    leaf(ctx, 0, -16, 20, 10, -.5, '#a5d65a');
    if (stage === 'Ripe') ripePlants[index](ctx);
    else if (index === 6 || index === 7) {
      leaf(ctx, 0, 6, 29, 13, -1.32, '#6ac7a0');
      leaf(ctx, 0, 6, 28, 10, -1.88, '#4caa83');
    } else {
      flower(ctx, 0, tall ? -33 : -23, 6, crops[index].color, '#ffe88e');
    }
  }
  ctx.restore();
}

export function drawAphids(ctx, x, y) {
  box(ctx, x - 15, y - 10, 30, 20, 8, '#273e35', '#ddf295');
  for (const offset of [-7, 6]) {
    line(ctx, [[x + offset - 4, y + 4], [x + offset, y], [x + offset + 4, y + 4]], '#e0f78b', 1.5);
    ellipse(ctx, x + offset, y, 3.4, 4.4, '#b0e664', -.35);
    ellipse(ctx, x + offset + 1, y - 4, 2.1, 2, '#dfed92');
  }
}
