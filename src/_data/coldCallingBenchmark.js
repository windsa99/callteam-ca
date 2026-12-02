const fs = require("fs");
const path = require("path");

const csv = fs.readFileSync(path.join(__dirname, "../assets/downloads/2027-cold-calling-benchmark-data.csv"), "utf8");
const counts = Object.fromEntries(csv.split(/\r?\n/).filter(line => line.startsWith("Call funnel,")).map(line => {
  const [, name, value] = line.split(",");
  return [name, Number(value)];
}));

const fields = [
  { key: "Dials", label: "Outbound dials", hint: "Count every attempt, including redials." },
  { key: "Connects", label: "Dialer connects", hint: "Calls your dialer recorded as answered." },
  { key: "Conversations", label: "Conversations", hint: "Connects your team logged as a conversation." },
  { key: "Meetings", label: "Calls marked booked", hint: "Calls where a rep recorded a meeting booking." }
];

const metrics = [
  { label: "Dialer connect rate", numerator: "Connects", denominator: "Dials", scale: 100, suffix: "%", formula: "Connects ÷ dials × 100" },
  { label: "Conversations per 100 dials", numerator: "Conversations", denominator: "Dials", scale: 100, formula: "Conversations ÷ dials × 100" },
  { label: "Conversations that booked", numerator: "Meetings", denominator: "Conversations", scale: 100, suffix: "%", formula: "Booking calls ÷ conversations × 100" },
  { label: "Bookings per 1,000 dials", numerator: "Meetings", denominator: "Dials", scale: 1000, formula: "Booking calls ÷ dials × 1,000" },
  { label: "Dials per booking", numerator: "Dials", denominator: "Meetings", scale: 1, formula: "Dials ÷ booking calls" }
];

for (const field of fields) {
  if (!Number.isSafeInteger(counts[field.key]) || counts[field.key] <= 0) {
    throw new Error("Missing or invalid CallTeam benchmark count for " + field.key);
  }
  field.count = counts[field.key].toLocaleString("en-CA");
}

for (const metric of metrics) {
  const value = counts[metric.numerator] / counts[metric.denominator] * metric.scale;
  metric.reference = value.toFixed(2) + (metric.suffix || "");
}

module.exports = { fields, metrics, counts };
