const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  titleId: String,
  rating: Number,
  comment: String,
  createdAt: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  watchlist: {
    wantToWatch: [{ type: String }],
    watching: [{ type: String }],
    completed: [{ type: String }],
  },
  reviews: [ReviewSchema]
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
