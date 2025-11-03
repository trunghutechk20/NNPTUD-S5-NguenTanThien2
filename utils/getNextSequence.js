const Counter = require('../models/counter.model');
async function getNextSequence(name) {
  const doc = await Counter.findByIdAndUpdate(name, { $inc: { seq: 1 } }, { new: true, upsert: true });
  return doc.seq;
}
module.exports = { getNextSequence };
