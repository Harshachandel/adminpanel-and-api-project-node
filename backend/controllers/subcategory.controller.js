const SubCategory = require("../models/subCategory.model");
const {
  createModel,
  viewPopulateModel,
  updateModel,
  deleteModel,
} = require("../utils/commonModel");

exports.store = async (req, res) => {
  const result = await createModel(
    SubCategory,
    req.body,
    "SubCategory added"
  );
  res.json(result);
};

exports.index = async (req, res) => {
  const result = await viewPopulateModel(
    SubCategory,
    "Category_id",
    "name"
  );
  res.json(result);
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const result = await updateModel(
    SubCategory,
    id,
    req.body,
    "SubCategory updated"
  );
  res.json(result);
};

exports.trash = async (req, res) => {
  const { id } = req.params;
  const result = await deleteModel(
    SubCategory,
    id,
    "SubCategory deleted"
  );
  res.json(result);
};
