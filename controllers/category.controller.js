const Category = require('../models/category.model');
const { getNextSequence } = require('../utils/getNextSequence');

// Create category
async function createCategory(req, res) {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });

    const customId = await getNextSequence('categories');
    const cat = await Category.create({ customId, name });
    return res.status(201).json(cat);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

// Get all categories (excluding soft deleted)
async function getCategories(req, res) {
  try {
    const cats = await Category.find({ isDelete: false }).sort({ customId: 1 });
    return res.json(cats);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

// Get category by id (customId or mongodb _id)
async function getCategory(req, res) {
  try {
    const { id } = req.params;
    let cat = null;
    if (/^[0-9]+$/.test(id)) {
      cat = await Category.findOne({ customId: Number(id), isDelete: false });
    } else {
      cat = await Category.findOne({ _id: id, isDelete: false });
    }
    if (!cat) return res.status(404).json({ message: 'Category not found' });
    return res.json(cat);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

// Update category
async function updateCategory(req, res) {
  try {
    const { id } = req.params;
    const { name } = req.body;
    let query = {};
    if (/^[0-9]+$/.test(id)) query.customId = Number(id);
    else query._id = id;

    const updated = await Category.findOneAndUpdate({ ...query, isDelete: false }, { $set: { name } }, { new: true });
    if (!updated) return res.status(404).json({ message: 'Category not found or deleted' });
    return res.json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

// Soft-delete category (set isDelete: true)
async function softDeleteCategory(req, res) {
  try {
    const { id } = req.params;
    let query = {};
    if (/^[0-9]+$/.test(id)) query.customId = Number(id);
    else query._id = id;

    const deleted = await Category.findOneAndUpdate(query, { $set: { isDelete: true } }, { new: true });
    if (!deleted) return res.status(404).json({ message: 'Category not found' });
    return res.json({ message: 'Category soft-deleted', category: deleted });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

module.exports = {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  softDeleteCategory
};
