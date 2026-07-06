import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'Senior Full Stack Developer',
    company: 'PixelForge Studio',
    duration: '2024 - Present',
    desc: 'Led frontend development using Next.js & Framer Motion. Engineered real-time server telemetry views and optimized page speed by 40% using Code Splitting & lazy components.'
  },
  {
    role: 'Backend Engineering Intern',
    company: 'CloudStream Systems',
    duration: '2023 - 2024',
    desc: 'Developed RESTful services in Node.js/Express. Implemented caching mechanisms using Redis, resulting in a 30% reduction in database queries.'
  },
  {
    role: 'React Frontend Developer',
    company: 'LaunchPad Digital',
    duration: '2022 - 2023',
    desc: 'Collaborated on responsive design workflows, integrated third-party Auth systems (OAuth2, Firebase), and maintained modular component systems.'
  }
];

const Experience = () => {
  return (
    <section id="experience" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-secondary)', transition: 'var(--transition-smooth)' }}>
      <div className="container">
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ fontSize: '2.5rem', marginBottom: '1rem' }}
          >
            My <span className="gradient-text">Experience</span>
          </motion.h2>
          <div style={{ width: '50px', height: '3px', backgroundColor: 'var(--primary)', margin: '0 auto' }}></div>
        </div>

        {/* Timeline wrapper */}
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }} className="timeline-container">
          {/* Vertical Center Line */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: '2px',
              backgroundColor: 'var(--border-color)',
              transform: 'translateX(-50%)'
            }}
            className="timeline-line"
          />

          {/* Timeline Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    justifyContent: isEven ? 'flex-start' : 'flex-end',
                    width: '100%',
                    position: 'relative'
                  }}
                  className="timeline-item"
                >
                  {/* Timeline bullet dot */}
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '1.5rem',
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary)',
                      border: '4px solid var(--bg-secondary)',
                      transform: 'translateX(-50%)',
                      zIndex: 2,
                      boxShadow: '0 0 10px var(--primary)'
                    }}
                    className="timeline-dot"
                  />

                  {/* Card Content */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    className="glass-card"
                    style={{
                      width: '45%',
                      padding: '2rem',
                      borderRadius: '1rem',
                      boxShadow: 'var(--card-shadow)',
                    }}
                    className="timeline-card"
                  >
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)' }}>
                      {exp.duration}
                    </span>
                    <h3 style={{ fontSize: '1.2rem', margin: '0.25rem 0' }}>{exp.role}</h3>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                      {exp.company}
                    </h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {exp.desc}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line {
            left: 20px !important;
          }
          .timeline-item {
            justify-content: flex-start !important;
            padding-left: 45px;
          }
          .timeline-dot {
            left: 20px !important;
          }
          .timeline-card {
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
