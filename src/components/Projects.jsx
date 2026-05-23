import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: "IntelliMeet AI",
    subtitle: "AI-Powered Video Calling",
    image: "/intellimeet-preview.jpg",
    link: "https://intelli-meet-five.vercel.app",
    description: "Peer-to-peer WebRTC video/audio calling with an integrated AI voice layer (STT/TTS) and a real-time AI co-pilot. Powered by a scalable Node.js/WebSocket signaling server."
  },
  {
    id: 2,
    title: "IJCC Official Webpage",
    subtitle: "Full Stack CMS",
    image: "/ijcc-preview.jpg",
    link: "https://www.ijcc.in",
    description: "End-to-end web solution with secure authentication, payment gateway integration, and responsive design using React & Firebase."
  },
  {
    id: 3,
    title: "Master AI Bot",
    subtitle: "Modular AI Chatbot",
    image: "/master-bot.png",
    link: "https://github.com/xynet7/MEDI-AI-BOTT.git",
    description: "Modular AI chatbot leveraging NLP and API-based knowledge fetching. Designed for seamless integration into web apps."
  }
];

const Projects = () => {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();
    
    // Only apply horizontal scroll on desktop
    mm.add("(min-width: 768px)", () => {
      const panels = gsap.utils.toArray('.project-panel');
      
      if (panels.length > 1) {
        gsap.to(wrapperRef.current, {
          xPercent: -100 * (panels.length - 1) / panels.length,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            pin: true,
            scrub: 1,
            snap: 1 / (panels.length - 1),
            end: () => "+=" + wrapperRef.current.offsetWidth
          }
        });
      }
    });
  }, { scope: sectionRef });

  return (
    <section className="projects-section" ref={sectionRef} id="projects">
      <h2 className="section-title projects-title">Featured Work</h2>
      {/* Set dynamic width via CSS var for media query use */}
      <div className="projects-wrapper" ref={wrapperRef} style={{ '--project-count': projects.length }}>
        {projects.map((project) => (
          <div key={project.id} className="project-panel">
            <div className="project-card glass-panel">
              <div className="project-image-container">
                {project.image ? (
                  <img src={project.image} alt={project.title} className="project-image" />
                ) : (
                  <div className="project-placeholder">
                    <span>Preview Available Soon</span>
                  </div>
                )}
              </div>
              <div className="project-info">
                <div className="project-details">
                  <h3>{project.title}</h3>
                  <h4>{project.subtitle}</h4>
                  <p>{project.description}</p>
                </div>
                <a href={project.link} target="_blank" rel="noreferrer" className="view-btn">
                  View Project
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
