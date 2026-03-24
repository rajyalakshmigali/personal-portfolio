import React from 'react';
import { Database, Code2, Layout, LayoutTemplate, Braces, TerminalSquare } from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Java",
      icon: <TerminalSquare size={32} />,
      color: "#e76f00"
    },
    {
      title: "Data Structures & Algorithms",
      icon: <Braces size={32} />,
      color: "#4f46e5"
    },
    {
      title: "Object-Oriented Programming",
      icon: <Code2 size={32} />,
      color: "#0ea5e9"
    },
    {
      title: "HTML5",
      icon: <LayoutTemplate size={32} />,
      color: "#e34f26"
    },
    {
      title: "CSS3",
      icon: <Layout size={32} />,
      color: "#264de4"
    },
    {
      title: "SQL (Basics)",
      icon: <Database size={32} />,
      color: "#f59e0b"
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <p className="skills-subtitle">Technologies and concepts I work with</p>
        
        <div className="skills-grid">
          {skillCategories.map((skill, index) => (
            <div key={index} className="skill-card card" style={{"--skill-color": skill.color}}>
              <div className="skill-icon-wrapper">
                {skill.icon}
              </div>
              <h3 className="skill-title">{skill.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
