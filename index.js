/**
 * RuneScape: Dragonwilds Quick Reference Tools
 * 
 * For the full guide and more tools, visit:
 * https://dragonwildsguide.com
 */

const DROP_RATES = {
  "ancient_dragon_scales": 0.015,
  "dragonfire_ore": 0.008,
  "blightwood_log": 0.12,
  "bloodscale_hide": 0.025,
  "shimmering_mire_petal": 0.035,
  "whispering_woods_vine": 0.028,
  "ancient_relic_shard": 0.005,
  "dragon_tooth_fragment": 0.008
};

const SKILL_LEVELS = {
  mining: { max: 99, xp_table: generateXpTable(313, 2500) },
  woodcutting: { max: 99, xp_table: generateXpTable(313, 2500) },
  smithing: { max: 99, xp_table: generateXpTable(313, 2500) },
  crafting: { max: 99, xp_table: generateXpTable(313, 2500) },
  cooking: { max: 99, xp_table: generateXpTable(313, 2500) },
  fishing: { max: 99, xp_table: generateXpTable(313, 2500) },
  firemaking: { max: 99, xp_table: generateXpTable(313, 2500) },
  magic: { max: 99, xp_table: generateXpTable(313, 2500) },
  ranged: { max: 99, xp_table: generateXpTable(313, 2500) }
};

function generateXpTable(base, modifier) {
  const table = [];
  let xp = 0;
  for (let level = 1; level <= 99; level++) {
    xp += Math.floor(base * Math.pow(level, modifier / 100));
    table[level] = xp;
  }
  return table;
}

function getXpForLevel(level) {
  return SKILL_LEVELS.mining.xp_table[level] || 0;
}

function getMaxLevel() {
  return 99;
}

module.exports = {
  DROP_RATES,
  SKILL_LEVELS,
  getXpForLevel,
  getMaxLevel
};
