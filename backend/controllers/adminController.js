const mongoose = require('mongoose');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const User = require('../models/User');
const Payment = require('../models/Payment');
const ContactMessage = require('../models/ContactMessage');

exports.getDashboard = async (req, res) => {
  const totalEvents = await Event.countDocuments();
  const totalBookings = await Booking.countDocuments();
  const totalUsers = await User.countDocuments();
  const totalMessages = await ContactMessage.countDocuments();
  
  const payments = await Payment.find({ status: 'success' });
  const totalRevenue = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const totalPayments = payments.length;

  res.json({
    totalEvents,
    totalBookings,
    totalUsers,
    totalRevenue,
    totalPayments,
    totalMessages,
  });
};

exports.getAllEvents = async (req, res) => {
  const events = await Event.find().sort({ date: 1 });
  res.json(events);
};

exports.createEvent = async (req, res) => {
  const { title, description, venue, date, price, image } = req.body;

  if (!title || !venue || !date || price === undefined || !image) {
    res.status(400);
    throw new Error('Title, venue, date, price, and image are required');
  }

  const event = await Event.create({
    title: title.trim(),
    description: description?.trim() || '',
    venue: venue.trim(),
    date: date.trim(),
    price: parseFloat(price),
    image: image.trim(),
  });

  res.status(201).json(event);
};

exports.updateEvent = async (req, res) => {
  const { id } = req.params;
  const { title, description, venue, date, price, image } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid event ID');
  }

  const event = await Event.findById(id);
  if (!event) {
    res.status(404);
    throw new Error('Event not found');
  }

  if (title) event.title = title.trim();
  if (description !== undefined) event.description = description.trim();
  if (venue) event.venue = venue.trim();
  if (date) event.date = date.trim();
  if (price !== undefined) event.price = parseFloat(price);
  if (image) event.image = image.trim();

  const updatedEvent = await event.save();
  res.json(updatedEvent);
};

exports.deleteEvent = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid event ID');
  }

  const event = await Event.findById(id);
  if (!event) {
    res.status(404);
    throw new Error('Event not found');
  }

  await Event.findByIdAndDelete(id);
  res.json({ message: 'Event deleted successfully' });
};

exports.searchEvents = async (req, res) => {
  const { query } = req.query;

  if (!query || query.trim().length === 0) {
    res.status(400);
    throw new Error('Search query is required');
  }

  const events = await Event.find({
    $or: [
      { title: { $regex: query, $options: 'i' } },
      { venue: { $regex: query, $options: 'i' } },
      { description: { $regex: query, $options: 'i' } },
    ],
  });

  res.json(events);
};

exports.getAllBookings = async (req, res) => {
  const bookings = await Booking.find()
    .populate('event', 'title venue date price')
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  res.json(bookings);
};

exports.searchBookings = async (req, res) => {
  const { query } = req.query;

  if (!query || query.trim().length === 0) {
    res.status(400);
    throw new Error('Search query is required');
  }

  const bookings = await Booking.find({
    $or: [
      { name: { $regex: query, $options: 'i' } },
      { email: { $regex: query, $options: 'i' } },
      { phone: { $regex: query, $options: 'i' } },
    ],
  })
    .populate('event', 'title venue date price')
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  res.json(bookings);
};

exports.getAllUsers = async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
};

exports.searchUsers = async (req, res) => {
  const { query } = req.query;

  if (!query || query.trim().length === 0) {
    res.status(400);
    throw new Error('Search query is required');
  }

  const users = await User.find({
    $or: [
      { name: { $regex: query, $options: 'i' } },
      { email: { $regex: query, $options: 'i' } },
    ],
  })
    .select('-password')
    .sort({ createdAt: -1 });

  res.json(users);
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid user ID');
  }

  if (id === req.user._id.toString()) {
    res.status(400);
    throw new Error('Cannot delete your own account');
  }

  const user = await User.findById(id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  await User.findByIdAndDelete(id);
  res.json({ message: 'User deleted successfully' });
};

exports.getAllPayments = async (req, res) => {
  const payments = await Payment.find()
    .populate('booking', 'name email event totalPrice')
    .sort({ createdAt: -1 });

  res.json(payments);
};

exports.searchPayments = async (req, res) => {
  const { query } = req.query;

  if (!query || query.trim().length === 0) {
    res.status(400);
    throw new Error('Search query is required');
  }

  const payments = await Payment.find({
    $or: [
      { transactionId: { $regex: query, $options: 'i' } },
      { method: { $regex: query, $options: 'i' } },
    ],
  })
    .populate('booking', 'name email event totalPrice')
    .sort({ createdAt: -1 });

  res.json(payments);
};

exports.getAllMessages = async (req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.json(messages);
};

exports.searchMessages = async (req, res) => {
  const { query } = req.query;

  if (!query || query.trim().length === 0) {
    res.status(400);
    throw new Error('Search query is required');
  }

  const messages = await ContactMessage.find({
    $or: [
      { name: { $regex: query, $options: 'i' } },
      { email: { $regex: query, $options: 'i' } },
      { message: { $regex: query, $options: 'i' } },
    ],
  }).sort({ createdAt: -1 });

  res.json(messages);
};

exports.deleteMessage = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid message ID');
  }

  const message = await ContactMessage.findById(id);
  if (!message) {
    res.status(404);
    throw new Error('Message not found');
  }

  await ContactMessage.findByIdAndDelete(id);
  res.json({ message: 'Message deleted successfully' });
};
