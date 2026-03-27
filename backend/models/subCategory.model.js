const { Schema, model } = require("mongoose");
const { commonString, commonBoolean } = require("./common");

const subCategorySchema = new Schema(
  {
    Category_id: {
      type: Schema.Types.ObjectId,
      ref: "Category",
    },
    sub_name:commonString,
    status: {
      ...commonBoolean,
      default: true,
      required: true,
    },
  },
  { timestamps: true }
);

const SubCategory = model("SubCategory", subCategorySchema);
module.exports = SubCategory;
