// routes/productRoutes.js
import express from 'express';
import { createProduct, getProducts, updateProduct } from '../controllers/productController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();

router.route('/')
  .post(protect, createProduct)
  .get(protect, getProducts);

router.put('/:id', protect, updateProduct);

export default router;
