const { ITEMS, NPCS, SKILLS, getItem, getNpc, getSkillData } = require('./index.js');

console.log('Testing RuneScape Dragonwilds Tools...');

// Test items
const item = getItem('blightwood_log');
console.log(`Item: ${item?.name || 'unknown'}, ID: ${item?.id || '?'}, Category: ${item?.category || '?'}`);

// Test NPCs
const npc = getNpc('emberwood_guid');
console.log(`NPC: ${npc?.name || 'unknown'} (ID: ${npc?.id || '?'})`);

// Test skills
const mining = getSkillData('mining');
if (mining) {
  const lvl99 = mining.xp_table[99];
  console.log(`Skills: mining level 99 XP = ${lvl99?.toLocaleString() || '?'}`);
} else {
  console.log('Skills: mining data not found');
  process.exit(1);
}

// Test that all required items exist
const requiredItems = ['blightwood_log', 'shadowmancer_essence', 'ancient_dragon_scales'];
for (const itemID of requiredItems) {
  if (!getItem(itemID)) {
    console.error(`Required item missing: ${itemID}`);
    process.exit(1);
  }
}

console.log('All tests passed!');
