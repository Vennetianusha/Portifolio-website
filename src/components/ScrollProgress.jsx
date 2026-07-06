import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        backgroundColor: 'var(--primary)',
        transformOrigin: '0%',
        zIndex: 10000,
        background: 'linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)'
      }}
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
