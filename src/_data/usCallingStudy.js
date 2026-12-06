const fs = require("node:fs");
const path = require("node:path");
const { counts } = require("./coldCallingBenchmark");

const source = "../assets/downloads/2027-cold-calling-benchmark-data.csv";
const lines = fs.readFileSync(path.join(__dirname, source), "utf8").trim().split(/\r?\n/);
const grouped = new Map();
for (const line of lines.filter(line => line.startsWith("Week starting "))) {
  const [section, metric, raw] = line.split(",");
  const day = section.slice("Week starting ".length);
  const bucket = grouped.get(day) || {};
  if (metric in bucket || !/^\d+$/.test(raw)) throw new Error("Invalid weekly benchmark row: " + line);
  bucket[metric] = Number(raw);
  grouped.set(day, bucket);
}
const rows = Array.from(grouped).sort(([a], [b]) => a.localeCompare(b));
for (const [metric, count] of Object.entries(counts)) {
  const sum = rows.reduce((total, [, week]) => total + week[metric], 0);
  if (sum !== count) throw new Error("Weekly totals disagree with the call funnel: " + metric);
}
const fmt = n => n.toLocaleString("en-US");
const weeks = rows.map(([date, week]) => ({
  date,
  label: new Date(date + "T12:00:00Z").toLocaleDateString("en-US", {month: "short", day: "numeric", timeZone: "UTC"}),
  dials: fmt(week.Dials), conversations: fmt(week.Conversations), bookings: fmt(week.Meetings),
  perBooking: week.Meetings ? Math.round(week.Dials / week.Meetings) : null,
}));
module.exports = {
  weeks, counts, totals: Object.fromEntries(Object.entries(counts).map(([k,v]) => [k,fmt(v)])),
  peakWeeklyBookings: Math.max(...rows.map(([, week]) => week.Meetings)),
  perBooking: Math.round(counts.Dials / counts.Meetings),
  perThousand: (1000 * counts.Meetings / counts.Dials).toFixed(2),
  dialRate: (100 * counts.Meetings / counts.Dials).toFixed(2),
  conversationRate: (100 * counts.Meetings / counts.Conversations).toFixed(2),
  defaultPlan: fmt(Math.ceil(5 * counts.Dials / counts.Meetings)),
};
