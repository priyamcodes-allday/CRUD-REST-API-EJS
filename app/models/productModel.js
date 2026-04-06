const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      minlength: 3,
      unique: true,
      trim: true,
    },
    size: {
      type: [String],
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    color: {
      type: [String],
      required: true,
    },
    description: {
      type: String,
      required: true,
      minlength: 20,
    },
    image: {
      type: Boolean,
      default: true,
    },
    category: {
      type: String,
      required: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

const ProductModel = mongoose.model("product", productSchema);

module.exports = ProductModel;
