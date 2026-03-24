import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 text-center">
      <div className="container mx-auto px-6">
        <p>&copy; {new Date().getFullYear()} Rajya Lakshmi. Built with React & Tailwind.</p>
      </div>
    </footer>
  );
}