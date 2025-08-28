const express = require('express');
const AuthCheck = require('../middleware/AuthCheck');
const productController = require('../controller/productController');
const router=express.Router();




router.post('/product/create',AuthCheck,productController.createProduct)
router.get('/product/allproducts',AuthCheck,productController.getAllProducts)
router.get('/product/singleproduct/:id',AuthCheck,productController.getSingleProduct)
router.post('/product/update/:id',AuthCheck,productController.updateProduct)
router.delete('/product/delete/:id',AuthCheck,productController.deleteProduct)


module.exports=router;