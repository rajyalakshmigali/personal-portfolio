import React from 'react';
import { Github, Linkedin, Code2 } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>Rajya Lakshmi Gali</h3>

          </div>
          
          <div className="footer-socials">
            <a href="https://github.com/rajyalakshmigali" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <Linkedin size={20} />
            </a>
            <a href="https://leetcode.com/u/rajyalakshmigali_123/" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <Code2 size={20} />
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
