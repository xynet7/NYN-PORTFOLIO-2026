import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Experience.css';

const Experience = () => {
  const container = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 60%",
        end: "bottom 80%",
        scrub: 1
      }
    });

    // Draw the main timeline line
    tl.fromTo('.timeline-line', 
      { height: 0 },
      { height: '100%', ease: 'none' }
    );

    // Reveal items as the line passes them
    const items = gsap.utils.toArray('.timeline-item');
    items.forEach((item, index) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: "top 75%",
          toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: index % 2 === 0 ? 50 : -50,
        duration: 0.8,
        ease: "power3.out"
      });
    });

  }, { scope: container });

  return (
    <section className="experience-section" ref={container} id="experience">
      <div className="container">
        <h2 className="section-title">The Journey</h2>
        
        <div className="timeline">
          <div className="timeline-line"></div>
          
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-panel">
              <span className="timeline-date">Sep 2025 - Nov 2025</span>
              <h3>Web Development Intern</h3>
              <h4><a href="https://www.ijcc.in" target="_blank" rel="noreferrer">Indo-Japan Chamber of Commerce (IJCC)</a></h4>
              <p>
                Built the official IJCC website from scratch using React and Firebase. Implemented secure user authentication, integrated a payment gateway for subscriptions, and delivered an SEO-optimized UI.
              </p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-panel">
              <span className="timeline-date">Aug 2024 - May 2026</span>
              <h3>Master of Computer Applications (MCA)</h3>
              <h4>IMS Noida</h4>
              <p>Advanced studies in software engineering, modern web standards, and full stack web development architectures.</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-panel">
              <span className="timeline-date">Jan 2021 - Jan 2024</span>
              <h3>Bachelor of Computer Applications (BCA)</h3>
              <h4>IGNOU</h4>
              <p>Strong foundation in Data Structures, Algorithms, Operating Systems, and core programming paradigms.</p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-panel">
              <span className="timeline-date">Certifications</span>
              <h3>Professional Credentials</h3>
              <h4>Oracle & IIT Bombay</h4>
              <p>
                <strong>Oracle AI Foundations Associate</strong> — Oracle University<br/>
                <strong>C Programming Certification</strong> — IIT Bombay
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
