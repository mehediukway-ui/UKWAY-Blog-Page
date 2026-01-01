const mongoose = require('mongoose');

const universitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: String,
  description: String,
  website: String,
  courses: [String],
  reviews: [{
    user: String,
    rating: Number,
    comment: String,
    date: { type: Date, default: Date.now }
  }],
  // Add other fields as needed
}, { timestamps: true });

module.exports = mongoose.model('University', universitySchema);