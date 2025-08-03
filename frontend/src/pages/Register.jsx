// src/pages/Register.jsx
import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await API.post('/auth/register', form);
      alert('Registration successful. Please login.');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white shadow rounded">
      <h2 className="text-2xl mb-4 font-bold">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Name" className="w-full border p-2" />
        <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="Email" className="w-full border p-2" />
        <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="Password" className="w-full border p-2" />
        <button type="submit" className="bg-green-600 text-white px-4 py-2">Register</button>
      </form>
    </div>
  );
}
