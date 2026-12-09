/**
 * RuneScape: Dragonwilds Quick Reference Tools
 * 
 * For the full guide and more tools, visit:
 * https://dragonwildsguide.com
 */

const { ITEMS, NPCS, SKILLS } = require('./data.js');

function getItem(itemId) {
  return ITEMS[itemId] || null;
}

function getNpc(npcId) {
  return NPCS[npcId] || null;
}

function getSkillData(skillName) {
  return SKILLS[skillName] || null;
}

function getXpForLevel(level) {
  if (!SKILLS.mining || !SKILLS.mining.xp_table) return -1;
  return SKILLS.mining.xp_table[level] || -1;
}

module.exports = {
  ITEMS,
  NPCS,
  SKILLS,
  getItem,
  getNpc,
  getSkillData,
  getXpForLevel
};
