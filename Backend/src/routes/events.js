const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const auth = require('../middlewares/authMiddleware');
const Event = require('../models/Event');
const Booking = require('../models/Booking');

// Get all events
router.get('/', async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 });
        res.json(events);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Create event (Organizer Only)
router.post('/', [
    auth,
    body('title').notEmpty(),
    body('description').notEmpty(),
    body('date').notEmpty(),
    body('location').notEmpty(),
    body('totalSeats').isNumeric(),
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    if (req.user.role !== 'organizer') {
        return res.status(403).json({ message: 'Access denied. Organizers only.' });
    }

    try {
        const { title, description, date, location, totalSeats } = req.body;
        const newEvent = new Event({
            title,
            description,
            date,
            location,
            totalSeats,
            availableSeats: totalSeats,
            createdBy: req.user.id
        });
        const event = await newEvent.save();
        res.json(event);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Register for event (User Only)
router.post('/:id/register', auth, async (req, res) => {
    if (req.user.role !== 'user') {
        return res.status(403).json({ message: 'Access denied. Users only.' });
    }

    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        if (new Date(event.date) < new Date()) {
            return res.status(400).json({ message: 'Event has expired' });
        }

        if (event.availableSeats <= 0) {
            return res.status(400).json({ message: 'Event is fully booked' });
        }

        // Check if user already registered
        const existingBooking = await Booking.findOne({ eventId: event.id, userId: req.user.id });
        if (existingBooking) {
            return res.status(400).json({ message: 'You are already registered for this event' });
        }

        // Create booking
        const booking = new Booking({
            eventId: event.id,
            userId: req.user.id
        });
        await booking.save();

        // Update seats
        event.availableSeats -= 1;
        await event.save();

        // Real-time update
        const io = req.app.get('io');
        io.emit('updateSeats', { eventId: event.id, availableSeats: event.availableSeats });

        res.json(booking);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
