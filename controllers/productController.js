// controllers/productController.js
import asyncHandler from 'express-async-handler';
import Product from '../models/Product.js';
import QRCode from 'qrcode';

export const createProduct = asyncHandler(async (req, res) => {
  const payload = req.body;
  const product = new Product(payload);
  await product.save();
  // generate QR data string
  const qrPayload = {
    id: product._id.toString(),
    name: product.name,
    grossWeight: product.grossWeight,
    netWeight: product.netWeight,
    purity: product.purity,
    huid: product.huid
  };
  product.qrCodeData = await QRCode.toDataURL(JSON.stringify(qrPayload));
  await product.save();
  res.status(201).json(product);
});

export const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().populate('category subCategory');
  res.json(products);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) { res.status(404); throw new Error('Product not found'); }
  Object.assign(product, req.body);
  await product.save();
  res.json(product);
});
