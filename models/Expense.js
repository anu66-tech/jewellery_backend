// models/Expense.js
import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
  type: { type: String, required: true }, // rent, salary etc
  amount: { type: Number, required: true },
  paymentMode: { type: String, enum: ['cash', 'bank', 'gold'], default: 'cash' },
  date: { type: Date, default: Date.now },
  note: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Expense', expenseSchema);
