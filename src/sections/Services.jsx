import React from 'react';
import { motion } from 'framer-motion';
import { FiLayout, FiGlobe, FiCpu, FiCloud } from 'react-icons/fi';

const services = [
  {
    icon: <FiGlobe />,
    title: 'Web Development',
    desc: 'Bespoke corporate websites and single-page apps engineered with accessible, secure, and semantic HTML structures.'
  },
  {
    icon: <FiCpu />,
    title: 'React Development',
    desc: 'Dynamic high-performance dashboards built with React/Next.js using advanced state managers like Zustand.'
  },
  {
    icon: <FiLayout />,
    title: 'UI/UX Design',
    desc: 'Responsive, user-centric mockups and layout wireframes designed to captivate and keep visitors engaged.'
  },
  {
    icon: <FiCloud />,
    title: 'Cloud Solutions',
    desc: 'Server deployment, database scaling, API gateway configurations, and zero-downtime CI/CD delivery pipelines.'
  }
];

const Services = () => {
  return (
    <section id="services" style={{ padding: '6rem 0' }}>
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
            My <span className="gradient-text">Services</span>
          </motion.h2>
          <div style={{ width: '50px', height: '3px', backgroundColor: 'var(--primary)', margin: '0 auto' }}></div>
        </div>

        {/* Services Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card"
              style={{
                padding: '2.5rem 2rem',
                borderRadius: '1rem',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Animated glowing backdrop */}
              <div
                style={{
                  position: 'absolute',
                  top: '-20%',
                  left: '-20%',
                  width: '60px',
                  height: '60px',
                  background: 'var(--primary-glow)',
                  borderRadius: '50%',
                  filter: 'blur(20px)',
                  pointerEvents: 'none'
                }}
              />

              {/* Service Icon */}
              <div
                style={{
                  fontSize: '2.25rem',
                  color: 'var(--primary)',
                  marginBottom: '1.5rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-glow)',
                }}
              >
                {service.icon}
              </div>

              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 600 }}>
                {service.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
