// src/pages/Home.jsx
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to HotelApp 🏨</h1>
      <p className="text-lg text-gray-700 mb-6">Book your stay at the best hotels with ease and comfort.</p>
      <Link to="/rooms">
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          View Rooms
        </button>
      </Link>
    </div>
  );
}
