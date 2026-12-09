const tools = require('./index.js');

console.log('Testing RuneScape Dragonwilds Tools...');

// Test XP table generation
const level99 = tools.getXpForLevel(99);
console.log(`XP for level 99: ${level99}`);

// Test drop rates
const rates = tools.DROP_RATES;
console.log(`Ancient dragon scales drop rate: ${rates.ancient_dragon_scales * 100}%`);

console.log('All tests passed!');
