import { buySeed, endDay, refill, sellBasket, shooAphids, workPlot } from './world.js';
import { gardenTarget, plotPosition } from './render.js';

export function bindInput(state, canvas, pointer, update, restart) {
  const guide = document.getElementById('guide');
  const chooseTool = tool => {
    state.tool = tool;
    update();
  };
  const advance = () => {
    if (state.finished) return;
    endDay(state);
    update({ message: state.finished ? 'The village is ready to celebrate.' : 'A new morning in Bramblewick.', sound: 'day' });
  };
  const pointAt = event => {
    const rect = canvas.getBoundingClientRect();
    return [(event.clientX - rect.left) / rect.width * canvas.width,
      (event.clientY - rect.top) / rect.height * canvas.height];
  };
  canvas.addEventListener('pointermove', event => {
    pointer.target = gardenTarget(...pointAt(event));
  });
  canvas.addEventListener('pointerleave', () => {
    pointer.target = null;
  });
  canvas.addEventListener('click', event => {
    if (state.finished) return;
    const [x, y] = pointAt(event);
    const target = gardenTarget(x, y);
    if (target === 'well') update(refill(state));
    if (typeof target === 'number') {
      const plot = state.plots[target];
      const origin = plotPosition(target);
      const clickedAphids = plot.pest && Math.abs(x - origin.x - 104) <= 15 && Math.abs(y - origin.y - 14) <= 10;
      update(clickedAphids ? shooAphids(plot) : workPlot(state, target), target);
    }
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.id === 'help') guide.showModal();
    if (button.id === 'sound') {
      state.muted = !state.muted;
      update();
    }
    if (button.id === 'restart' || button.id === 'festival-restart') {
      if (state.finished || window.confirm('Start over and replace this garden?')) {
        guide.close();
        restart();
      }
      return;
    }
    if (state.finished) return;
    if (button.id === 'sell') update(sellBasket(state));
    if (button.id === 'refill') update(refill(state));
    if (button.id === 'end-day') advance();
    if (button.dataset.buy !== undefined) update(buySeed(state, Number(button.dataset.buy)));
    if (button.dataset.seed !== undefined) {
      state.selected = Number(button.dataset.seed);
      chooseTool(0);
    }
    if (button.dataset.tool !== undefined) chooseTool(Number(button.dataset.tool));
  });
  document.getElementById('sprinkler-row').addEventListener('change', event => {
    state.sprinklerRow = Number(event.target.value);
    update({ message: `Tomorrow the sprinkler will water bed ${state.sprinklerRow + 1}.` });
  });
  window.addEventListener('keydown', event => {
    if (state.finished || guide.open || event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.target instanceof HTMLSelectElement) return;
    if (event.code === 'Space') {
      event.preventDefault();
      advance();
    }
    if (/^[1-5]$/.test(event.key)) chooseTool(Number(event.key) - 1);
  });
}
