const mongoose = require('mongoose');
const ParkingRecordSchema = new mongoose.Schema({
  slotId: { type: mongoose.Schema.Types.ObjectId, ref: 'ParkingSlot', required: true },
  carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true },
  entryTime: { type: Date, default: Date.now },
  exTime: { type: Date },
  duration: { type: Number } 
});
module.exports = mongoose.model('ParkingRecord', ParkingRecordSchema);