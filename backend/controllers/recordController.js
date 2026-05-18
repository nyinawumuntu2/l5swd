const ParkingRecord = require('../models/ParkingRecord');
const Payment = require('../models/Payment');

// CREATE
exports.startParking = async (req, res) => {
  try {
    const record = new ParkingRecord(req.body);
    await record.save();
    res.status(201).json(record);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// READ ALL
exports.getRecords = async (req, res) => {
  try {
    const records = await ParkingRecord.find().populate('slotId').populate('carId');
    res.status(200).json(records);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// UPDATE
exports.updateRecord = async (req, res) => {
  try {
    const updatedRecord = await ParkingRecord.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedRecord);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// DELETE
exports.deleteRecord = async (req, res) => {
  try {
    await ParkingRecord.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Parking record deleted" });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// READ GENERATED REPORT (Kuri Dashboard)
exports.getReport = async (req, res) => {
  try {
    const totalRecords = await ParkingRecord.countDocuments();
    const revenueData = await Payment.aggregate([{ $group: { _id: null, totalRevenue: { $sum: "$amountPaid" } } }]);
    const recentPayments = await Payment.find().populate({
      path: 'recordId',
      populate: [{ path: 'carId' }, { path: 'slotId' }]
    }).sort({ paymentDate: -1 });

    res.status(200).json({
      totalRecords,
      totalRevenue: revenueData[0]?.totalRevenue || 0,
      recentPayments
    });
  } catch (err) { res.status(500).json({ error: err.message }); }
};