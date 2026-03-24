import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <span className="hero-greeting">Hello, I'm</span>
          <h1 className="hero-title">
            Rajya Lakshmi Gali
          </h1>
          <h2 className="hero-subtitle">
            Passionate to learn and explore new things. Problem solver and learner
          </h2>
          <p className="hero-desc">
            Motivated computer science student passionate about software development 
            and problem-solving.
          </p>
          
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="/resume.pdf" className="btn btn-outline" download="Rajya_Lakshmi_Resume.pdf">
              <Download size={18} /> Resume
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/rajyalakshmigali" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Linkedin size={24} />
            </a>
            <a href="https://leetcode.com/u/rajyalakshmigali_123/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Code2 size={24} />
            </a>
            <a href="mailto:rajyalakshmigali126@gmail.com" className="social-icon">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
