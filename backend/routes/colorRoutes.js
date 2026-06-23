const express = require("express");

const router = express.Router();

const upload = require("../middlewares/uploadColor");

const {
  createColor,
  getColors,
  deleteColor,
  updateColor,
} = require("../controllers/colorController");

router.get("/", getColors);
router.post("/", upload.single("image"), createColor);
router.delete("/:id", deleteColor);
router.put("/:id", upload.single("image"), updateColor);
module.exports = router;
