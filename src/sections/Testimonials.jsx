import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const reviews = [
  {
    name: 'Sarah Jenkins',
    role: 'Product Manager at WebLabs',
    content: 'Anusha did an outstanding job restructuring our entire frontend telemetry app. Her focus on performance optimization and sleek micro-animations greatly improved our conversion rate.',
  },
  {
    name: 'Marcus Chen',
    role: 'Founder of CloudCraft',
    content: 'Very professional, communicates perfectly, and writes exceptionally clean React code. The responsive designs looked immaculate on all screen sizes.',
  },
  {
    name: 'Elena Rostova',
    role: 'Creative Director at PixelSphere',
    content: 'Anusha turned our abstract wireframes into a fully working premium portfolio platform. Framer Motion integration was smooth, fast, and accessible.',
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-secondary)', transition: 'var(--transition-smooth)' }}>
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
            Client <span className="gradient-text">Reviews</span>
          </motion.h2>
          <div style={{ width: '50px', height: '3px', backgroundColor: 'var(--primary)', margin: '0 auto' }}></div>
        </div>

        {/* Carousel Slide Wrapper */}
        <div style={{ position: 'relative', maxWidth: '700px', margin: '0 auto', minHeight: '220px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass-card"
              style={{
                padding: '2.5rem',
                borderRadius: '1rem',
                textAlign: 'center',
                boxShadow: 'var(--card-shadow)'
              }}
            >
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                "{reviews[current].content}"
              </p>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                {reviews[current].name}
              </h4>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {reviews[current].role}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Nav Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
            <button
              onClick={handlePrev}
              style={{
                background: 'none',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                transition: 'var(--transition-fast)',
                cursor: 'none'
              }}
              className="carousel-btn"
            >
              <FiChevronLeft />
            </button>
            <button
              onClick={handleNext}
              style={{
                background: 'none',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                transition: 'var(--transition-fast)',
                cursor: 'none'
              }}
              className="carousel-btn"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
      <style>{`
        .carousel-btn:hover {
          background-color: var(--primary) !important;
          color: white !important;
          border-color: var(--primary) !important;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
