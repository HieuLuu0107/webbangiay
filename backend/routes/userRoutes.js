const express = require("express");

const {
  getUsers,
  getUserById,
  updateUser,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} = require("../controllers/userController");

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.post("/:id/address", addAddress);
router.put("/:id/address/:addressId", updateAddress);
router.delete("/:id/address/:addressId", deleteAddress);
router.put("/:id/address/:addressId/default", setDefaultAddress);
module.exports = router;
