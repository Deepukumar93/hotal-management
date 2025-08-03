// src/pages/Rooms.jsx
import { useEffect, useState } from 'react';
import API from '../services/api';
import RoomCard from '../components/RoomCard';

export default function Rooms() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await API.get('/rooms');
        setRooms(res.data);
      } catch (err) {
        alert('Failed to load rooms');
      }
    };

    fetchRooms();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Available Rooms</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rooms.length ? (
          rooms.map((room) => <RoomCard key={room._id} room={room} />)
        ) : (
          <p>No rooms available.</p>
        )}
      </div>
    </div>
  );
}
