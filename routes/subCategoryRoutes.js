// routes/subCategoryRoutes.js
import express from 'express';
import {
  createSubCategory,
  getSubCategories,
  getSubCategory,
  updateSubCategory,
  deleteSubCategory
} from '../controllers/subCategoryController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createSubCategory);
router.get('/', protect, getSubCategories);
router.get('/:id', protect, getSubCategory);
router.put('/:id', protect, updateSubCategory);
router.delete('/:id', protect, deleteSubCategory);

export default router;
