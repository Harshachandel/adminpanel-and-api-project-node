const { Schema, model } = require("mongoose");
const { common, commonString, commonBoolean } = require("./common");

const categorySchema = new Schema(
  {
    name:{
       ...commonString,
       unique:[true,"category Already Exist"]
      },
    status: {
      ...common,
      ...commonBoolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Category = model("Category", categorySchema);
module.exports = Category;

// exports.Category = module('Category',categorySchema)