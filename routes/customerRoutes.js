// routes/customerRoutes.js
import express from 'express';
import { createCustomer, getCustomers, updateCustomer } from '../controllers/customerController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();

router.route('/')
  .post(protect, createCustomer)
  .get(protect, getCustomers);

router.put('/:id', protect, updateCustomer);

export default router;
