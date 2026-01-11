// models/Bill.js
import mongoose from 'mongoose';

const billItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  stock: { type: mongoose.Schema.Types.ObjectId, ref: 'Stock' },
  quantity: Number,
  grossWeight: Number,
  netWeight: Number,
  pricePerGram: Number,
  makingCharges: Number,
  gstPercent: Number,
  total: Number
});

const billSchema = new mongoose.Schema({
  billNumber: { type: String, unique: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  items: [billItemSchema],
  totalAmount: Number,
  gstTotal: Number,
  grandTotal: Number,
  paymentType: { type: String, enum: ['cash', 'gold'], default: 'cash' },
  advanceApplied: { type: Number, default: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Bill', billSchema);
