import { crops, seasons, weatherTypes, tools, levels, tiers, canCapacity, refillCost } from './config.js';
import { basketValue, forecast, levelOf, marketPrice, scoreOf, seasonOf, tierOf } from './world.js';
import { drawPlant } from './plants.js';

const get = id => document.getElementById(id);
const weatherNames = { Sun: 'Sun', Rain: 'Rain', Heat: 'Heat', Mist: 'Drizzle' };
const nextUnlock = ['Third bed', 'Scarecrow', 'Sprinkler'];

export function makeInterface(state) {
  get('seed-list').innerHTML = crops.map((crop, i) => `
    <div class="packet">
      <button class="choose-seed" data-seed="${i}" aria-label="Select ${crop.name}">
        <canvas class="packet-art" width="36" height="38" aria-hidden="true"></canvas>
        <span><strong>${crop.name}<span class="seed-count"></span></strong>
        <small>${seasons[crop.season]} · ${crop.nights} nights</small></span>
      </button>
      <button class="buy" data-buy="${i}" aria-label="Buy ${crop.name} seed for ${crop.seed} coins">+<small>${crop.seed}c</small></button>
    </div>
  `).join('');
  const packets = [...document.querySelectorAll('.packet')];
  packets.forEach((packet, i) => {
    drawPlant(packet.querySelector('canvas').getContext('2d'), i, 'Ripe', 18, 26, .49);
  });
  get('tools').innerHTML = tools.map((tool, i) => `
    <button data-tool="${i}"><kbd>${i + 1}</kbd><span class="tool-icon" aria-hidden="true">${tool.icon}</span>${tool.name}</button>
  `).join('');

  get('festival-overlay').innerHTML = `
    <p>THE VILLAGE OF BRAMBLEWICK</p>
    <h2>Harvest Festival</h2>
    <strong id="festival-award"></strong>
    <p id="festival-breakdown"></p>
    <button id="festival-restart">Plant a new year</button>
  `;
  get('unlock').innerHTML = `
    <span id="next-unlock"></span>
    <label id="sprinkler-control" hidden>Sprinkler waters
      <select id="sprinkler-row" aria-label="Sprinkler bed">
        <option value="0">Bed 1</option><option value="1">Bed 2</option><option value="2">Bed 3</option>
      </select>
    </label>
  `;

  return (message) => {
    const season = seasonOf(state.day);
    const level = levelOf(state);
    const score = scoreOf(state);
    const nextTier = tiers.find(tier => tier.points > score);
    get('level').textContent = level;
    get('score').textContent = score;
    get('coins').textContent = `${state.coins}c`;
    get('sound').setAttribute('aria-pressed', String(!state.muted));
    get('sound').textContent = state.muted ? '×♪' : '♪';
    get('tier').textContent = nextTier ? `${score} / ${nextTier.points} · ${nextTier.name}` : 'Golden Can earned';
    get('festival-bar').style.width = `${Math.min(100, 100 * score / (nextTier?.points ?? tiers.at(-1).points))}%`;
    get('next-unlock').hidden = level === 4;
    get('next-unlock').textContent = level < 4 ? `Next · ${nextUnlock[level - 1]} · ${state.harvests}/${levels[level]} plots` : '';
    get('sprinkler-control').hidden = level !== 4;
    get('sprinkler-row').value = state.sprinklerRow;
    get('sprinkler-row').disabled = state.finished;
    get('end-day').disabled = state.finished;
    get('end-day').innerHTML = state.finished ? 'Festival complete' : state.day === 28 ? 'Enter festival <kbd>Space</kbd>' : 'End day <kbd>Space</kbd>';

    packets.forEach((packet, i) => {
      packet.classList.toggle('selected', state.selected === i);
      packet.querySelector('.choose-seed').setAttribute('aria-pressed', String(state.selected === i));
      packet.querySelector('.seed-count').textContent = state.seeds[i];
      packet.querySelector('small').classList.toggle('favoured', crops[i].season === season);
      packet.querySelector('.buy').disabled = state.finished || state.coins < crops[i].seed;
    });
    for (const button of get('tools').children) {
      const selected = Number(button.dataset.tool) === state.tool;
      button.classList.toggle('current', selected);
      button.setAttribute('aria-pressed', String(selected));
      button.disabled = state.finished;
    }

    updateMarket(state);
    updateCalendar(state, season);
    get('refill').textContent = `Can ${state.water}/${canCapacity} · Refill ${state.fills ? refillCost + 'c' : 'free'}`;
    get('refill').disabled = state.finished;
    get('day-report').innerHTML = state.report ? formatReport(state.report) : '<b>First morning</b> · Sow a seed, then water the soil.';
    get('garden-note').textContent = message;
    get('festival-overlay').hidden = !state.finished;
    get('festival-award').textContent = `${tierOf(state).name} · ${score} points`;
    get('festival-breakdown').textContent = `${state.coins} coins + ${state.produce * 3} produce points + ${state.variety.filter(Boolean).length * 20} variety points`;
  };
}

function updateMarket(state) {
  const total = state.basket.reduce((sum, count) => sum + count, 0);
  get('basket-caption').textContent = `${total} picked · Today's market`;
  get('market-list').innerHTML = crops.map((crop, i) => {
    const price = marketPrice(state, i);
    const baseline = state.day > 1 ? marketPrice(state, i, state.day - 1) : crop.price;
    const trend = price > baseline ? 'up' : price < baseline ? 'down' : 'flat';
    const count = state.basket[i];
    return `<div class="market-row ${count ? 'have' : ''}">
      <span class="market-crop"><i style="background:${crop.color}"></i>${crop.name}</span>
      <span class="market-qty ${count ? '' : 'empty'}">${count}</span>
      <span class="market-price" title="Price ${trend} since yesterday">${price}c <b class="trend-${trend}">${{ up: '↑', down: '↓', flat: '–' }[trend]}</b></span>
    </div>`;
  }).join('');
  get('sell').textContent = `Sell basket · ${basketValue(state)}c`;
  get('sell').disabled = !total || state.finished;
}

function updateCalendar(state, season) {
  const today = forecast(state.seed, state.day);
  const tomorrow = state.day === 28 ? 'Festival' : weatherTypes[forecast(state.seed, state.day + 1)].label;
  get('calendar-title').textContent = `${seasons[season]} Calendar`;
  get('calendar-weather').textContent = `${weatherTypes[today].label} · Day ${state.day}/28`;
  get('calendar-days').innerHTML = Array.from({ length: 7 }, (_, i) => {
    const day = season * 7 + i + 1;
    const weather = forecast(state.seed, day);
    const display = weatherTypes[weather];
    const position = day === state.day ? 'current' : day < state.day ? 'past' : '';
    return `<div class="calendar-day ${position}" title="Day ${day}: ${display.label}" ${position === 'current' ? 'aria-current="date"' : ''}>
      <strong>${day}</strong><span class="weather-icon">${display.icon}</span><small>${weatherNames[weather]}</small>
    </div>`;
  }).join('');
  get('season-track').innerHTML = seasons.map((name, i) => `<span class="${season === i ? 'current' : ''}">${name}</span>`).join('') +
    `<span title="Next day">Next: ${tomorrow}</span>`;
}

function formatReport(report) {
  return `<b>Night ${report.day}</b> · ${report.grew} grew · ${report.ripened} ripe · ${report.stalled} stalled · ${report.pests} new pests · ${report.sales}c sales`;
}
