// controllers/orderController.js
import asyncHandler from 'express-async-handler';
import Order from '../models/Order.js';
import multer from 'multer';
import path from 'path';

// If you want to save uploads to disk, configure multer here. For now we'll skip file-saving and accept a url.
export const createOrder = asyncHandler(async (req, res) => {
  const payload = req.body;
  const order = await Order.create({ ...payload, assignedTo: req.user._id });
  res.status(201).json(order);
});

export const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('customer assignedTo');
  res.json(orders);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) { res.status(404); throw new Error('Order not found'); }
  order.status = req.body.status || order.status;
  await order.save();
  res.json(order);
});
