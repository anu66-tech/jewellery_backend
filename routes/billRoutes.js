// routes/billRoutes.js
import express from 'express';
import { createEstimation, finalizeBill, getBills } from '../controllers/billController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();

router.post('/estimate', protect, createEstimation);
router.post('/finalize/:id', protect, finalizeBill);
router.get('/', protect, getBills);

export default router;
