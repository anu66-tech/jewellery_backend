// models/Customer.js
import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: String,
  city: String,
  gstin: String,
  advances: [{ amount: Number, date: Date, ref: String }]
}, { timestamps: true });

export default mongoose.model('Customer', customerSchema);
