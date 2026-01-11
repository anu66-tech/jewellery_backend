// controllers/expenseController.js
import asyncHandler from 'express-async-handler';
import Expense from '../models/Expense.js';
import Ledger from '../models/Ledger.js';

export const createExpense = asyncHandler(async (req, res) => {
  const { type, amount, paymentMode, note } = req.body;
  const expense = await Expense.create({ type, amount, paymentMode, note, createdBy: req.user._id });

  // update ledger
  if (paymentMode === 'cash') {
    await Ledger.create({ type: 'cash', outflow: amount, reference: expense._id });
  } else if (paymentMode === 'gold') {
    await Ledger.create({ type: 'gold', outflow: amount, reference: expense._id });
  }
  res.status(201).json(expense);
});

export const getExpenses = asyncHandler(async (req, res) => {
  const expenses = await Expense.find().populate('createdBy');
  res.json(expenses);
});
