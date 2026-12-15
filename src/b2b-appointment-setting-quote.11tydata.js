const placements = require('./_data/quotePlacements.json');

module.exports = {
  quoteSources: Object.entries(placements).map(([path, { id, name, placement }]) =>
    ({ path, id, name, placement }))
};
