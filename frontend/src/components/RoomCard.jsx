// src/components/RoomCard.jsx
import { Link } from 'react-router-dom';

export default function RoomCard({ room }) {
  return (
    <div className="border rounded shadow hover:shadow-lg transition p-4">
      <img src={`http://localhost:5000/${room.image}`} alt={room.title} className="h-48 w-full object-cover rounded" />
      <h3 className="text-xl font-semibold mt-2">{room.title}</h3>
      <p className="text-gray-600">{room.type} Room</p>
      <p className="text-green-600 font-bold mt-1">₹ {room.price}</p>
      <p className="text-sm text-gray-500 mt-1">{room.description}</p>
      <Link to={`/book/${room._id}`}>
        <button className="mt-3 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700">
          Book Now
        </button>
      </Link>
    </div>
  );
}
