const Color = require("../models/Color");

const createColor = async (req, res) => {
  try {
    const color = await Color.create({
      name: req.body.name,
      image: `/uploads/colors/${req.file.filename}`,
    });

    res.status(201).json(color);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getColors = async (req, res) => {
  try {
    const colors = await Color.find();
    res.json(colors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const deleteColor = async (req, res) => {
  try {
    const color = await Color.findByIdAndDelete(req.params.id);

    if (!color) {
      return res.status(404).json({
        message: "Không tìm thấy màu",
      });
    }

    res.json({
      message: "Xóa màu thành công",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateColor = async (req, res) => {
  try {
    const { id } = req.params;

    const updateData = {
      name: req.body.name,
    };

    // nếu có upload ảnh mới
    if (req.file) {
      updateData.image = `/uploads/colors/${req.file.filename}`;
    }

    const color = await Color.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!color) {
      return res.status(404).json({ message: "Không tìm thấy màu" });
    }

    res.json(color);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createColor,
  getColors,
  deleteColor,
  updateColor,
};
