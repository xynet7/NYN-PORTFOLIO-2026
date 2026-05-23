import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Hero.css';

const Hero = () => {
  const container = useRef(null);
  
  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Animate the name letters/words
    tl.from('.hero-text span', {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: 'power4.out',
      delay: 0.2
    });
    
    // Animate the role
    tl.from('.hero-role', {
      opacity: 0,
      y: 20,
      duration: 1,
      ease: 'power2.out',
      letterSpacing: '10px'
    }, "-=0.8");

    // Parallax effect on scroll
    gsap.to('.hero-bg', {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: container.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.to('.hero-content', {
      yPercent: 50,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: container.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

  }, { scope: container });

  return (
    <section className="hero-section" ref={container}>
      <div className="hero-bg"></div>
      <div className="hero-content container">
        <h1 className="hero-text">
          <span>NAYAN</span>
          <br/>
          <span className="accent">MITRA</span>
        </h1>
        <p className="hero-role">FULL STACK DEV</p>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
