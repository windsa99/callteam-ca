(() => {
  const form = document.getElementById("benchmark-form");
  if (!form) return;

  const inputs = Array.from(form.querySelectorAll("[data-count]"));
  const rows = document.querySelectorAll(".benchmark-results tr[data-numerator]");
  const status = document.getElementById("benchmark-status");
  const error = document.getElementById("benchmark-error");
  const formatter = new Intl.NumberFormat("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const labels = inputs.map(input => input.labels[0].textContent);
  const initialStatus = status.textContent;
  const volume = document.getElementById("benchmark-volume");
  const reference = JSON.parse(volume.dataset.baseline);
  const volumeSummary = volume.querySelector("[data-volume-summary]");
  const volumeFormat = new Intl.NumberFormat("en-CA", { maximumFractionDigits: 1 });

  function clearResults() {
    for (const row of rows) row.querySelector("[data-result]").textContent = "—";
    for (const input of inputs) input.removeAttribute("aria-invalid");
    volume.hidden = true;
    error.textContent = "";
    status.textContent = initialStatus;
  }

  function showError(input, message, focusError) {
    input.setAttribute("aria-invalid", "true");
    error.textContent = message;
    if (focusError) input.focus();
  }

  function compare(isExample, focusError = false) {
    clearResults();
    const counts = {};
    for (const [index, input] of inputs.entries()) {
      const raw = input.value.trim();
      const count = Number(raw.replace(/,/g, ""));
      if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw) || !Number.isSafeInteger(count)) {
        showError(input, "Enter a whole number for “" + labels[index] + "”.", focusError);
        return;
      }
      if (index === 0 && count === 0) {
        showError(input, "Enter at least one outbound dial.", focusError);
        return;
      }
      if (index > 0 && count > counts[inputs[index - 1].dataset.count]) {
        showError(input, labels[index] + " cannot exceed " + labels[index - 1].toLowerCase() + ".", focusError);
        return;
      }
      counts[input.dataset.count] = count;
    }

    for (const row of rows) {
      const { numerator, denominator, scale, suffix } = row.dataset;
      const result = counts[denominator] === 0
        ? (denominator === "Conversations" ? "No conversations" : "No bookings")
        : formatter.format(counts[numerator] / counts[denominator] * Number(scale)) + suffix;
      row.querySelector("[data-result]").textContent = result;
    }
    function comparableCount(key) {
      const value = counts.Dials * (reference[key] / reference.Dials);
      return value < 1 ? value.toFixed(2) : volumeFormat.format(value);
    }
    volumeSummary.textContent = "Across " + counts.Dials.toLocaleString("en-CA") +
      (counts.Dials === 1 ? " dial" : " dials") + ", the study rates work out to about " +
      comparableCount("Connects") + " connects, " + comparableCount("Conversations") +
      " conversations and " + comparableCount("Meetings") + " booking calls.";
    volume.hidden = false;
    const prefix = isExample ? "Example campaign" : "Your campaign";
    status.textContent = prefix + " · " + counts.Dials.toLocaleString("en-CA") + " dials and " + counts.Meetings.toLocaleString("en-CA") + (counts.Meetings === 1 ? " booking." : " bookings.");
  }

  form.addEventListener("input", () => {
    if (inputs.every(input => input.value.trim() !== "")) compare(false);
    else clearResults();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    compare(false, true);
  });
  document.getElementById("benchmark-example").addEventListener("click", () => {
    const example = { Dials: 1000, Connects: 150, Conversations: 40, Meetings: 8 };
    for (const input of inputs) input.value = example[input.dataset.count];
    compare(true);
  });
  form.hidden = false;
})();
