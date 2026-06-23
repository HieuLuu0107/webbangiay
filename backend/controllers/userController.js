const User = require("../models/User");

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "Không tìm thấy user",
    });
  }

  res.json(user);
};
const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "Không tìm thấy user",
      });
    }

    user.firstName = req.body.firstName;
    user.lastName = req.body.lastName;
    user.email = req.body.email;
    user.phone = req.body.phone;
    user.gender = req.body.gender;
    user.birthday = req.body.birthday;
    let address = {};
    if (typeof req.body.address === "string") {
      address = JSON.parse(req.body.address);
    } else {
      address = req.body.address || {};
    }
    user.address = {
      province: address.province || "",
      district: address.district || "",
      ward: address.ward || "",
      detail: address.detail || "",
    };
    user.avatar = req.body.avatar || user.avatar;
    const updatedUser = await user.save();

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  getUsers,
  getUserById,
  updateUser,
};
