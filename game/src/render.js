import { crops, seasons } from './config.js';
import { activePlots, cropStage, forecast, levelOf, seasonOf } from './world.js';
import { box, ellipse, label, line, polygon } from './draw.js';
import { drawPlant, drawAphids } from './plants.js';
import { makeLandscape, drawWell, drawScarecrow, drawSprinkler, drawPollinators, drawRain } from './landscape.js';
import { drawGardener } from './gardener.js';
import { randomFrom } from './random.js';

const bedLeft = 103;
const bedTop = 171;
const rowGap = 105;
const cellWidth = 125;
const well = { x: 694, y: 177 };

export function plotPosition(index) {
  return { x: bedLeft + (index % 4) * cellWidth, y: bedTop + Math.floor(index / 4) * rowGap };
}

export function gardenTarget(x, y) {
  if (x > 653 && x < 737 && y > 122 && y < 228) return 'well';
  if (x >= bedLeft && x < bedLeft + cellWidth * 4 && y >= bedTop && y < bedTop + rowGap * 3) {
    return Math.floor((y - bedTop) / rowGap) * 4 + Math.floor((x - bedLeft) / cellWidth);
  }
  return null;
}

function drawBed(ctx, row, open) {
  const y = bedTop + row * rowGap;
  ellipse(ctx, 353, y + 82, 269, 19, '#476c4357');
  box(ctx, bedLeft - 9, y - 4, 518, 100, 15, open ? '#a2664c' : '#90b773', '#648956');
  if (!open) {
    box(ctx, bedLeft + 1, y + 5, 498, 76, 10, '#9cc97e', '#b9d98f');
    box(ctx, 214, y + 29, 277, 30, 10, '#294b41');
    label(ctx, 'Third bed · Opens at level 2', 352, y + 44, 15, '#e6f2ca');
    return;
  }
  box(ctx, bedLeft - 9, y - 7, 518, 91, 14, '#e8ac76', '#805440');
  box(ctx, bedLeft, y - 1, 500, 76, 9, '#643e37');
  line(ctx, [[bedLeft + 8, y + 86], [bedLeft + 493, y + 86]], '#c7855c', 2);
  for (let x = bedLeft + 5; x <= bedLeft + 495; x += 70) ellipse(ctx, x, y + 80, 2, 2, '#795244');
}

function drawSoil(ctx, plot, x, y, index) {
  box(ctx, x + 2, y + 1, 121, 71, 7, ['#936044', '#765146', '#634a44'][plot.moisture]);
  const random = randomFrom(index + 685);
  for (let i = 0; i < 41; i++) {
    const px = x + 7 + random() * 112;
    const py = y + 7 + random() * 59;
    ellipse(ctx, px, py, .7 + random() * 2.1, .8, i % 2 ? '#ffe0a452' : '#2a222445', -.15);
  }
  ellipse(ctx, x + 62, y + 50, plot.crop === null ? 14 : 36, 10, '#3e292945');
  if (plot.crop === null) {
    line(ctx, [[x + 52, y + 46], [x + 67, y + 43]], '#f3cb933e');
    line(ctx, [[x + 57, y + 53], [x + 74, y + 49]], '#f3cb933e');
  }
}

function drawPlot(ctx, plot, index, hovered, time, effect) {
  const { x, y } = plotPosition(index);
  drawSoil(ctx, plot, x, y, index);
  if (hovered) box(ctx, x + 2, y + 1, 121, 71, 7, '#f3ffac1d', '#ffedab');
  if (plot.crop !== null) {
    const stage = cropStage(plot);
    const pop = effect?.index === index ? Math.max(0, 1 - (time - effect.start) / 650) : 0;
    drawPlant(ctx, plot.crop, stage, x + 62, y + 43, 1 + pop * .16);
    const chip = stage === 'Ripe' ? '#f7df87' : stage === 'Growing' ? '#214943' : '#3c4830';
    box(ctx, x + 6, y + 51, 89, 18, 5, chip);
    const ink = stage === 'Ripe' ? '#473b28' : '#f4f6db';
    label(ctx, crops[plot.crop].name, x + 12, y + 60.5, 12.5, ink, 'left');
    if (stage === 'Ripe') label(ctx, '✦', x + 88, y + 60, 10, '#8a582d');
    if (stage === 'Sprout') ellipse(ctx, x + 87, y + 60, 2.5, 2.5, '#c8e98b');
    if (stage === 'Growing') ellipse(ctx, x + 87, y + 60, 2.5, 2.5, '#6cc799');
    if (plot.pest) drawAphids(ctx, x + 104, y + 14);
  }
  for (let dot = 0; dot < 2; dot++) {
    ellipse(ctx, x + 103 + dot * 10, y + 61, 3.6, 3.6, dot < plot.moisture ? '#a3edef' : '#493d3a');
  }
}

function drawEffect(ctx, effect, time) {
  if (!effect) return;
  const progress = (time - effect.start) / 700;
  if (progress < 0 || progress > 1) return;
  const { x, y } = plotPosition(effect.index);
  ctx.save();
  ctx.globalAlpha = 1 - progress;
  for (let i = 0; i < 9; i++) {
    const angle = i * Math.PI * 2 / 9;
    const radius = progress * 35 + 11;
    const px = x + 62 + Math.cos(angle) * radius;
    const py = y + 31 + Math.sin(angle) * radius * .6 - progress * 16;
    if (effect.sound === 'water') ellipse(ctx, px, py, 2.5, 4, '#bcfcff', .3);
    else polygon(ctx, [[px, py - 5], [px + 4, py], [px, py + 5], [px - 4, py]], '#fff1a1');
  }
  ctx.restore();
}

function drawSkyPlaque(ctx, season) {
  box(ctx, 19, 17, 165, 33, 9, '#233f3ce8');
  label(ctx, '✦', 34, 34, 14, '#f4d27a');
  label(ctx, `${seasons[season].toUpperCase()} GARDEN`, 50, 34, 13, '#fcf2d0', 'left');
}

export function makeRenderer(canvas, state, pointer) {
  const ctx = canvas.getContext('2d');
  const landscapes = seasons.map((_, index) => makeLandscape(index));
  return (time, effect) => {
    const season = seasonOf(state.day);
    ctx.drawImage(landscapes[season], 0, 0);
    drawSkyPlaque(ctx, season);
    drawPollinators(ctx, time);
    drawWell(ctx, well.x, well.y, state.water, pointer.target === 'well');
    box(ctx, 659, 206, 70, 21, 7, '#214c44');
    label(ctx, 'Refill well', well.x, 217, 12, '#ecf6d7');
    if (levelOf(state) >= 3) drawScarecrow(ctx, 58, 263);
    for (let row = 0; row < 3; row++) drawBed(ctx, row, row * 4 < activePlots(state));
    state.plots.slice(0, activePlots(state)).forEach((plot, index) => {
      drawPlot(ctx, plot, index, pointer.target === index, time, effect);
    });
    if (levelOf(state) >= 4) drawSprinkler(ctx, 99, bedTop + state.sprinklerRow * rowGap + 51, time);
    drawEffect(ctx, effect, time);
    drawGardener(ctx, 662, 369, time, effect?.sound === 'water' && time - effect.start < 500);
    drawRain(ctx, forecast(state.seed, state.day), time);
  };
}
