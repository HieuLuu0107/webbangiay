const express = require("express");

const router = express.Router();

const { protect } = require("../middlewares/authMiddleware");

/* PRIVATE ROUTE */

router.get("/", protect, (req, res) => {
  res.json({
    message: "Private Route Success",

    user: req.user,
  });
});

module.exports = router;
