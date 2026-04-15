const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.getProducts);
router.get('/categories', productController.getCategories);
router.get('/stats', productController.getStats);
router.get('/home-data', productController.getHomeData); 
router.post('/', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);
router.get('/slug/:slug', productController.getProductBySlug);
router.get('/:id', productController.getProductById); 

module.exports = router;
