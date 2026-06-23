const express = require("express");
const {
  createMomoPayment,
  momoCallback,
} = require("../controllers/momoController");

const router = express.Router();

router.post("/payment", createMomoPayment);

router.post("/callback", momoCallback);

module.exports = router;
