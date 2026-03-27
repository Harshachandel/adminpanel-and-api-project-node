const Product = require("../models/product.model");
const {
  createModel,
  viewMorePopulateModel,
  deleteModel,
} = require("../utils/commonModel");

// CREATE
exports.store = async (req, res) => {
  const { category_id, Subcategory_id, p_name, p_price, status } = req.body;

  const result = await createModel(
    Product,
    {
      category_id,
      Subcategory_id,
      p_name,
      p_price,
      status,
    },
    "product added"
  );

  res.json(result);
};

// READ
exports.index = async (req, res) => {
  try {
    const result = await viewMorePopulateModel(
      Product,
      "category_id",
      "name",
      "Subcategory_id",
      "sub_name"
    );
    res.json(result);
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};


// UPDATE
exports.update = async (req, res) => {
  const { id } = req.params;

  const result = await Product.findByIdAndUpdate(id, req.body, {
    new: true,
  })
    .then(() => ({
      success: true,
      message: "product updated",
    }))
    .catch((err) => ({
      success: false,
      message: err.message,
    }));

  res.json(result);
};

// DELETE
exports.trash = async (req, res) => {
  const { id } = req.params;
  const result = await deleteModel(Product, id, "product deleted");
  res.json(result);
};
