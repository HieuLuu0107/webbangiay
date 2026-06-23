const express = require("express");

const {
  createReview,
  getReviewsByProduct,
  getReviews,
  toggleReview,
  replyReview,
} = require("../controllers/reviewController");

const router = express.Router();

router.post("/", createReview);
router.get("/:productId", getReviewsByProduct);
router.get("/", getReviews);
router.put("/toggle/:id", toggleReview);
router.put("/reply/:id", replyReview);
module.exports = router;
