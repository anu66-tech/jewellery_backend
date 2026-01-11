// controllers/categoryController.js
import asyncHandler from 'express-async-handler';
import Category from '../models/Category.js';

export const createCategory = asyncHandler(async (req, res) => {
  const { name, parent } = req.body;
  const cat = await Category.create({ name, parent: parent || null });
  res.status(201).json(cat);
});

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});
