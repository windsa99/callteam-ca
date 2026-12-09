const { downloadPath } = require('../_data/appointmentOutcomes');

function escapeCsv(value) {
  return '"' + String(value).replaceAll('"', '""') + '"';
}

module.exports = class {
  data() {
    return {
      permalink: downloadPath,
      eleventyExcludeFromCollections: true,
    };
  }

  render({ appointmentOutcomes: report, site }) {
    const header = [
      'campaign', 'booking_window_start', 'snapshot_cutoff', 'booked_meetings',
      'confirmed_held_meetings', 'confirmed_share_percent', 'sales_accepted_status',
      'opportunity_status', 'counting_note', 'source_url',
    ];
    const rows = report.snapshots.map(snapshot => [
      report.campaign, report.start, snapshot.cutoff, snapshot.booked,
      snapshot.held, snapshot.confirmedShare, report.unlinkedStatus,
      report.unlinkedStatus, report.countNote, site.url + snapshot.source,
    ]);

    return [header, ...rows].map(row => row.map(escapeCsv).join(',')).join('\r\n') + '\r\n';
  }
};
