const mongoose = require("mongoose");
const variantSchema = mongoose.Schema({
  size: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
});
const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    productCode: {
      type: String,
      default: "",
    },
    brand: {
      type: String,
    },
    country: {
      type: String,
    },
    manufacturer: {
      type: String,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    detailImages: [
      {
        type: String,
      },
    ],
    discountPercent: {
      type: Number,
      default: 0,
    },
    family: {
      type: String,
      required: true,
    },
    reviewed: {
      type: Boolean,
      default: false,
    },
    colors: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Color",
      },
    ],
    variants: [variantSchema],
  },

  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Product", productSchema);
