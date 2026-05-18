const Payment = require('../models/Payment');

// CREATE
exports.processPayment = async (req, res) => {
  try {
    const payment = new Payment(req.body);
    await payment.save();
    res.status(201).json(payment);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// READ ALL
exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate({
      path: 'recordId',
      populate: [{ path: 'carId' }, { path: 'slotId' }]
    });
    res.status(200).json(payments);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// UPDATE
exports.updatePayment = async (req, res) => {
  try {
    const updatedPayment = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedPayment);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// DELETE
exports.deletePayment = async (req, res) => {
  try {
    await Payment.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Payment transaction deleted" });
  } catch (err) { res.status(500).json({ error: err.message }); }
};