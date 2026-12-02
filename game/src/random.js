export function randomFrom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function dailyRandom(seed, day, stream) {
  return randomFrom(seed ^ Math.imul(day, 0x85ebca6b) ^ Math.imul(stream, 0xc2b2ae35));
}
