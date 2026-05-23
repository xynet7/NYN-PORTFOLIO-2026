import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section" id="contact">
      <div className="container footer-content">
        <div className="footer-top">
          <h2 className="footer-title">Let's Connect</h2>
          <p className="footer-subtitle">Open to opportunities, collaborations, and conversations.</p>
        </div>
        
        <div className="social-links">
          <a href="https://github.com/xynet7" target="_blank" rel="noreferrer" className="social-link">
            <FaGithub size={32} />
            <span>GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/nynmitra" target="_blank" rel="noreferrer" className="social-link">
            <FaLinkedin size={32} />
            <span>LinkedIn</span>
          </a>
          <a href="https://instagram.com/_nynmitra" target="_blank" rel="noreferrer" className="social-link">
            <FaInstagram size={32} />
            <span>Instagram</span>
          </a>
          <a href="mailto:nayanmitra777@gmail.com" className="social-link">
            <FaEnvelope size={32} />
            <span>Email</span>
          </a>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Nayan Mitra. Built with React & GSAP.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
