const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  organizerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  details: { type: String },
  date: { type: String, required: true },
  time: { type: String, required: true },
  venue: { type: String, required: true },
  type: { type: String, enum: ['Free', 'Paid'], default: 'Free' },
  seats: { type: Number },
  price: { type: Number },
  status: { type: String, enum: ['Confirmed', 'Pending'], default: 'Confirmed' },
  category: { type: String },
  tags: { type: String },
  image: { type: String },
  ticketsSold: { type: Number, default: 0 }
});

module.exports = mongoose.model('Event', eventSchema);
