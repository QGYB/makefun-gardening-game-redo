import { createGarden } from './world.js';

const coverBeds = [
  [3, 10, 1], [2, 8, 2], [0, 0, 2], [1, 4, 1, true],
  [4, 6, 1], [5, 4, 2], [2, 0, 2], [6, 4, 0],
  [0, 4, 2], [7, 3, 1], [3, 4, 1], [5, 0, 2],
];
const festivalBeds = [
  [7, 8, 2], [6, 4, 1], [0, 4, 2], [4, 6, 2],
  [3, 10, 1], [5, 12, 2], [7, 5, 2], [1, 6, 1],
  [2, 8, 2], [5, 7, 2], [6, 4, 1], [3, 10, 2],
];
const scenes = {
  spring: {
    day: 3, water: 4, report: { day: 2, grew: 4, ripened: 1, stalled: 0, pests: 0, sales: 0 },
    beds: [[0, 4, 1], [1, 2, 1], [0, 0, 2], null, [1, 0, 2], [1, 4, 1]],
    message: 'Spring sowing · Peas and radishes yield double.',
  },
  cover: {
    day: 11, tool: 1, water: 4, coins: 96, harvests: 9, produce: 18,
    basket: [4, 2, 2, 1, 0, 0, 1, 0],
    report: { day: 10, grew: 8, ripened: 3, stalled: 1, pests: 1, sales: 22 },
    beds: coverBeds, message: 'Watering · Two nights of moisture per plot.',
  },
  harvest: {
    day: 21, tool: 2, water: 3, coins: 174, harvests: 16, produce: 29,
    basket: [2, 4, 2, 2, 6, 4, 1, 0],
    report: { day: 20, grew: 7, ripened: 4, stalled: 1, pests: 1, sales: 35 },
    beds: [[5, 12, 1], [4, 6, 2], [5, 11, 2], [3, 10, 1], [4, 6, 1],
      [2, 8, 2], null, [1, 3, 1], [4, 0, 2], [4, 5, 1], [5, 9, 1], [7, 3, 2]],
    message: '+2 Pumpkin to the basket · Autumn bonus!',
    effect: { index: 6, sound: 'harvest', start: 220 },
  },
  festival: {
    day: 28, tool: 2, water: 5, coins: 307, harvests: 25, produce: 47, finished: true,
    basket: [0, 2, 1, 0, 4, 2, 6, 3],
    report: { day: 27, grew: 7, ripened: 5, stalled: 0, pests: 0, sales: 55 },
    beds: festivalBeds, message: 'Festival day · The village gathers at the garden.',
  },
};

export function stageGarden(name, seed) {
  if (!Object.hasOwn(scenes, name)) return null;
  const { beds, message, effect, ...snapshot } = scenes[name];
  const state = Object.assign(createGarden(seed), structuredClone(snapshot));
  beds.forEach((bed, index) => {
    if (!bed) return;
    const [crop, growth, moisture, pest = false] = bed;
    state.plots[index] = { crop, growth, moisture, pest };
  });
  state.variety = state.basket.map(count => count > 0);
  return { state, message, effect };
}
