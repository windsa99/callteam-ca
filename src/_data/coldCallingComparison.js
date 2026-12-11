const practiceCalls = require("./coldCallPracticeDemos.json");

const practiceId = "appointment-setting";
const humanTurns = practiceCalls.find((call) => call.id === practiceId).turns.slice(2);
const aiReplies = [
  "Which part is holding up those orders?",
  "Would ten minutes with a parts specialist help you check which seal would fit?",
  "Would Tuesday at ten Mountain or Wednesday at two Mountain work?"
];

if (humanTurns.filter((turn) => turn.speaker === "Caller").length !== aiReplies.length) {
  throw new Error("The practice excerpt and AI reply slots must match");
}

let replyIndex = 0;
const aiTurns = humanTurns.map((turn) => {
  if (turn.speaker !== "Caller") return turn;
  return { speaker: "AI voice agent", line: aiReplies[replyIndex++] };
});

module.exports = {
  practiceId,
  humanTurns,
  aiTurns,
  humanHandoff: [
    { label: "Buyer’s reason", value: "Two orders waited for a pump seal this month." },
    { label: "Meeting", value: "Tuesday at 10 a.m. Mountain. The buyer will bring the part number." },
    { label: "Owner", value: "Parts specialist. Check which seal fits." }
  ],
  aiHandoff: [
    { label: "Buyer’s reason", value: "The same pump seal delayed two orders this month." },
    { label: "Meeting", value: "Tuesday at 10 a.m. Mountain. Confirm seal fit once the buyer shares the part number." },
    { label: "Owner", value: "Parts specialist." }
  ],
  checks: [
    "Record the part and how many orders were delayed.",
    "Confirm the meeting time and time zone with the buyer.",
    "Record that the buyer will bring the part number.",
    "Assign the seal-fit review to the parts specialist."
  ]
};
