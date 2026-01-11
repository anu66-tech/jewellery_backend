// controllers/subCategoryController.js
import asyncHandler from 'express-async-handler';
import SubCategory from '../models/SubCategory.js';
import Category from '../models/Category.js';

export const createSubCategory = asyncHandler(async (req, res) => {
  const { name, category, description, isActive } = req.body;
  if (!name || !category) {
    res.status(400);
    throw new Error('Name and category are required');
  }
  const cat = await Category.findById(category);
  if (!cat) {
    res.status(400);
    throw new Error('Category not found');
  }
  const sub = await SubCategory.create({
    name,
    category,
    description: description || '',
    isActive: isActive !== undefined ? isActive : true
  });
  res.status(201).json(sub);
});

export const getSubCategories = asyncHandler(async (req, res) => {
  const subs = await SubCategory.find().populate('category', 'name');
  res.json(subs);
});

export const getSubCategory = asyncHandler(async (req, res) => {
  const sub = await SubCategory.findById(req.params.id).populate('category', 'name');
  if (sub) return res.json(sub);
  res.status(404);
  throw new Error('SubCategory not found');
});

export const updateSubCategory = asyncHandler(async (req, res) => {
  const sub = await SubCategory.findById(req.params.id);
  if (!sub) {
    res.status(404);
    throw new Error('SubCategory not found');
  }
  const { name, category, description, isActive } = req.body;
  if (category) {
    const cat = await Category.findById(category);
    if (!cat) {
      res.status(400);
      throw new Error('Category not found');
    }
    sub.category = category;
  }
  if (name !== undefined) sub.name = name;
  if (description !== undefined) sub.description = description;
  if (isActive !== undefined) sub.isActive = isActive;
  const updated = await sub.save();
  res.json(updated);
});

export const deleteSubCategory = asyncHandler(async (req, res) => {
  const sub = await SubCategory.findById(req.params.id);
  if (!sub) {
    res.status(404);
    throw new Error('SubCategory not found');
  }
  await sub.remove();
  res.json({ message: 'SubCategory removed' });
});
