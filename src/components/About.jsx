import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './About.css';

const About = () => {
  const container = useRef(null);

  useGSAP(() => {
    const textElements = gsap.utils.toArray('.about-text p');
    
    textElements.forEach((text) => {
      gsap.from(text, {
        scrollTrigger: {
          trigger: text,
          start: "top 80%",
          end: "top 50%",
          scrub: 1
        },
        y: 50,
        opacity: 0,
        filter: 'blur(10px)'
      });
    });

  }, { scope: container });

  return (
    <section className="about-section" ref={container} id="about">
      <div className="container">
        <h2 className="section-title">Who Am I</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I am a passionate <strong>Full Stack Developer</strong> skilled in React, Next.js, and Firebase, with a strong focus on building responsive, performant, and user-centric web applications.
            </p>
            <p>
              Experienced in end-to-end development — from crafting clean, intuitive UIs to integrating backend services, authentication, and payment systems.
            </p>
            <p>
              Driven by a love for clean code, modern web standards, and shipping real-world products that solve actual problems.
            </p>
          </div>
          <div className="about-visual">
            <div className="glow-sphere"></div>
            <div className="glass-card profile-card">
              <div className="profile-image-wrapper">
                <img src="/profile.jpg" alt="Nayan Mitra" className="profile-img" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
