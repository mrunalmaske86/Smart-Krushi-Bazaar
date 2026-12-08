const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Farmer routes
router.get('/farmer', productController.getFarmerDashboard);
router.post('/farmer/product', productController.upload.single('image'), productController.addProduct);
router.get('/farmer/product/:id/edit', productController.getEditProduct);
router.put('/farmer/product/:id', productController.upload.single('image'), productController.updateProduct);
router.delete('/farmer/product/:id', productController.deleteProduct);

// Farmer offer routes
router.put('/farmer/offer/:id/accept', productController.acceptOffer);
router.put('/farmer/offer/:id/reject', productController.rejectOffer);

// Buyer routes
router.get('/buyer', productController.getBuyerDashboard);
router.post('/buyer/offer/:id', productController.makeOffer);

// Offer delete route for both farmer and buyer
router.delete('/offer/:id', productController.deleteOffer);

module.exports = router;
