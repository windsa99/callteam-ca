const snapshots = [
  {
    cutoff: '2026-11-30',
    booked: 30,
    held: 14,
    source: '/resources/canadian-b2b-cold-calling-report/#meetings',
  },
  {
    cutoff: '2026-12-03',
    booked: 35,
    held: 14,
    source: '/resources/how-to-book-b2b-appointments-canada/#measurement',
  },
].map(snapshot => ({
  ...snapshot,
  confirmedShare: (100 * snapshot.held / snapshot.booked).toFixed(1),
}));

module.exports = {
  campaign: 'One Alberta commercial vehicle repair campaign',
  start: '2026-11-02',
  snapshots,
  latest: snapshots[snapshots.length - 1],
  downloadPath: '/assets/downloads/2027-b2b-appointment-setting-outcomes.csv',
  unlinkedStatus: 'Not linked to meeting records',
  countNote: 'Cumulative snapshots of the same campaign, including inbound bookings. Attendance includes only meetings confirmed held by the cutoff.',
};
