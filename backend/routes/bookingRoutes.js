// backend/routes/bookingRoutes.js
const express = require('express');
const router = express.Router();
const {
  createBooking,
  getAllBookings,
  getMyBookings,
  deleteBooking
} = require('../controllers/bookingController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// Routes
router.post('/', authMiddleware, createBooking);
router.get('/my', authMiddleware, getMyBookings);
router.get('/', authMiddleware, adminMiddleware, getAllBookings);
router.delete('/:id', authMiddleware, adminMiddleware, deleteBooking);

module.exports = router;
