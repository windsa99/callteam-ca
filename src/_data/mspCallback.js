const { situations, makePlan } = require('../assets/js/msp-callback-planner');
module.exports = {
  situations: Object.entries(situations).map(([value, item]) => ({ value, label: item.quote })),
  initial: makePlan('provider', 'none', '', '', '')
};
