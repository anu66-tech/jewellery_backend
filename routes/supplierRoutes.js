// routes/supplierRoutes.js
import express from 'express';
import { createSupplier, getSuppliers, updateSupplier, deleteSupplier } from '../controllers/supplierController.js';
import { protect } from '../middleware/authMiddleware.js';
import { allowRoles } from '../middleware/roleMiddleware.js';
const router = express.Router();

router.route('/')
  .post(protect, allowRoles('admin','supervisor'), createSupplier)
  .get(protect, getSuppliers);

router.route('/:id')
  .put(protect, allowRoles('admin','supervisor'), updateSupplier)
  .delete(protect, allowRoles('admin'), deleteSupplier);

export default router;