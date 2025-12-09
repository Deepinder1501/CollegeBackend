const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

router.get('/', async (req, res) => {
  try {
    let filter = {};
    if (req.query.name) {
      filter.name = { $regex: req.query.name, $options: 'i' }; 
    }
    if (req.query.date) {
      filter.date = req.query.date;
    }
    const events = await Event.find(filter);
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong while fetching events" });
  }
});

// GET an event by ID
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).send('Event not found');
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong while fetching the event" });
  }
});

// POST new event
router.post('/', async (req, res) => {
  try {
    const newEvent = new Event({
      name: req.body.name,
      date: req.body.date
    });
    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong while adding the event" });
  }
});

// UPDATE event by ID
router.put('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).send('Event not found');

    event.name = req.body.name || event.name;
    event.date = req.body.date || event.date;

    await event.save();
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong while updating the event" });
  }
});

// DELETE event by ID
router.delete('/:id', async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).send('Event not found');

    res.json(event);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong while deleting the event" });
  }
});

module.exports = router;
