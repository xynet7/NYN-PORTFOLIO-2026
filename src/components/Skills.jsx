import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Skills.css';

const skillCategories = [
  {
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "C++", "C", "Python"]
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Bootstrap", "Tailwind CSS"]
  },
  {
    title: "Backend & Database",
    skills: ["Node.js", "Express", "MongoDB", "SQL"]
  },
  {
    title: "Cloud & Tools",
    skills: ["AWS EC2", "Git & GitHub"]
  },
  {
    title: "Specializations",
    skills: ["AI Foundationals", "NumPy"]
  }
];

const Skills = () => {
  const container = useRef(null);

  useGSAP(() => {
    // Simple, bulletproof stagger animation that guarantees visibility at the end
    gsap.fromTo('.skill-category', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.15, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
        }
      }
    );
  }, { scope: container });

  return (
    <section className="skills-section" ref={container} id="skills">
      <div className="container">
        <h2 className="section-title">The Arsenal</h2>
        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category" style={{ opacity: 1 }}>
              <h3>{category.title}</h3>
              <div className="tags-container">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-tag">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
