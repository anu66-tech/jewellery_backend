// models/Ledger.js
import mongoose from 'mongoose';

const ledgerSchema = new mongoose.Schema({
  type: { type: String, enum: ['cash', 'gold'], required: true },
  inflow: { type: Number, default: 0 }, // for cash: amount; for gold: grams
  outflow: { type: Number, default: 0 },
  balance: { type: Number, default: 0 },
  reference: String, // bill id / expense id
  date: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Ledger', ledgerSchema);
