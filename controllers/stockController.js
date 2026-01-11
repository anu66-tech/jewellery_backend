// controllers/stockController.js
import asyncHandler from 'express-async-handler';
import Stock from '../models/Stock.js';
import Product from '../models/Product.js';
import Supplier from '../models/Supplier.js';

export const addStock = asyncHandler(async (req, res) => {
  const { productId, supplierId, quantity, purchaseRate } = req.body;
  const product = await Product.findById(productId);
  if (!product) { res.status(404); throw new Error('Product not found'); }

  const stock = await Stock.create({
    product: productId,
    supplier: supplierId,
    quantity,
    availableQty: quantity,
    addedBy: req.user._id,
    purchaseRate
  });

  res.status(201).json(stock);
});

export const getStock = asyncHandler(async (req, res) => {
  const stocks = await Stock.find().populate('product supplier addedBy');
  res.json(stocks);
});

// manual stock verification and adjustments (discrepancy)
export const updateStockQty = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { availableQty } = req.body;
  const stock = await Stock.findById(id);
  if (!stock) { res.status(404); throw new Error('Stock not found'); }
  stock.availableQty = availableQty;
  await stock.save();
  res.json(stock);
});
