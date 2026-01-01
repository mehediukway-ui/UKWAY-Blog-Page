const express = require('express');
const router = express.Router();
const University = require('../models/University');

// Get all universities
router.get('/all', async (req, res) => {
  try {
    const universities = await University.find();
    res.json(universities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add university
router.post('/add-university', async (req, res) => {
  const university = new University(req.body);
  try {
    const newUniversity = await university.save();
    res.status(201).json(newUniversity);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Edit university
router.patch('/:id', async (req, res) => {
  try {
    const university = await University.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(university);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete university
router.delete('/:id', async (req, res) => {
  try {
    await University.findByIdAndDelete(req.params.id);
    res.json({ message: 'University deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add review
router.post('/review/:universityId', async (req, res) => {
  try {
    const university = await University.findById(req.params.universityId);
    university.reviews.push(req.body);
    await university.save();
    res.status(201).json(university);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;