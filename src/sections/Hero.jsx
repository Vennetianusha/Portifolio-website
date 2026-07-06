import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiArrowRight } from 'react-icons/fi';

const Hero = () => {
  const socialLinks = [
    { icon: <FiGithub />, href: 'https://github.com' },
    { icon: <FiLinkedin />, href: 'https://linkedin.com' },
    { icon: <FiTwitter />, href: 'https://twitter.com' },
  ];

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '5rem',
      }}
    >
      {/* Background Animated Circles */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              borderRadius: '50%',
              background: 'var(--primary-glow)',
              filter: 'blur(40px)',
              width: Math.random() * 200 + 100,
              height: Math.random() * 200 + 100,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25, 0],
              y: [0, Math.random() * 50 - 25, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem', alignItems: 'center' }} className="hero-grid">
        {/* Text Area */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.span
            style={{
              fontSize: '1rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: 'var(--primary)',
              display: 'inline-block',
              marginBottom: '1rem'
            }}
          >
            Available for Freelance & Full-time Roles
          </motion.span>

          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Hi, I'm <span className="gradient-text">Anusha Pavani Venneti</span>
            <br />
            <span style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: 'var(--text-primary)' }}>Full Stack Developer</span>
          </h1>

          {/* Typing animation or brief text */}
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px' }}>
            I specialize in crafting premium web applications with elegant designs, interactive animations, and responsive architectures. Let's turn ideas into high-performance digital products.
          </p>

          {/* Call-to-actions */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <a href="#projects" className="btn btn-primary">
              View Work <FiArrowRight />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let's Talk
            </a>
          </div>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
              Follow Me
            </span>
            <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--border-color)' }}></div>
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3, color: 'var(--primary)' }}
                style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', display: 'flex' }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Profile Graphic Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
          className="hero-image-container"
        >
          {/* Avatar sphere */}
          <motion.div
            style={{
              position: 'relative',
              width: '320px',
              height: '320px',
              borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
              background: 'linear-gradient(45deg, var(--primary), var(--secondary))',
              boxShadow: '0 20px 40px -10px var(--primary-glow)',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            animate={{
              borderRadius: [
                '30% 70% 70% 30% / 30% 30% 70% 70%',
                '50% 50% 30% 70% / 50% 60% 40% 50%',
                '30% 70% 70% 30% / 30% 30% 70% 70%'
              ]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            {/* Displaying an elegant code layout instead of a broken avatar placeholder */}
            <div style={{ color: 'white', textAlign: 'left', fontFamily: 'monospace', fontSize: '0.85rem', padding: '2rem', opacity: 0.9 }}>
              <span style={{ color: '#fef08a' }}>const</span> developer = &#123;
              <br />
              &nbsp;&nbsp;name: <span style={{ color: '#a7f3d0' }}>'Anusha Pavani'</span>,
              <br />
              &nbsp;&nbsp;role: <span style={{ color: '#a7f3d0' }}>'Full Stack'</span>,
              <br />
              &nbsp;&nbsp;skills: [<span style={{ color: '#f472b6' }}>'React'</span>, <span style={{ color: '#f472b6' }}>'Node'</span>, <span style={{ color: '#f472b6' }}>'AI'</span>],
              <br />
              &nbsp;&nbsp;creative: <span style={{ color: '#60a5fa' }}>true</span>,
              <br />
              &nbsp;&nbsp;passionate: <span style={{ color: '#60a5fa' }}>true</span>
              <br />
              &#125;;
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2rem;
          align-items: center;
          width: 100%;
        }
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
            gap: 3rem;
          }
          .hero-image-container {
            order: -1;
          }
          .hero-image-container div {
            width: 250px !important;
            height: 250px !important;
          }
          div[style*="justifyContent: 'center'"] {
            justify-content: center !important;
          }
          div[style*="alignItems: 'center'"] {
            align-items: center !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
