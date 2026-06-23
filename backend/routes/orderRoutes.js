const express = require("express");
const {
  createOrder,
  getOrders,
  getMyOrders,
  updateOrderStatus,
  cancelOrder,
} = require("../controllers/orderController");
const router = express.Router();

router.post("/", createOrder);
router.get("/", getOrders);
router.get("/my/:id", getMyOrders);
router.put("/cancel/:id", cancelOrder);
router.put("/:id/status", updateOrderStatus);
module.exports = router;
