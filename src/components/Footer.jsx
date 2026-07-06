import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-color)',
        padding: '3rem 0',
        backgroundColor: 'var(--bg-secondary)',
        transition: 'var(--transition-smooth)',
        textAlign: 'center',
        marginTop: 'auto'
      }}
    >
      <div className="container">
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '1rem' }}>
          Dev<span className="gradient-text">Motion</span>
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', maxWidth: '450px', marginInline: 'auto' }}>
          Crafting modern, immersive digital experiences with premium UI/UX, seamless transitions, and flawless responsiveness.
        </p>

        {/* Social Icons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="btn-social" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', transition: 'var(--transition-fast)' }}><FiGithub /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn-social" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', transition: 'var(--transition-fast)' }}><FiLinkedin /></a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="btn-social" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', transition: 'var(--transition-fast)' }}><FiTwitter /></a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn-social" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', transition: 'var(--transition-fast)' }}><FiInstagram /></a>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          &copy; {new Date().getFullYear()} DevMotion. All rights reserved. Created with React & Framer Motion.
        </p>
      </div>

      <style>{`
        .btn-social:hover {
          color: var(--primary) !important;
          transform: translateY(-3px);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
