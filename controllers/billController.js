// controllers/billController.js
import asyncHandler from 'express-async-handler';
import Bill from '../models/Bill.js';
import Stock from '../models/Stock.js';
import Ledger from '../models/Ledger.js';
import Customer from '../models/Customer.js';
import Product from '../models/Product.js';

// helper for bill numbers (simple incremental)
const generateBillNumber = async () => {
  const now = Date.now().toString().slice(-6);
  return `B${now}`;
};

export const createEstimation = asyncHandler(async (req, res) => {
  // Create estimation but mark as not final (you can add a flag if needed)
  const { customerId, items } = req.body;
  const bill = await Bill.create({
    billNumber: await generateBillNumber(),
    customer: customerId,
    items,
    totalAmount: 0,
    gstTotal: 0,
    grandTotal: 0,
    createdBy: req.user._id
  });
  res.status(201).json(bill);
});

export const finalizeBill = asyncHandler(async (req, res) => {
  // items: for each item, deduce stock, compute totals
  const { id } = req.params; // estimation/bill id
  const bill = await Bill.findById(id).populate('items.product items.stock customer');
  if (!bill) { res.status(404); throw new Error('Bill not found'); }

  let totalAmount = 0;
  let gstTotal = 0;

  for (const it of bill.items) {
    const stock = await Stock.findById(it.stock);
    if (!stock) { res.status(400); throw new Error('Stock missing for an item'); }
    if (stock.availableQty < it.quantity) { res.status(400); throw new Error('Insufficient stock'); }
    stock.availableQty -= it.quantity;
    await stock.save();

    // compute price (simplified): netWeight * pricePerGram + making + GST
    const product = await Product.findById(it.product);
    const weight = it.netWeight || product.netWeight || 0;
    const pricePerGram = it.pricePerGram || product.pricePerGram || 0;
    const base = weight * pricePerGram * it.quantity;
    const making = it.makingCharges || 0;
    const itemTotalBeforeGst = base + making;
    const gst = itemTotalBeforeGst * ((it.gstPercent || 0) / 100);
    const itemTotal = itemTotalBeforeGst + gst;

    it.total = itemTotal;
    totalAmount += itemTotalBeforeGst;
    gstTotal += gst;
  }

  bill.totalAmount = totalAmount;
  bill.gstTotal = gstTotal;
  bill.grandTotal = totalAmount + gstTotal - (bill.advanceApplied || 0);

  // update ledger for payment type if payment is immediate
  if (bill.paymentType === 'cash') {
    await Ledger.create({ type: 'cash', inflow: bill.grandTotal, balance: bill.grandTotal, reference: bill._id });
  } else if (bill.paymentType === 'gold') {
    await Ledger.create({ type: 'gold', inflow: bill.grandTotal, balance: bill.grandTotal, reference: bill._id });
  }

  await bill.save();
  res.json(bill);
});

export const getBills = asyncHandler(async (req, res) => {
  const bills = await Bill.find().populate('customer items.product createdBy');
  res.json(bills);
});
