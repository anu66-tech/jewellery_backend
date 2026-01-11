// models/Order.js
import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  productType: String,
  requiredWeight: Number,
  remarks: String,
  refImage: String,
  orderDate: { type: Date, default: Date.now },
  dueDate: Date,
  status: { type: String, enum: ['pending', 'inprogress', 'completed', 'delivered'], default: 'pending' },
  advanceAmount: { type: Number, default: 0 },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
