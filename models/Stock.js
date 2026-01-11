// models/Stock.js
import mongoose from 'mongoose';

const stockSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  supplier: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier' },
  quantity: { type: Number, default: 1 },
  availableQty: { type: Number, default: 1 },
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  purchaseRate: { type: Number, default: 0 },
  purchaseDate: { type: Date, default: Date.now },
  qrCode: { type: String }
}, { timestamps: true });

export default mongoose.model('Stock', stockSchema);
