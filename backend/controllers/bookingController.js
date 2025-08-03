// backend/controllers/bookingController.js
const Booking = require('../models/Booking');
const Room = require('../models/Room');

exports.createBooking = async (req, res) => {
  const { room, checkInDate, checkOutDate, totalPrice } = req.body;

  try {
    const booking = new Booking({
      user: req.user.userId,
      room,
      checkInDate,
      checkOutDate,
      totalPrice,
      paymentStatus: 'paid' // you can change it to 'pending' if payment system is separate
    });

    await booking.save();

    res.status(201).json({ message: 'Booking successful', booking });
  } catch (error) {
    res.status(500).json({ message: 'Booking failed', error: error.message });
  }
};

// Get all bookings (admin)
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('room', 'title price');

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch bookings', error: error.message });
  }
};

// Get user bookings
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.userId })
      .populate('room', 'title price');

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch user bookings', error: error.message });
  }
};

// Delete booking (optional, admin only)
exports.deleteBooking = async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking cancelled' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete booking', error: error.message });
  }
};
