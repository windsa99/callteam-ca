const samples = require('./_data/feeSamples');
const cell = s => /[",\r\n]/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;
module.exports = class FeeSamples {
  data() {
    return {
      samples: Object.values(samples),
      pagination: {data: 'samples', size: 1, alias: 'sample'},
      permalink: data => data.sample.path,
      eleventyExcludeFromCollections: true, layout: false
    };
  }
  render({sample}) {
    return [sample.headings, ...sample.rows].map(row => row.map(cell).join(',')).join('\r\n') + '\r\n';
  }
};
