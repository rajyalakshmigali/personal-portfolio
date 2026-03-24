import React from 'react';
import { GraduationCap, Terminal } from 'lucide-react';
import './About.css';

const About = () => {
  const education = [
    {
      degree: "B.Tech in CSE (AI & ML)",
      institution: "Lakireddy Balireddy College of Engineering",
      score: "CGPA: 8.6",
      year: "Current",
    },
    {
      degree: "Pre-University",
      institution: "Narayana Junior College",
      score: "97%",
      year: "Completed",
    },
    {
      degree: "High School (10th Standard)",
      institution: "Vinuthna School",
      score: "99%",
      year: "Completed",
    }
  ];

  return (
    <section id="education" className="about-section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        
        <div className="about-content">
          <div className="about-text-wrapper card" style={{ marginBottom: '2rem' }}>
            <h3 className="about-subtitle">
              <Terminal size={24} className="icon-primary" /> 
              Software Developer
            </h3>
            <p>
              I am a dedicated Computer Science and Engineering student specializing in AI & ML. 
              My passion lies in <strong>software development</strong>, <strong>problem-solving</strong>, 
              and building impactful <strong>real-world projects</strong>. I constantly strive to write 
              clean, efficient code and explore new technologies to enhance my skill set.
            </p>
          </div>

          <div className="education-wrapper" style={{ width: '100%' }}>
            <h3 className="education-title">
              <GraduationCap size={24} className="icon-primary" /> 
              Education Journey
            </h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content card">
                    <h4>{edu.degree}</h4>
                    <p className="institution">{edu.institution}</p>
                    <div className="edu-meta">
                      <span className="score">{edu.score}</span>
                      <span className="year">{edu.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
