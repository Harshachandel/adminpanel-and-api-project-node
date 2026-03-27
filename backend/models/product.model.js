const { Schema, model } = require("mongoose");
const { commonBoolean, commonString, commonNumber } = require("./common");

const productSchema = new Schema(
  {
    category_id: {
      type: Schema.Types.ObjectId,
      ref: "Category",
    },
    Subcategory_id: {
      type: Schema.Types.ObjectId,
      ref: "SubCategory",
    },
    p_name: commonString,
    p_price: commonNumber,
    status: {
      ...commonBoolean,
      default: true,
      required: true,
    },
  },
  { timestamps: true }
);

const Product = model("Product", productSchema);
module.exports = Product;
