import React from 'react';
import { ExternalLink, Github, FolderGit2 } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "Bank Management System",
      description: "A comprehensive banking application developed using Java. Features include account creation, secure deposit and withdrawal functionalities, and robust transaction management built entirely on scalable Object-Oriented Programming (OOP) concepts.",
      tags: ["Java", "OOP"],
      status: "Completed",
      github: "https://github.com/placeholder-bms"
    },
    {
      title: "Sign Language to Voice Converter",
      description: "An innovative real-time gesture recognition system. Utilizes MediaPipe for hand tracking and an LSTM neural network model to accurately translate continuous sign language gestures into spoken audio, bridging the communication gap.",
      tags: ["Python", "MediaPipe", "LSTM", "Deep Learning"],
      status: "Ongoing",
      github: "https://github.com/rajyalakshmigali"
    },
    {
      title: "Personal Portfolio",
      description: "A professional, responsive portfolio website featuring a modern aesthetic with smooth animations and a custom color palette. Built to showcase technical expertise and academic achievements.",
      tags: ["React", "Vite", "Vanilla CSS", "Lucide Icons"],
      status: "Completed",
      github: "https://github.com/rajyalakshmigali"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="projects-subtitle">Recent work and ongoing developments</p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card card">
              <div className="project-header">
                <FolderGit2 className="project-icon" size={40} />
                <div className="project-links">
                  {project.title !== "Sign Language to Voice Converter" && (
                    <>
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link" aria-label="Github Repo">
                        <Github size={20} />
                      </a>
                      <a href="#" className="project-link" aria-label="Live Demo">
                        <ExternalLink size={20} />
                      </a>
                    </>
                  )}
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-title-wrapper">
                  <h3>{project.title}</h3>
                  <span className={`status-badge ${project.status.toLowerCase()}`}>
                    {project.status}
                  </span>
                </div>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
