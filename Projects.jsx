import React from 'react';

export default function Projects() {
  const projects = [
    {
      title: 'Sign Language to Voice Converter',
      category: 'AI & Machine Learning',
      description: 'An innovative AI model that translates hand sign gestures into spoken voice output in real-time. Built using Python, TensorFlow, and OpenCV to assist the hearing-impaired community.',
      tech: ['Python', 'TensorFlow', 'OpenCV', 'TTS'],
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Bank Management System',
      category: 'Java Development',
      description: 'A robust desktop application for managing banking operations including account creation, deposits, withdrawals, and transaction history. Features a secure login system and database integration.',
      tech: ['Java', 'Swing', 'MySQL', 'JDBC'],
      gradient: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <div key={index} className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className={`h-48 bg-gradient-to-r ${project.gradient} p-8 flex items-center justify-center`}>
                <h3 className="text-white text-2xl font-bold text-center">{project.title}</h3>
              </div>
              <div className="p-8">
                <span className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                  {project.category}
                </span>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs font-medium text-gray-500 border px-2 py-1 rounded">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}