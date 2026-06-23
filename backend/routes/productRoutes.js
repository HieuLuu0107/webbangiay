const express = require("express");

const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByFamily,
} = require("../controllers/productController");

/* CREATE */

router.post("/", createProduct);

/* GET ALL PRODUCTS */

router.get("/", getProducts);

/* GET PRODUCT BY ID */

router.get("/:id", getProductById);
/* UPDATE */

router.put("/:id", updateProduct);
/* DELETE */

router.delete("/:id", deleteProduct);
router.get("/family/:family", getProductsByFamily);
module.exports = router;
