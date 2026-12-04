const fs = require("node:fs");
const path = require("node:path");
const checker = require("../assets/js/lead-list-model");
const csv = fs.readFileSync(path.join(__dirname, "../assets/downloads/lead-list-checker-sample.csv"), "utf8");
const {headers, rows} = checker.parse(csv);
const sample = checker.audit(rows, checker.mapHeaders(headers));

module.exports = {
  csv, sample,
  legend: checker.queues.map((name, i) => ({ name, count: sample.counts[i], percent: sample.counts[i] / sample.total * 100 }))
};
