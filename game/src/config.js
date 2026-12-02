export const seasons = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const weatherTypes = {
  Sun: { icon: '☀', label: 'Sunny' },
  Rain: { icon: '☂', label: 'Rain' },
  Heat: { icon: '✷', label: 'Heatwave' },
  Mist: { icon: '≋', label: 'Drizzle' },
};

export const crops = [
  { name: 'Radish', season: 0, nights: 2, price: 4, seed: 3, color: '#f45f8a' },
  { name: 'Pea', season: 0, nights: 3, price: 6, seed: 4, color: '#a9dc55' },
  { name: 'Tomato', season: 1, nights: 4, price: 8, seed: 5, color: '#ff6152' },
  { name: 'Sunflower', season: 1, nights: 5, price: 11, seed: 7, color: '#ffd45c' },
  { name: 'Beet', season: 2, nights: 3, price: 7, seed: 4, color: '#c2579b' },
  { name: 'Pumpkin', season: 2, nights: 6, price: 15, seed: 9, color: '#ff9b4b' },
  { name: 'Kale', season: 3, nights: 2, price: 5, seed: 3, color: '#67c2a5' },
  { name: 'Snow Leek', season: 3, nights: 4, price: 9, seed: 6, color: '#f1ead2' },
];

export const tools = [
  { name: 'Plant', icon: '✦' },
  { name: 'Water', icon: '◒' },
  { name: 'Harvest', icon: '✂' },
  { name: 'Compost', icon: '▦' },
  { name: 'Shoo', icon: '✺' },
];
export const levels = [0, 3, 7, 12];
export const tiers = [
  { name: 'Seed Ribbon', points: 0 },
  { name: 'Bronze Trowel', points: 130 },
  { name: 'Silver Spade', points: 280 },
  { name: 'Golden Can', points: 450 },
];
export const lastDay = 28;
export const canCapacity = 6;
export const refillCost = 3;
export const compostCost = 4;
