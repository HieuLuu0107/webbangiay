const Manufacturer = require("../models/Manufacturer");

const getManufacturers = async (req, res) => {
  try {
    const manufacturers = await Manufacturer.find();

    res.json(manufacturers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const createManufacturer = async (req, res) => {
  try {
    const manufacturer = await Manufacturer.create(req.body);

    res.status(201).json(manufacturer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const updateManufacturer = async (req, res) => {
  const updated = await Manufacturer.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true },
  );

  res.json(updated);
};
module.exports = {
  getManufacturers,
  createManufacturer,
  updateManufacturer,
};
