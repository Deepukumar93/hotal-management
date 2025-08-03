// src/pages/Dashboard/UserDashboard.jsx
import { useEffect, useState } from 'react';
import API from '../../services/api';
import useAuth from '../../hooks/useAuth';

export default function UserDashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await API.get('/bookings/my');
        setBookings(res.data);
      } catch (err) {
        alert('Failed to load your bookings');
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>

      {bookings.length === 0 ? (
        <p>You have no bookings yet.</p>
      ) : (
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <div key={booking._id} className="p-4 border rounded shadow">
              <h3 className="text-xl font-semibold">{booking.room?.title}</h3>
              <p>Check-in: {new Date(booking.checkInDate).toLocaleDateString()}</p>
              <p>Check-out: {new Date(booking.checkOutDate).toLocaleDateString()}</p>
              <p className="text-green-600 font-bold">Total: ₹{booking.totalPrice}</p>
              <p className="text-sm text-gray-500">Status: {booking.paymentStatus || 'Pending'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
