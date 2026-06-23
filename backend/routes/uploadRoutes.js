const express = require("express");
const multer = require("multer");

const router = express.Router();

/* =========================
   UPLOAD PRODUCT IMAGE
========================= */
const productStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/products");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const productUpload = multer({
  storage: productStorage,
});

router.post("/product", productUpload.single("image"), (req, res) => {
  res.json({
    image: `/uploads/products/${req.file.filename}`,
  });
});

/* =========================
   UPLOAD AVATAR
========================= */
router.post("/avatar", productUpload.single("avatar"), (req, res) => {
  res.json({
    avatar: `/uploads/products/${req.file.filename}`,
  });
});

/* =========================
   UPLOAD REVIEW IMAGES
========================= */
const reviewStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/reviews");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const reviewUpload = multer({
  storage: reviewStorage,
});

router.post("/review", reviewUpload.array("images", 5), (req, res) => {
  const images = req.files.map((file) => `/uploads/reviews/${file.filename}`);

  res.json({
    success: true,
    images,
  });
});

module.exports = router;
