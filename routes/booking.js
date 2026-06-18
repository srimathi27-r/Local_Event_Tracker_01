const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Event = require('../models/Event');

// Book event
router.post('/book', async (req, res) => {
  try {
    const { eventId, userId, tickets, paymentId } = req.body;
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.seats && event.ticketsSold + tickets > event.seats) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }
    const booking = new Booking({ eventId, userId, tickets, paymentId, status: 'Confirmed' });
    await booking.save();
    event.ticketsSold += tickets;
    await event.save();
    res.status(201).json({ message: 'Booking successful', booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// List bookings by user
router.get('/user/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId }).populate('eventId');
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
