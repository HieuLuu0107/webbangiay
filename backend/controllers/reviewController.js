const Review = require("../models/Review");
const Order = require("../models/Order");

const createReview = async (req, res) => {
  try {
    const { userId, productId, rating, comment, orderId, images } = req.body;

    const review = await Review.create({
      user: userId,
      product: productId,
      rating,
      comment,
      images,
      orderId,
    });

    await Order.updateOne(
      {
        _id: orderId,
        "products.product": productId,
      },
      {
        $set: {
          "products.$.reviewed": true,
        },
      },
    );

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getReviewsByProduct = async (req, res) => {
  try {
    const reviews = await Review.find({
      product: req.params.productId,
      isVisible: true,
    }).populate("user", "firstName lastName avatar");

    res.json(reviews);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getReviews = async (req, res) => {
  const reviews = await Review.find()
    .sort({ createdAt: -1 })
    .populate("user", "firstName lastName")
    .populate("product", "name image")
    .populate("orderId", "orderCode");

  res.json(reviews);
};
const toggleReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: "Không tìm thấy đánh giá",
      });
    }

    review.isVisible = !review.isVisible;

    await review.save();

    const populatedReview = await Review.findById(review._id)
      .populate("user", "firstName lastName")
      .populate("product", "name image")
      .populate("orderId", "orderCode");

    res.json(populatedReview);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const replyReview = async (req, res) => {
  try {
    const { reply } = req.body;

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      {
        adminReply: reply,
      },
      {
        new: true,
      },
    )
      .populate("user", "firstName lastName")
      .populate("product", "name image")
      .populate("orderId", "orderCode");

    res.json(review);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  createReview,
  getReviewsByProduct,
  getReviews,
  toggleReview,
  replyReview,
};
