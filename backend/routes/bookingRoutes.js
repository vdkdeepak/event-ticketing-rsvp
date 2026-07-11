const express = require('express');
const { body } = require('express-validator');
const { protect } = require('../middleware/authMiddleware');
const { createBooking, getBookingById } = require('../controllers/bookingController');

const router = express.Router();

router.post(
  '/',
  [
    body('eventId').notEmpty().withMessage('Event ID is required'),
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone').trim().notEmpty().withMessage('Phone number is required'),
    body('tickets').isInt({ min: 1 }).withMessage('Tickets must be at least 1'),
  ],
  createBooking
);

router.get('/:id', protect, getBookingById);

module.exports = router;
