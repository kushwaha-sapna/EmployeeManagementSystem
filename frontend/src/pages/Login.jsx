

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function Login({ setUser }) {
  const [isRegistering, setIsRegistering] = useState(false); // Toggle between Login and Register
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('admin'); // Default role for first signup
  const [designation, setDesignation] = useState('');
  const [salary, setSalary] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  // Handle Login Flow via UI
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid Email or Password');
    }
  };

  // Handle Register Flow DIRECTLY via UI
  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await API.post('/auth/register', { 
        name, 
        email, 
        password, 
        role, 
        designation: designation || 'Manager', 
        salary: Number(salary) || 100000 
      });
      setMessage('Account Created Successfully! 🎉 Now switch to Login.');
      // Clear fields
      setName(''); setEmail(''); setPassword(''); setDesignation(''); setSalary('');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          {isRegistering ? 'Create Account' : 'EMS Portal Login'}
        </h2>
        
        {error && <p className="text-red-500 bg-red-50 p-2 rounded mb-4 text-center text-sm font-semibold">{error}</p>}
        {message && <p className="text-green-500 bg-green-50 p-2 rounded mb-4 text-center text-sm font-semibold">{message}</p>}

        {!isRegistering ? (
          /* ================= LOGIN FORM ================= */
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition duration-200 text-sm">
              Sign In
            </button>
            <div className="text-center mt-4">
              <p className="text-xs text-gray-500">
                New setup?{' '}
                <button type="button" onClick={() => setIsRegistering(true)} className="text-blue-600 font-bold hover:underline">
                  Create First Admin Account
                </button>
              </p>
            </div>
          </form>
        ) : (
          /* ================= REGISTER FORM ================= */
          <form onSubmit={handleRegister} className="space-y-3">
            <div>
              <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required 
                className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"/>
            </div>
            <div>
              <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required 
                className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"/>
            </div>
            <div>
              <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required 
                className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"/>
            </div>
            <div>
              <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none">
                <option value="admin">Role: Admin (For management)</option>
                <option value="employee">Role: Employee (Staff)</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input type="text" placeholder="Designation" value={designation} onChange={(e) => setDesignation(e.target.value)} 
                className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"/>
              <input type="number" placeholder="Salary" value={salary} onChange={(e) => setSalary(e.target.value)} 
                className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"/>
            </div>
            <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg text-sm transition">
              Sign Up
            </button>
            <div className="text-center mt-3">
              <button type="button" onClick={() => setIsRegistering(false)} className="text-xs text-blue-600 font-bold hover:underline">
                Back to Login Screen
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}