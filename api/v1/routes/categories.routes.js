const { Router } = require('express');
const router = Router();
const CategoryController = require('../../../controllers/categoryController');


router.get('/', CategoryController.getAllCategories);
router.get('/:categoryId', CategoryController.getCategory);
router.post('/', CategoryController.createCategory);
router.put('/:categoryId', CategoryController.updateCategory);
router.delete('/:categoryId', CategoryController.deleteCategory);

module.exports = router;