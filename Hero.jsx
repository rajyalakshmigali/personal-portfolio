import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="container mx-auto px-6 text-center">
        <div className="animate-fade-in">
          <h2 className="text-xl md:text-2xl text-indigo-600 font-semibold mb-4">Hello, I'm</h2>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Rajya Lakshmi
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            AI & ML Student | Java Developer
          </p>
          <div className="flex justify-center gap-4">
            <a href="#projects" className="btn btn-primary px-8 py-3 rounded-full">
              View Projects
            </a>
            <a href="#contact" className="btn btn-outline px-8 py-3 rounded-full hover:bg-indigo-50">
              Contact Me
            </a>
          </div>
        </div>
        
        {/* Animated Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}