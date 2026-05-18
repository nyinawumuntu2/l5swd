const ParkingSlot = require('../models/ParkingSlot');

// CREATE
exports.createSlot = async (req, res) => {
  try {
    const newSlot = new ParkingSlot(req.body);
    await newSlot.save();
    res.status(201).json(newSlot);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// READ ALL
exports.getSlots = async (req, res) => {
  try {
    const slots = await ParkingSlot.find();
    res.status(200).json(slots);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// UPDATE
exports.updateSlot = async (req, res) => {
  try {
    const updatedSlot = await ParkingSlot.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedSlot);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// DELETE
exports.deleteSlot = async (req, res) => {
  try {
    await ParkingSlot.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Parking slot deleted successfully" });
  } catch (err) { res.status(500).json({ error: err.message }); }
};