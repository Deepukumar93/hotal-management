// src/pages/Dashboard/AdminDashboard.jsx
import { useEffect, useState } from 'react';
import API from '../../services/api';

export default function AdminDashboard() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    title: '',
    type: '',
    price: '',
    description: '',
    image: null
  });

  const fetchRooms = async () => {
    try {
      const res = await API.get('/rooms');
      setRooms(res.data);
    } catch (err) {
      alert('Failed to fetch rooms');
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setForm({ ...form, image: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (const key in form) {
      formData.append(key, form[key]);
    }

    try {
      await API.post('/rooms', formData);
      alert('Room added successfully!');
      setForm({ title: '', type: '', price: '', description: '', image: null });
      fetchRooms();
    } catch (err) {
      alert('Failed to add room');
    }
  };

  const deleteRoom = async (id) => {
    try {
      await API.delete(`/rooms/${id}`);
      fetchRooms();
    } catch (err) {
      alert('Failed to delete room');
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-8 space-y-4">
        <h3 className="text-lg font-semibold">Add New Room</h3>
        <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Title" required className="w-full border p-2" />
        <input type="text" name="type" value={form.type} onChange={handleChange} placeholder="Type (AC/Non-AC)" required className="w-full border p-2" />
        <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Price" required className="w-full border p-2" />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full border p-2" />
        <input type="file" name="image" onChange={handleChange} required className="w-full" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add Room</button>
      </form>

      <div>
        <h3 className="text-xl font-semibold mb-2">All Rooms</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {rooms.map(room => (
            <div key={room._id} className="p-4 border rounded shadow">
              <img src={`http://localhost:5000/${room.image}`} alt={room.title} className="h-32 w-full object-cover rounded" />
              <h4 className="text-lg font-bold">{room.title}</h4>
              <p>{room.type} - ₹{room.price}</p>
              <p className="text-sm text-gray-600">{room.description}</p>
              <button onClick={() => deleteRoom(room._id)} className="mt-2 bg-red-600 text-white px-3 py-1 rounded">Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
