// // {
// //   "hotelName": "Yugo Alvarium, Frankfurt",
// //   "location": "Frankfurt am Main, Hessen, DE",
// //   "amount": 834,
// //   "currency": "€",
// //   "rating": 5.0,
// //   "reviewCount": 6,
// //   "imageUrls": [
// //     "/assets/images/img1.jpg",
// //     "/assets/images/img2.jpg",
// //     "/assets/images/img3.jpg"
// //   ],
// //   "roomDescription": "Modern student accommodation with premium facilities"
// // }


const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


const categoryStatusRoutes = require('./models/routes/category-status');
app.use('/api/category-status', categoryStatusRoutes);

mongoose.connect('mongodb://localhost:27017/hotelcards', {
});

const categoryStatusSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  enabled: { type: Boolean, required: true }
});
const CategoryStatus = mongoose.model('CategoryStatus', categoryStatusSchema);




const hotelSchema = new mongoose.Schema({
  hotelName: String,
  location: String,
  amount: Number,
  currency: String,
  rating: Number,
  reviewCount: Number,
  imageUrls: [String],
  roomDescription: String,
   bhk2: { type: Boolean, default: false },
  bhk3: { type: Boolean, default: false },
   ac: { type: Boolean, default: false },
  nonAc: { type: Boolean, default: false },

  createdAt: { type: Date, default: Date.now },
});
const Hotel = mongoose.model('Hotel', hotelSchema);
const roomBookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  location: String,
  acType: String,
  bedType: String,
  bookingDate: Date,
  accommodation: String,
  paymentMode: String,
  packageType: String,
  userType: String,
  createdAt: { type: Date, default: Date.now }
});
const RoomBooking = mongoose.model('RoomBooking', roomBookingSchema);


const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  password: String,
  country: String,
  state: String,
  date: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);


const bookingSchema = new mongoose.Schema({
  hotelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  checkInDate: { type: Date, required: true },
  checkOutDate: { type: Date, required: true },
  guests: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});
const Booking = mongoose.model('Booking', bookingSchema);



app.post('/api/roombookings', async (req, res) => {
  try {
    const newBooking = new RoomBooking(req.body);
    await newBooking.save();
    res.status(201).send({ message: 'Room booking saved successfully' });
  } catch (err) {
    res.status(400).send({ error: 'Error saving room booking', detail: err });
  }
});


app.get('/api/roombookings', async (req, res) => {
  try {
    const bookings = await RoomBooking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).send({ error: 'Failed to fetch room bookings' });
  }
});

app.delete('/api/roombookings/:id', async (req, res) => {
  try {
    const result = await RoomBooking.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.status(200).json({ message: 'Booking deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


app.post('/api/users/register', async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.status(201).send({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).send({ message: 'Registration failed', error: err });
  }
});


app.put('/api/roombookings/:id', async (req, res) => {
  try {
    const updatedBooking = await RoomBooking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedBooking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.status(200).json(updatedBooking);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update booking', error: err });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().sort({ date: -1 });
    res.status(200).json(users);
  } catch (err) {
    res.status(500).send({ message: 'Failed to fetch users' });
  }
});


app.post('/hotels/add', async (req, res) => {
  try {
    const newHotel = new Hotel(req.body);
    await newHotel.save();
    res.status(201).json({ message: 'Hotel added successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add hotel', error });
  }
});

app.put('/hotels/update/:id', (req, res) => {
  const id = req.params.id;
  const updatedData = req.body;

  Hotel.findByIdAndUpdate(id, updatedData, { new: true })
    .then(updatedHotel => res.json(updatedHotel))
    .catch(err => res.status(500).json({ error: 'Update failed', message: err.message }));
});


app.delete('/hotels/delete/:id', async (req, res) => {
  try {
    await Hotel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Hotel deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete hotel', error });
  }
});


app.get('/hotels/list', async (req, res) => {
  try {
    const hotels = await Hotel.find().sort({ createdAt: -1 });
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch hotels' });
  }
});


app.post('/api/bookings', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).send({ message: 'Booking saved successfully' });
  } catch (error) {
    res.status(400).send({ error: 'Error saving booking', detail: error });
  }
});


app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().populate('userId hotelId');
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).send(error);
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
