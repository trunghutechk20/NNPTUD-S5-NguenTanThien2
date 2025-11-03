const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/category.controller');

// POST /categories
router.post('/', ctrl.createCategory);

// GET /categories
router.get('/', ctrl.getCategories);

// GET /categories/:id
router.get('/:id', ctrl.getCategory);

// PUT /categories/:id
router.put('/:id', ctrl.updateCategory);

// DELETE /categories/:id  (soft delete)
router.delete('/:id', ctrl.softDeleteCategory);

module.exports = router;
