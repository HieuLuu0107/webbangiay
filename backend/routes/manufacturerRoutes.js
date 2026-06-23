const express = require("express");

const router = express.Router();

const {
  getManufacturers,
  createManufacturer,
  updateManufacturer,
} = require("../controllers/manufacturerController");

router.get("/", getManufacturers);
router.post("/", createManufacturer);
router.put("/:id", updateManufacturer);
module.exports = router;
