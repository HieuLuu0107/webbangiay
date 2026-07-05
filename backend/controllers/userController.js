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
    user.avatar = req.body.avatar || user.avatar;

    const updatedUser = await user.save();

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const addAddress = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    const { detail, ward, province, name, phone } = req.body;

    // 🔥 ÉP VỀ ARRAY TUYỆT ĐỐI
    if (!Array.isArray(user.address)) {
      user.address = [];
    }

    const newAddress = {
      detail,
      ward,
      province,
      name,
      phone,
      isDefault: user.address.length === 0,
    };

    user.address.push(newAddress);

    const updatedUser = await user.save();

    res.json({
      message: "Thêm địa chỉ thành công",
      address: updatedUser.address,
    });
  } catch (err) {
    console.error("ADD ADDRESS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};
const updateAddress = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    const address = user.address.id(req.params.addressId);

    if (!address) {
      return res.status(404).json({ message: "Không tìm thấy địa chỉ" });
    }

    const { detail, ward, province, name, phone } = req.body;

    address.detail = detail;
    address.ward = ward;
    address.province = province;
    address.name = name;
    address.phone = phone;

    await user.save();

    res.json({
      message: "Cập nhật thành công",
      address: user.address,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const deleteAddress = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    const address = user.address.id(req.params.addressId);

    if (!address) {
      return res.status(404).json({ message: "Không tìm thấy địa chỉ" });
    }

    address.deleteOne();

    await user.save();

    res.json({
      message: "Xóa thành công",
      address: user.address,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const setDefaultAddress = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    user.address.forEach((a) => {
      a.isDefault = false;
    });

    const address = user.address.id(req.params.addressId);

    if (!address) {
      return res.status(404).json({ message: "Không tìm thấy địa chỉ" });
    }

    address.isDefault = true;

    await user.save();

    res.json({
      message: "Đặt mặc định thành công",
      address: user.address,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
module.exports = {
  getUsers,
  getUserById,
  updateUser,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
};
