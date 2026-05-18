const mongoose = require('mongoose');
const PaymentSchema = new mongoose.Schema({
  recordId: { type: mongoose.Schema.Types.ObjectId, ref: 'ParkingRecord', required: true },
  amountPaid: { type: Number, required: true },
  paymentDate: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Payment', PaymentSchema);