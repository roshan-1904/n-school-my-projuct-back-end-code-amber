const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
  hotelName: String,
  location: String,
  amount: Number,
  currency: String,
  rating: Number,
  reviewCount: Number,
  imageUrls: [String],
  roomDescription: String,
  bhk2: Boolean,
  bhk3: Boolean,
  ac: Boolean,
  nonAc: Boolean
});

module.exports = mongoose.model('Hotel', hotelSchema);
