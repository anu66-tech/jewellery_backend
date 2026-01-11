// models/Product.js
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  subCategory: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  name: { type: String, required: true },
  touch: { type: Number, default: 0 }, // product touch
  grossWeight: { type: Number, required: true },
  stoneWeight: { type: Number, default: 0 },
  netWeight: { type: Number }, // gross - stone
  purity: { type: Number }, // computed
  supplierWastage: { type: Number, default: 0 },
  profitPercent: { type: Number, default: 0 },
  huid: { type: String },
  hsn: { type: String },
  makingChargeType: { type: String, enum: ['perGram', 'perPiece'], default: 'perGram' },
  pricePerGram: { type: Number, default: 0 }, // optional
  finalBillPurity: { type: Number },
  qrCodeData: { type: String },
  uid: { type: String } // internal id
}, { timestamps: true });

productSchema.pre('save', function(next) {
  // auto-calc netWeight and purity when relevant fields present
  if (this.grossWeight != null) {
    this.netWeight = (this.grossWeight || 0) - (this.stoneWeight || 0);
  }
  if (this.netWeight != null && this.touch != null) {
    this.purity = (this.netWeight * this.touch) / 100;
  }
  if (this.netWeight != null && this.supplierWastage != null) {
    this.finalBillPurity = (this.netWeight * this.supplierWastage) / 100;
  }
  next();
});

export default mongoose.model('Product', productSchema);
