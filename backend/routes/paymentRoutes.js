const express = require('express');
const { body } = require('express-validator');
const { makePayment } = require('../controllers/paymentController');

const router = express.Router();

router.post(
  '/',
  [
    body('bookingId').notEmpty().withMessage('Booking ID is required'),
    body('method').trim().notEmpty().withMessage('Payment method is required'),
  ],
  makePayment
);

module.exports = router;
