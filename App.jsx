import React from 'react';
import Home from './pages/Home';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar />
      <Home />
    </div>
  )
}