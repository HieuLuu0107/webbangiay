const Category = require("../models/Category");

const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    res.json(categories);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, slug } = req.body;

    const category = new Category({
      name,

      slug,
    });

    const createdCategory = await category.save();

    res.status(201).json(createdCategory);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (category) {
      category.name = req.body.name;

      category.slug = req.body.slug;

      const updatedCategory = await category.save();

      res.json(updatedCategory);
    }
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (category) {
      await category.deleteOne();

      res.json({
        message: "Đã xóa danh mục",
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getCategories,

  createCategory,

  updateCategory,

  deleteCategory,
};
