# RuneScape: Dragonwilds Tools

A comprehensive set of reference tools and calculators for RuneScape: Dragonwilds (NSFW adult game).

## Features

- **Drop Rate Calculator**: Look up drop rates for all items in the game
- **XP Table Calculator**: Calculate XP requirements for any skill level
- **Item Database**: Complete item database with locations and drop sources

## Links

- **Full Guide & More Tools**: [https://dragonwildsguide.com](https://dragonwildsguide.com)
- **Skilling Guide**: [https://dragonwildsguide.com/skill-training-guide](https://dragonwildsguide.com/skill-training-guide)

## Installation

```bash
npm install runescape-dragonwilds-tools
```

## Usage

```javascript
const { DROP_RATES, SKILL_LEVELS, getXpForLevel } = require('runescape-dragonwilds-tools');

// Get drop rate for an item
const scaleRate = DROP_RATES.ancient_dragon_scales;

// Get XP for level 99 mining
const mining99 = getXpForLevel(99);
```

## Contributing

Contributions are welcome! Please open an issue or pull request.

## License

MIT
