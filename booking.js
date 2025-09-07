const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  location: String,
  acType: String,
  bedType: String,
  bookingDate: String,
  accommodation: String,
  paymentMode: String,
  packageType: String,
  userType: String,
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
