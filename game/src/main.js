import { createGarden, cropStage } from './world.js';
import { crops } from './config.js';
import { makeRenderer } from './render.js';
import { makeInterface } from './interface.js';
import { bindInput } from './input.js';
import { playSound } from './audio.js';
import { stageGarden } from './shots.js';

const query = new URLSearchParams(location.search);
const seed = Number(query.get('seed')) || 1;
const staged = stageGarden(query.get('shot'), seed);
const saveKey = 'bramblewick-garden.v1';
const fresh = () => createGarden(seed);
const pointer = { target: null };
const canvas = document.getElementById('garden');

function readGarden() {
  if (staged) return staged.state;
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (saved?.seed === seed && saved.plots?.length === 12) return saved;
  } catch {
    // Continue with a fresh garden when storage is unavailable.
  }
  return fresh();
}

const state = readGarden();
const draw = makeRenderer(canvas, state, pointer);
const showInterface = makeInterface(state);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let message = staged?.message ?? 'Choose a seed, then click a plot to sow.';
let effect = staged?.effect;
let lastFrame = -Infinity;

function update(result = {}, index) {
  if (result.message) message = result.message;
  if (result.sound && !state.muted) playSound(result.sound);
  if (result.sound && index !== undefined) {
    effect = { index, sound: result.sound, start: performance.now(), live: true };
  }
  if (!staged) {
    try {
      localStorage.setItem(saveKey, JSON.stringify(state));
    } catch {
      // The garden keeps running in privacy modes with storage disabled.
    }
  }
  showInterface(message);
}

function restart() {
  if (staged) {
    location.href = location.pathname;
    return;
  }
  const muted = state.muted;
  Object.assign(state, fresh(), { muted });
  effect = undefined;
  update({ message: 'A new year begins. Choose a seed to sow.' });
}

function frame(time) {
  requestAnimationFrame(frame);
  if (time - lastFrame < 31) return;
  lastFrame = time;
  const fixed = staged && !effect?.live;
  const drawTime = fixed ? 480 : reducedMotion.matches ? 0 : time;
  draw(drawTime, reducedMotion.matches && !fixed ? undefined : effect);
  const plot = state.plots[pointer.target];
  const tooltip = plot?.crop != null
    ? `${crops[plot.crop].name} · ${cropStage(plot)} · ${plot.moisture} moist nights${plot.pest ? ' · Aphids' : ''}`
    : pointer.target === 'well' ? 'Refill the watering can' : '';
  if (canvas.title !== tooltip) canvas.title = tooltip;
}

bindInput(state, canvas, pointer, update, restart);
showInterface(message);
requestAnimationFrame(frame);
