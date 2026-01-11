// routes/reportRoutes.js
import express from 'express';
import { stockReport, salesReport, gstReport } from '../controllers/reportController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/stock', protect, stockReport);
router.get('/sales', protect, salesReport);
router.get('/gst', protect, gstReport);

export default router;
