// The About and Pricing cards cite the same independently published CSN review.
const perryReview = 'https://clutch.co/profile/callteam#review-515756';

function clientResults(page, anchor, name, rows) {
  return {
    '@type': 'ItemList', '@id': page + '#' + anchor, name,
    numberOfItems: rows.length,
    itemListElement: rows.map((row, i) => {
      const csn = row.slug === 'csn-collision-repair-client-acquisition';
      const client = csn ? 'CSN Fort Saskatchewan' : row.client;
      const result = csn ? row.results.join(', ')
        : row.industry === 'auctions' ? row.results[0] + '. Separately, ' + row.results[1] + ' in six months'
        : row.results.join(', ') + ' · ' + row.period;
      return {
        '@type': 'ListItem', position: i + 1,
        name: client, description: result, url: row.url,
        item: {
          '@type': 'Article', '@id': row.url + '#article', url: row.url,
          about: { '@type': 'Organization', name: client },
          ...(csn ? { citation: perryReview } : {})
        }
      };
    })
  };
}

module.exports = { perryReview, clientResults };
