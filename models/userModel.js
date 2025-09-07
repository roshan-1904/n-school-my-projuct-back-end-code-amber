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
module.exports =User