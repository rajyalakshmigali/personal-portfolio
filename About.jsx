import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="section-title">About Me</h2>
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2">
            <div className="bg-indigo-100 rounded-2xl p-8 transform hover:scale-[1.02] transition-transform duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Career Objective</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Passionate and dedicated AI & ML student with a strong foundation in Java programming. 
                Eager to leverage my skills in machine learning algorithms and software development to build 
                innovative solutions. Looking for opportunities to grow as a developer and contribute to impactful projects.
              </p>
            </div>
          </div>

          <div className="w-full md:w-1/2 space-y-6">
            <div className="card border-l-4 border-l-indigo-600">
              <h3 className="text-xl font-bold text-gray-800">Education</h3>
              <p className="text-gray-600 mt-2">B.Tech in Artificial Intelligence & Machine Learning</p>
              <p className="text-indigo-500 font-medium">2021 - Present</p>
              <p className="text-sm text-gray-500 mt-1">Consistent academic performer with strong problem-solving skills.</p>
            </div>

            <div className="card border-l-4 border-l-purple-600">
              <h3 className="text-xl font-bold text-gray-800">Interests</h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {['Machine Learning', 'Java Development', 'Web Development', 'Problem Solving'].map(item => (
                  <span key={item} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}