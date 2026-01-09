const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const Booking = require('../models/Booking');
const Event = require('../models/Event');

// Get all bookings for the logged-in user
router.get('/my-bookings', auth, async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user.id })
            .populate('eventId')
            .sort({ bookingDate: -1 });
        res.json(bookings);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get all bookings for a specific event (Organizer only)
router.get('/event/:eventId', auth, async (req, res) => {
    try {
        const event = await Event.findById(req.params.eventId);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Check if the logged-in user is the creator of the event
        if (event.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Access denied. You are not the organizer of this event.' });
        }

        const bookings = await Booking.find({ eventId: req.params.eventId })
            .populate('userId', 'username email') // Populate user details (adjust fields based on User model)
            .sort({ bookingDate: -1 });

        res.json(bookings);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
