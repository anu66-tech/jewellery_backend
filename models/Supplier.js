// models/Supplier.js
import mongoose from 'mongoose';

const supplierSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: String,
  address: String,
  gstin: String
}, { timestamps: true });

export default mongoose.model('Supplier', supplierSchema);
