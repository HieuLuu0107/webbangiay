const Product = require("../models/Product");

/* CREATE PRODUCT */

const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
/* GET PRODUCTS */
const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Không tìm thấy sản phẩm",
      });
    }

    product.name = req.body.name;
    product.family = req.body.family;
    product.category = req.body.category;
    product.price = req.body.price;
    product.discountPercent = req.body.discountPercent;
    product.description = req.body.description;
    product.image = req.body.image;
    product.detailImages = req.body.detailImages;
    product.brand = req.body.brand;
    product.country = req.body.country;
    product.manufacturer = req.body.manufacturer;
    product.variants = req.body.variants;
    product.productCode = req.body.productCode;
    product.colors = req.body.colors;

    const updatedProduct = await product.save();

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    await product.deleteOne();

    res.json({
      message: "Product deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getProductsByFamily = async (req, res) => {
  try {
    const products = await Product.find({
      family: req.params.family,
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByFamily,
};
