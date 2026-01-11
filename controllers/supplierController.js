// controllers/supplierController.js
import asyncHandler from 'express-async-handler';
import Supplier from '../models/Supplier.js';

export const createSupplier = asyncHandler(async (req, res) => {
  const { name, mobile, address, gstin } = req.body;
  const supplier = await Supplier.create({ name, mobile, address, gstin });
  res.status(201).json(supplier);
});

export const getSuppliers = asyncHandler(async (req, res) => {
  const suppliers = await Supplier.find().sort({ createdAt: -1 });
  res.json(suppliers);
});

export const updateSupplier = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  if (!supplier) { res.status(404); throw new Error('Supplier not found'); }
  Object.assign(supplier, req.body);
  await supplier.save();
  res.json(supplier);
});

export const deleteSupplier = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});
