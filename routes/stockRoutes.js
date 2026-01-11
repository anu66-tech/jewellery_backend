// routes/stockRoutes.js
import express from 'express';
import { addStock, getStock, updateStockQty } from '../controllers/stockController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();

router.route('/')
  .post(protect, addStock)
  .get(protect, getStock);

router.put('/:id', protect, updateStockQty);

export default router;
