import React from 'react';
import { Briefcase, Award, Presentation } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title">Experience & Achievements</h2>
        
        <div className="experience-grid">
          {/* Internship */}
          <div className="exp-column">
            <h3 className="column-title">
              <Briefcase size={24} className="icon-primary" /> Internships
            </h3>
            <div className="exp-card card">
              <div className="exp-header">
                <h4>Java Development Intern</h4>
                <span className="exp-date">May 2025 – July 2025</span>
              </div>
              <p className="exp-company">Place Mantra Private Limited</p>
              <ul className="exp-list">
                <li>Collaborated on multiple Java-based enterprise applications to improve backend efficiency.</li>
                <li>Architected and developed a comprehensive Bank Management System module utilizing core Object-Oriented Principles.</li>
                <li>Enhanced problem-solving skills through code reviews and agile development practices.</li>
              </ul>
            </div>
          </div>

          {/* Workshops */}
          <div className="exp-column">
            <h3 className="column-title">
              <Presentation size={24} className="icon-primary" /> Workshops & Activities
            </h3>
            <div className="workshop-card card">
              <ul className="workshop-list">
                <li><strong>Full Stack Development Workshop:</strong> Hands-on training in modern web technologies and frameworks.</li>
                <li><strong>Red Hat Linux Workshop:</strong> Practical experience in Linux system administration and command-line operations.</li>
                <li><strong>Cyber Security Workshop:</strong> Explored fundamental concepts of digital security, threats, and mitigation.</li>
                <li><strong>Smart India Hackathon:</strong> Participated in competitive problem-solving to build real-world software solutions.</li>
              </ul>
            </div>
          </div>

          {/* Achievements/Certifications */}
          <div className="exp-column">
            <h3 className="column-title">
              <Award size={24} className="icon-primary" /> Certifications & Achievements
            </h3>
            <div className="cert-grid">
              <div className="cert-card card">
                <h5>NPTEL Data Science using Python</h5>
                <span className="cert-meta">Score: 77%</span>
              </div>
              <div className="cert-card card">
                <h5>Cisco Python Essentials</h5>
                <span className="cert-meta">Completed</span>
              </div>
              <div className="cert-card card">
                <h5>LSRW (Silver)</h5>
                <span className="cert-meta">Medalist</span>
              </div>
              <div className="cert-card card">
                <h5>Personality Development & Behaviour Skills</h5>
                <span className="cert-meta">Elite Status</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
