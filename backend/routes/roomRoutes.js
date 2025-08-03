// backend/routes/roomRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { createRoom, getAllRooms, getRoomById, updateRoom, deleteRoom } = require('../controllers/roomController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// Setup multer for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Routes
router.get('/', getAllRooms);
router.get('/:id', getRoomById);
router.post('/', authMiddleware, adminMiddleware, upload.single('image'), createRoom);
router.put('/:id', authMiddleware, adminMiddleware, upload.single('image'), updateRoom);
router.delete('/:id', authMiddleware, adminMiddleware, deleteRoom);

module.exports = router;
