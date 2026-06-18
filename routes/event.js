const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Multer setup for image upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Create event
router.post('/event', upload.single('image'), async (req, res) => {
  try {
    const { organizerId, title, details, date, time, venue, type, seats, price, status, category, tags } = req.body;
    const image = req.file ? '/uploads/' + req.file.filename : '';
    const event = new Event({
      organizerId, title, details, date, time, venue, type, seats, price, status, category, tags, image
    });
    await event.save();
    res.status(201).json({ message: 'Event created successfully', event });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// List events by organizer
router.get('/list/:organizerId', async (req, res) => {
  try {
    const events = await Event.find({ organizerId: req.params.organizerId });
    res.json({ events });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Public: list all events
router.get('/all', async (req, res) => {
  try {
    const events = await Event.find({}).sort({ date: 1, time: 1 });
    res.json({ events });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Sell ticket (increment ticketsSold)
router.post('/sell-ticket/:eventId', async (req, res) => {
  try {
    const { count } = req.body;
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    event.ticketsSold += Number(count) || 1;
    await event.save();
    res.json({ message: 'Ticket sold', ticketsSold: event.ticketsSold });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
