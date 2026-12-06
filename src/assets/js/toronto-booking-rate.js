(() => {
  const attempts = document.getElementById('tlg-calls');
  const bookings = document.getElementById('tlg-booked');
  const output = document.getElementById('tlg-rate');
  if (!attempts || !bookings || !output) return;

  const format = new Intl.NumberFormat('en-CA', { maximumFractionDigits: 2 });
  function update() {
    const calls = attempts.valueAsNumber;
    const booked = bookings.valueAsNumber;
    if (![calls, booked].every(value => Number.isSafeInteger(value) && value >= 0)) {
      output.textContent = 'Enter a whole number of zero or more in each field.';
    } else if (booked > calls) {
      output.textContent = 'Outbound bookings cannot exceed outbound attempts.';
    } else if (calls === 0) {
      output.textContent = 'Enter at least one outbound attempt to calculate a rate.';
    } else if (booked === 0) {
      output.textContent = '0% booking rate. Attempts per booking is available after the first booking.';
    } else {
      const perBooking = calls / booked;
      const percentage = booked / calls * 100;
      const rate = percentage < 0.01 ? 'Below 0.01%' : format.format(percentage) + '%';
      output.textContent = format.format(perBooking) + (perBooking === 1 ? ' attempt' : ' attempts') +
        ' per booking · ' + rate + ' booking rate';
    }
  }
  attempts.addEventListener('input', update);
  bookings.addEventListener('input', update);
  update();
})();
