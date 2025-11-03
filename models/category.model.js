const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  customId: { type: Number, unique: true, index: true },
  name: { type: String, required: true, trim: true },
  isDelete: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Category', CategorySchema);
