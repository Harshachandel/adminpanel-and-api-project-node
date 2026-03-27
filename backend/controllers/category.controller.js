const Category = require("../models/category.model");
const {
  createModel,
  viewModel,
  updateModel,
  deleteModel,
} = require("../utils/commonModel");

exports.store = async (req, res) => {
  const { name, status } = req.body;
  const result = await createModel(Category, { name, status }, "Category added");
  res.json(result);
};

exports.index = async (req, res) => {
  const result = await viewModel(Category);
  res.json(result);
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const result = await updateModel(Category, id, req.body, "Category updated");
  res.json(result);
};

exports.trash = async (req, res) => {
  const { id } = req.params;
  const result = await deleteModel(Category, id, "Category deleted");
  res.json(result);
};
