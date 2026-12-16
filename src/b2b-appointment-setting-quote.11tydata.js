const placements = require('./_data/quotePlacements.json');
const inline = require('./_data/quoteLinkSources.json');

// Keep the original 23 codes valid. One page can also have multiple named links.
const quoteSources = [
  ...Object.entries(placements).map(([path, { id, name, placement }]) =>
    ({ path, id, name, placement })),
  ...Object.entries(inline).flatMap(([path, { name, links }]) =>
    links.map(({id, placement}) => ({ path, id, name, placement })))
];
const ids = new Set();
for (const { id, name, placement } of quoteSources) {
  if (!/^[a-z0-9-]+$/.test(id) || ids.has(id) || !name || !placement)
    throw new Error('Invalid or duplicate written quote placement: ' + id);
  ids.add(id);
}
module.exports = { quoteSources };
