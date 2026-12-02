import { crops, levels, tiers, lastDay, canCapacity, refillCost, compostCost } from './config.js';
import { dailyRandom } from './random.js';

export const seasonOf = day => Math.floor((day - 1) / 7);
export const levelOf = state => levels.filter(points => state.harvests >= points).length;
export const activePlots = state => levelOf(state) >= 2 ? 12 : 8;
export const isRipe = plot => plot.crop !== null && plot.growth >= crops[plot.crop].nights * 2;
export const scoreOf = state => state.coins + state.produce * 3 + state.variety.filter(Boolean).length * 20;
export const tierOf = state => tiers.filter(tier => scoreOf(state) >= tier.points).at(-1);
export const cropStage = plot => isRipe(plot) ? 'Ripe' : plot.growth >= 2 ? 'Growing' : 'Sprout';

export function createGarden(seed) {
  return {
    seed, day: 1, coins: 24, water: canCapacity, fills: 0, harvests: 0, produce: 0,
    sales: 0, finished: false, muted: false, selected: 0, tool: 0, sprinklerRow: 0,
    seeds: [4, 3, 1, 1, 1, 0, 1, 1],
    basket: crops.map(() => 0),
    variety: crops.map(() => false),
    plots: Array.from({ length: 12 }, () => ({ crop: null, growth: 0, moisture: 0, pest: false })),
    report: null,
  };
}

export function forecast(seed, day) {
  if (day === 1) return 'Sun';
  const roll = dailyRandom(seed, day, 1)();
  if (roll < .24) return 'Rain';
  if (roll < .42) return 'Mist';
  if (roll < (seasonOf(day) === 1 ? .67 : .52)) return 'Heat';
  return 'Sun';
}

export function marketPrice(state, index, day = state.day) {
  const random = dailyRandom(state.seed, day, index + 5);
  const base = crops[index].price;
  return Math.max(1, Math.round(base * (.68 + random() * .72)));
}

export function basketValue(state) {
  return state.basket.reduce((sum, count, index) => sum + count * marketPrice(state, index), 0);
}

export function sellBasket(state) {
  const value = basketValue(state);
  if (!value) return { message: 'Your harvest basket is empty.' };
  state.basket.fill(0);
  state.coins += value;
  state.sales += value;
  return { message: `Basket sold for ${value} coins.`, sound: 'harvest' };
}

export function buySeed(state, index) {
  const crop = crops[index];
  if (state.coins < crop.seed) return { message: 'You need more coins for that seed.' };
  state.coins -= crop.seed;
  state.seeds[index]++;
  return { message: `${crop.name} seed bought for ${crop.seed} coins.`, sound: 'plant' };
}

export function refill(state) {
  if (state.water === canCapacity) return { message: 'Your can is already full.' };
  const cost = state.fills ? refillCost : 0;
  if (state.coins < cost) return { message: `A second fill costs ${refillCost} coins.` };
  state.coins -= cost;
  state.water = canCapacity;
  state.fills++;
  return { message: cost ? `Can refilled for ${cost} coins.` : 'Free refill from the well.', sound: 'water' };
}

export function shooAphids(plot) {
  plot.pest = false;
  return { message: `Aphids shooed off the ${crops[plot.crop].name.toLowerCase()}.`, sound: 'shoo' };
}

export function workPlot(state, index) {
  const plot = state.plots[index];
  if (!plot || index >= activePlots(state)) return { message: 'Harvest 3 plots to open the third bed.' };
  const crop = plot.crop === null ? null : crops[plot.crop];
  if (plot.pest && state.tool !== 1) return shooAphids(plot);
  switch (state.tool) {
    case 0: {
      if (crop) return { message: 'Choose an empty plot to sow.' };
      if (!state.seeds[state.selected]) return { message: 'Buy a seed with the + on its packet.' };
      state.seeds[state.selected]--;
      plot.crop = state.selected;
      plot.growth = 0;
      return { message: `${crops[plot.crop].name} sown. Water it before nightfall.`, sound: 'plant' };
    }
    case 1:
      if (plot.moisture === 2) return { message: 'This soil already holds two nights of water.' };
      if (!state.water) return { message: 'The can is empty. Refill at the well.' };
      state.water--;
      plot.moisture = 2;
      return { message: 'Watered for two nights.', sound: 'water' };
    case 2: {
      if (!isRipe(plot)) return { message: 'Choose a plot marked Ripe.' };
      const previousLevel = levelOf(state);
      const amount = crop.season === seasonOf(state.day) ? 2 : 1;
      state.basket[plot.crop] += amount;
      state.produce += amount;
      state.variety[plot.crop] = true;
      state.harvests++;
      plot.crop = null;
      plot.growth = 0;
      const reward = ['Third bed unlocked', 'Scarecrow raised', 'Sprinkler installed'][previousLevel - 1];
      const levelUp = levelOf(state) > previousLevel ? ` ${reward}!` : '';
      return { message: `+${amount} ${crop.name} to the basket.${levelUp}`, sound: 'harvest' };
    }
    case 3:
      if (!crop || isRipe(plot) || !plot.moisture) return { message: 'Compost needs a watered crop that is still growing.' };
      if (state.coins < compostCost) return { message: `Compost costs ${compostCost} coins per plot.` };
      state.coins -= compostCost;
      plot.growth = Math.min(crop.nights * 2, plot.growth + growthPerNight(crop, state.day));
      return { message: isRipe(plot) ? `${crop.name} ripened!` : 'Compost added one night of growth.', sound: 'plant' };
    default:
      return { message: 'Look for the green aphids on a crop.' };
  }
}

function growthPerNight(crop, day) {
  return crop.season === seasonOf(day) ? 2 : 1;
}

function growOvernight(state, report) {
  for (const plot of state.plots.slice(0, activePlots(state))) {
    if (plot.crop !== null && !isRipe(plot)) {
      if (plot.moisture && !plot.pest) {
        plot.growth += growthPerNight(crops[plot.crop], state.day);
        report.grew++;
        if (isRipe(plot)) report.ripened++;
      } else {
        report.stalled++;
      }
    }
    plot.moisture = Math.max(0, plot.moisture - 1);
  }
}

function morningWeather(state) {
  const weather = forecast(state.seed, state.day);
  state.plots.forEach((plot, index) => {
    if (weather === 'Rain') plot.moisture = 2;
    if (weather === 'Mist') plot.moisture = Math.max(1, plot.moisture);
    if (weather === 'Heat') plot.moisture = 0;
    if (levelOf(state) >= 4 && Math.floor(index / 4) === state.sprinklerRow) plot.moisture = 2;
  });
}

function spreadAphids(state) {
  const random = dailyRandom(state.seed, state.day, 47);
  const chance = levelOf(state) >= 3 ? .09 : .18;
  let newPests = 0;
  for (const plot of state.plots.slice(0, activePlots(state))) {
    if (plot.crop === null || plot.growth === 0 || plot.pest) continue;
    if (random() >= chance) continue;
    plot.pest = true;
    newPests++;
  }
  return newPests;
}

export function endDay(state) {
  if (state.finished) return;
  const report = { day: state.day, grew: 0, ripened: 0, stalled: 0, pests: 0, sales: state.sales };
  if (state.day === lastDay) {
    state.finished = true;
  } else {
    growOvernight(state, report);
    state.day++;
    state.fills = 0;
    morningWeather(state);
    report.pests = spreadAphids(state);
  }
  state.sales = 0;
  state.report = report;
}
