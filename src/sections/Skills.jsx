import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const skillCategories = {
  Frontend: [
    { name: 'React.js / Next.js', level: 95 },
    { name: 'JavaScript / TypeScript', level: 90 },
    { name: 'Framer Motion / CSS3', level: 88 },
    { name: 'HTML5 / Modern Semantics', level: 95 },
  ],
  Backend: [
    { name: 'Node.js / Express', level: 85 },
    { name: 'Python / Django', level: 80 },
    { name: 'GraphQL / REST APIs', level: 90 },
  ],
  Database: [
    { name: 'PostgreSQL', level: 85 },
    { name: 'MongoDB', level: 88 },
    { name: 'Redis', level: 75 },
  ],
  Cloud: [
    { name: 'AWS (S3, EC2)', level: 80 },
    { name: 'Vercel / Netlify', level: 95 },
    { name: 'Firebase', level: 90 },
  ],
  DevOps: [
    { name: 'Docker', level: 78 },
    { name: 'GitHub Actions / CI/CD', level: 85 },
    { name: 'Linux Server Admin', level: 70 },
  ],
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('Frontend');

  return (
    <section id="skills" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-secondary)', transition: 'var(--transition-smooth)' }}>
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
            My <span className="gradient-text">Skills</span>
          </motion.h2>
          <div style={{ width: '50px', height: '3px', backgroundColor: 'var(--primary)', margin: '0 auto' }}></div>
        </div>

        {/* Category Selector Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {Object.keys(skillCategories).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                background: activeCategory === category ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--bg-primary)',
                color: activeCategory === category ? 'white' : 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                padding: '0.6rem 1.2rem',
                borderRadius: '9999px',
                fontSize: '0.95rem',
                fontWeight: 600,
                transition: 'var(--transition-fast)',
                cursor: 'none'
              }}
              className="skill-tab-btn"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Displaying Skill Cards & Custom Progress Bars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <AnimatePresence mode="wait">
            {skillCategories[activeCategory].map((skill, index) => (
              <motion.div
                key={`${activeCategory}-${skill.name}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                className="glass-card"
                style={{ padding: '2rem', borderRadius: '1rem', position: 'relative' }}
              >
                {/* Header detail */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{skill.name}</h4>
                  <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{skill.level}%</span>
                </div>

                {/* Progress bar container */}
                <div
                  style={{
                    height: '6px',
                    width: '100%',
                    backgroundColor: 'var(--border-color)',
                    borderRadius: '3px',
                    overflow: 'hidden',
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    style={{
                      height: '100%',
                      borderRadius: '3px',
                      background: 'linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%)',
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <style>{`
        .skill-tab-btn:hover {
          transform: translateY(-2px);
        }
      `}</style>
    </section>
  );
};

export default Skills;
