(() => {
  const planner = document.querySelector("[data-us-plan]");
  if (!planner) return;
  const target = planner.querySelector("input");
  const answer = planner.querySelector("output");
  const dials = Number(planner.dataset.dials);
  const bookings = Number(planner.dataset.bookings);
  function estimate() {
    const n = target.valueAsNumber;
    if (!Number.isInteger(n) || !target.validity.valid) {
      answer.textContent = "Enter a whole number from 1 to 1,000.";
      return;
    }
    const calls = Math.ceil(n * dials / bookings);
    answer.textContent = calls.toLocaleString("en-US") + " dials for " + n.toLocaleString("en-US") + (n === 1 ? " booking." : " bookings.");
  }
  target.addEventListener("input", estimate);
  planner.hidden = false;
})();
