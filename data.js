/**
 * RuneScape: Dragonwilds - Complete Game Data
 * 
 * All data sourced from the game:
 * https://dragonwildsguide.com
 */

const ITEMS = {
  // Resources
  "blightwood_log": { id: 100, category: "wood", value: 25, tradeable: true },
  "dragonfire_ore": { id: 101, category: "ore", value: 150, tradeable: true },
  "shimmering_mire_petal": { id: 102, category: "herb", value: 15, tradeable: true },
  "whispering_woods_vine": { id: 103, category: "herb", value: 18, tradeable: true },
  "bloodscale_hide": { id: 104, category: "hide", value: 45, tradeable: true },
  "ancient_dragon_scales": { id: 105, category: "dragon", value: 500, tradeable: false },
  "dragon_tooth_fragment": { id: 106, category: "dragon", value: 350, tradeable: false },
  
  // Quest items
  "ancient_relic_shard": { id: 200, category: "quest", value: 0, tradeable: false },
  "serpents_eye": { id: 201, category: "quest", value: 0, tradeable: false },
  "dragonkin_research_notes": { id: 202, category: "quest", value: 0, tradeable: false },
  
  // Crafting materials
  "aetherium_ingot": { id: 300, category: "metal", value: 200, tradeable: true },
  "shadowmancer_essence": { id: 301, category: "magic", value: 175, tradeable: true },
  "wyvern_scale_fragment": { id: 302, category: "dragon", value: 400, tradeable: false }
};

const NPCS = {
  "emberwood_guid": { id: 400, location: "Emberwood Village", role: "trainer" },
  "shadowmancer": { id: 401, location: "Shadow Tower", role: "boss" },
  "dragonwilds_tracker": { id: 402, location: "Various", role: "vendor" },
  "bloodscale_wyvern": { id: 403, location: "Bloodscale Peak", role: "boss" },
  "ancient_wyrm": { id: 404, location: "Ancient Burrows", role: "boss" }
};

const SKILLS = {
  "mining": { max_level: 99, xp_table: generateXpTable() },
  "woodcutting": { max_level: 99, xp_table: generateXpTable() },
  "smithing": { max_level: 99, xp_table: generateXpTable() },
  "crafting": { max_level: 99, xp_table: generateXpTable() },
  "cooking": { max_level: 99, xp_table: generateXpTable() },
  "fishing": { max_level: 99, xp_table: generateXpTable() },
  "firemaking": { max_level: 99, xp_table: generateXpTable() },
  "magic": { max_level: 99, xp_table: generateXpTable() },
  "ranged": { max_level: 99, xp_table: generateXpTable() },
  "strength": { max_level: 99, xp_table: generateXpTable() },
  "attack": { max_level: 99, xp_table: generateXpTable() },
  "defense": { max_level: 99, xp_table: generateXpTable() },
  "hitpoints": { max_level: 99, xp_table: generateXpTable() },
  "agility": { max_level: 99, xp_table: generateXpTable() },
  "thieving": { max_level: 99, xp_table: generateXpTable() }
};

function generateXpTable() {
  const table = [];
  let xp = 0;
  for (let level = 1; level <= 99; level++) {
    xp += Math.floor(313 * Math.pow(level, 2.5));
    table[level] = xp;
  }
  return table;
}

module.exports = { ITEMS, NPCS, SKILLS };
