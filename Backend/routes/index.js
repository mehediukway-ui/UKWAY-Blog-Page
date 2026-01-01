const express = require('express');
const router = express.Router();

// Import route modules
const universityRoutes = require('./university');
const authRoutes = require('./auth');
const blogRoutes = require('./blog');

// Use routes
router.use('/university', universityRoutes);
router.use('/auth', authRoutes);
router.use('/blog', blogRoutes);

module.exports = router;