// backend/controllers/roomController.js
const Room = require('../models/Room');

// Create new room (admin)
exports.createRoom = async (req, res) => {
  const { title, type, price, description } = req.body;
  const image = req.file?.path;

  try {
    const room = new Room({
      title,
      type,
      price,
      description,
      image
    });

    await room.save();
    res.status(201).json({ message: 'Room created successfully', room });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create room', error: error.message });
  }
};

// Get all rooms
exports.getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find().sort({ createdAt: -1 });
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch rooms', error: error.message });
  }
};

// Get single room by ID
exports.getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found' });
    res.json(room);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching room', error: error.message });
  }
};

// Update room
exports.updateRoom = async (req, res) => {
  try {
    const updated = await Room.findByIdAndUpdate(
      req.params.id,
      { ...req.body, image: req.file?.path },
      { new: true }
    );
    res.json({ message: 'Room updated', room: updated });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update room', error: error.message });
  }
};

// Delete room
exports.deleteRoom = async (req, res) => {
  try {
    await Room.findByIdAndDelete(req.params.id);
    res.json({ message: 'Room deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete room', error: error.message });
  }
};
