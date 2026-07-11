const { validationResult } = require('express-validator');
const ContactMessage = require('../models/ContactMessage');

exports.saveContactMessage = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array().map((err) => err.msg).join(', '));
  }

  const { name, email, message } = req.body;

  const contactMessage = await ContactMessage.create({ name, email, message });
  res.status(201).json(contactMessage);
};
