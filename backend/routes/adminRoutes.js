const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const {
  getDashboard,
  getAllEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  searchEvents,
  getAllBookings,
  searchBookings,
  getAllUsers,
  searchUsers,
  deleteUser,
  getAllPayments,
  searchPayments,
  getAllMessages,
  searchMessages,
  deleteMessage,
} = require('../controllers/adminController');

const router = express.Router();

router.use(protect, adminOnly);

router.get('/dashboard', getDashboard);

router.get('/events', getAllEvents);
router.post('/events', createEvent);
router.put('/events/:id', updateEvent);
router.delete('/events/:id', deleteEvent);
router.get('/events/search', searchEvents);

router.get('/bookings', getAllBookings);
router.get('/bookings/search', searchBookings);

router.get('/users', getAllUsers);
router.get('/users/search', searchUsers);
router.delete('/users/:id', deleteUser);

router.get('/payments', getAllPayments);
router.get('/payments/search', searchPayments);

router.get('/messages', getAllMessages);
router.get('/messages/search', searchMessages);
router.delete('/messages/:id', deleteMessage);

module.exports = router;
