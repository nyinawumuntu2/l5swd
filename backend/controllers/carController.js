const Car = require('../models/Car');

// CREATE
exports.registerCar = async (req, res) => {
  try {
    const newCar = new Car(req.body);
    await newCar.save();
    res.status(201).json(newCar);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// READ ALL
exports.getCars = async (req, res) => {
  try {
    const cars = await Car.find();
    res.status(200).json(cars);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// UPDATE
exports.updateCar = async (req, res) => {
  try {
    const updatedCar = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedCar);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// DELETE
exports.deleteCar = async (req, res) => {
  try {
    await Car.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Car profile deleted successfully" });
  } catch (err) { res.status(500).json({ error: err.message }); }
};