const { validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');

exports.makePayment = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array().map((err) => err.msg).join(', '));
  }

  const { bookingId, method } = req.body;

  const booking = await Booking.findById(bookingId);
  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  const payment = await Payment.create({
    booking: booking._id,
    method,
    amount: booking.totalPrice,
    status: 'success',
    transactionId: `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
  });

  res.status(201).json(payment);
};
