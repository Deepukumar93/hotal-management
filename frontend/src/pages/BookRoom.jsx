// src/pages/BookRoom.jsx
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from '../services/api';
import useAuth from '../hooks/useAuth';

export default function BookRoom() {
  const { roomId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [room, setRoom] = useState(null);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [days, setDays] = useState(1);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await API.get(`/rooms/${roomId}`);
        setRoom(res.data);
      } catch (err) {
        alert('Failed to fetch room details');
      }
    };
    fetchRoom();
  }, [roomId]);

  useEffect(() => {
    if (checkInDate && checkOutDate) {
      const inDate = new Date(checkInDate);
      const outDate = new Date(checkOutDate);
      const diffTime = outDate - inDate;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDays(diffDays > 0 ? diffDays : 1);
    }
  }, [checkInDate, checkOutDate]);

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      await API.post('/bookings', {
        room: roomId,
        checkInDate,
        checkOutDate,
        totalPrice: days * room.price,
      });
      alert('Booking successful!');
      navigate('/dashboard/user');
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    }
  };

  if (!room) return <p>Loading room details...</p>;

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-2">{room.title}</h2>
      <p className="text-gray-600 mb-2">Type: {room.type}</p>
      <p className="text-gray-600 mb-4">Price per night: ₹{room.price}</p>

      <form onSubmit={handleBooking} className="space-y-4">
        <div>
          <label className="block">Check-in Date:</label>
          <input
            type="date"
            value={checkInDate}
            onChange={(e) => setCheckInDate(e.target.value)}
            required
            className="w-full border p-2"
          />
        </div>
        <div>
          <label className="block">Check-out Date:</label>
          <input
            type="date"
            value={checkOutDate}
            onChange={(e) => setCheckOutDate(e.target.value)}
            required
            className="w-full border p-2"
          />
        </div>
        <div>
          <p>Total nights: <strong>{days}</strong></p>
          <p>Total Price: <strong>₹{room.price * days}</strong></p>
        </div>
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}
