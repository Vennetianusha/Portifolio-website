import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '40+', label: 'Projects Completed' },
  { value: '25+', label: 'Happy Clients' },
];

const About = () => {
  return (
    <section id="about" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Section Title */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ fontSize: '2.5rem', marginBottom: '1rem' }}
          >
            About <span className="gradient-text">Me</span>
          </motion.h2>
          <div style={{ width: '50px', height: '3px', backgroundColor: 'var(--primary)', margin: '0 auto' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="about-grid">
          {/* Info Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>Designing High-Performance Digital Solutions</h3>
            <p style={{ marginBottom: '1.5rem', fontSize: '1.05rem' }}>
              I am a web developer who thrives at the intersection of beautiful aesthetics and solid backend architecture. With a strong eye for detail, I construct clean React codebases styled with responsive guidelines and animated with Framer Motion.
            </p>
            <p style={{ marginBottom: '2rem', fontSize: '1.05rem' }}>
              My professional focus is to deliver high-quality digital experiences that leave a lasting impact. I regularly collaborate with product owners, designers, and engineering leaders to execute complex frontend dashboards, mobile integrations, and fast APIs.
            </p>

            {/* Resume button / download */}
            <motion.a
              href="#contact"
              className="btn btn-primary"
              whileTap={{ scale: 0.95 }}
            >
              Get in Touch
            </motion.a>
          </motion.div>

          {/* Stats & Timeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }} className="stats-grid">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="glass-card"
                  style={{
                    padding: '1.5rem',
                    textAlign: 'center',
                    borderRadius: '1rem',
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <h4 style={{ fontSize: '2rem', marginBottom: '0.25rem' }} className="gradient-text">
                    {stat.value}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Timeline info */}
            <motion.div
              className="glass-card"
              style={{ padding: '2rem', borderRadius: '1rem' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Education & Growth</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ borderLeft: '2px solid var(--primary)', paddingLeft: '1rem' }}>
                  <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)' }}>2020 - 2024</p>
                  <h5 style={{ fontSize: '1rem', margin: '0.2rem 0' }}>B.S. Computer Science</h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Focussed on Data Structures, Web Design, and Database architectures.</p>
                </div>
                <div style={{ borderLeft: '2px solid var(--primary)', paddingLeft: '1rem' }}>
                  <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)' }}>2024 - Present</p>
                  <h5 style={{ fontSize: '1rem', margin: '0.2rem 0' }}>Full Stack Engineer</h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Building complex scalable dashboards and integrations.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .stats-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
