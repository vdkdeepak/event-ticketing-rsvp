const Event = require('../models/Event');
const { getFallbackEvents } = require('../services/seedService');

exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (error) {
    console.warn('Event lookup failed, returning fallback data:', error.message);
    res.json(getFallbackEvents());
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      const fallbackEvents = getFallbackEvents();
      const fallbackEvent = fallbackEvents.find((item) => item._id?.toString() === req.params.id);

      if (!fallbackEvent) {
        res.status(404);
        throw new Error('Event not found');
      }

      return res.json(fallbackEvent);
    }

    return res.json(event);
  } catch (error) {
    console.warn('Event lookup by id failed:', error.message);
    res.status(404).json({ message: 'Event not found' });
  }
};
