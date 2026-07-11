const { validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const Event = require('../models/Event');

exports.createBooking = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array().map((err) => err.msg).join(', '));
  }

  const { eventId, name, email, phone, tickets = 1 } = req.body;

  const event = await Event.findById(eventId);
  if (!event) {
    res.status(404);
    throw new Error('Event not found');
  }

  const totalPrice = event.price * tickets;

  const booking = await Booking.create({
    user: req.user ? req.user._id : undefined,
    event: event._id,
    name,
    email,
    phone,
    tickets,
    totalPrice,
    status: 'confirmed',
  });

  const populatedBooking = await Booking.findById(booking._id).populate('event', 'title venue date price image');
  res.status(201).json(populatedBooking);
};

exports.getBookingById = async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate('event', 'title venue date price image');
  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  if (req.user && booking.user && booking.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Access forbidden');
  }

  res.json(booking);
};
