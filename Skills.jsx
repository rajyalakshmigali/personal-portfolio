import React from 'react';

export default function Skills() {
  const skills = [
    { name: 'Java', level: 'Advanced', color: 'bg-orange-100 text-orange-600' },
    { name: 'Python', level: 'Intermediate', color: 'bg-blue-100 text-blue-600' },
    { name: 'React.js', level: 'Intermediate', color: 'bg-cyan-100 text-cyan-600' },
    { name: 'Machine Learning', level: 'Intermediate', color: 'bg-green-100 text-green-600' },
    { name: 'SQL / MySQL', level: 'Advanced', color: 'bg-purple-100 text-purple-600' },
    { name: 'Tailwind CSS', level: 'Intermediate', color: 'bg-teal-100 text-teal-600' },
    { name: 'Git & GitHub', level: 'Intermediate', color: 'bg-gray-100 text-gray-600' },
    { name: 'HTML & CSS', level: 'Advanced', color: 'bg-red-100 text-red-600' },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Technical Skills</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center group"
            >
              <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center ${skill.color} group-hover:scale-110 transition-transform`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">{skill.name}</h3>
              <p className="text-sm text-gray-500">{skill.level}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 max-w-2xl mx-auto">
            Always learning and adapting to new technologies. Currently focusing on Deep Learning and Advanced Java concepts.
          </p>
        </div>
      </div>
    </section>
  );
}