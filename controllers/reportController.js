// controllers/reportController.js
import asyncHandler from 'express-async-handler';
import Stock from '../models/Stock.js';
import Bill from '../models/Bill.js';
import Customer from '../models/Customer.js';
import Ledger from '../models/Ledger.js';

// Stock report
export const stockReport = asyncHandler(async (req, res) => {
  const stocks = await Stock.find().populate('product supplier');
  res.json(stocks);
});

// sales report by date range
export const salesReport = asyncHandler(async (req, res) => {
  const { from, to } = req.query;
  const f = from ? new Date(from) : new Date('1970-01-01');
  const t = to ? new Date(to) : new Date();
  const bills = await Bill.find({ createdAt: { $gte: f, $lte: t } }).populate('customer items.product');
  res.json(bills);
});

// GST summary (simple)
export const gstReport = asyncHandler(async (req, res) => {
  const { from, to } = req.query;
  const f = from ? new Date(from) : new Date('1970-01-01');
  const t = to ? new Date(to) : new Date();
  const bills = await Bill.find({ createdAt: { $gte: f, $lte: t } });
  const totalGST = bills.reduce((sum, b) => sum + (b.gstTotal || 0), 0);
  res.json({ totalGST, count: bills.length });
});
