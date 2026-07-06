import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 600);
          return 100;
        }
        const diff = Math.random() * 15;
        return Math.min(oldProgress + diff, 100);
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{
        y: '-100vh',
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'var(--bg-primary)',
        zIndex: 999999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', width: '200px' }}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}
        >
          <span className="gradient-text">DevMotion</span>
        </motion.h1>

        {/* Outer bar */}
        <div
          style={{
            width: '100%',
            height: '4px',
            backgroundColor: 'var(--border-color)',
            borderRadius: '2px',
            overflow: 'hidden',
            position: 'relative'
          }}
        >
          {/* Inner progress */}
          <motion.div
            style={{
              height: '100%',
              backgroundColor: 'var(--primary)',
              width: `${progress}%`
            }}
            transition={{ ease: 'easeOut', duration: 0.1 }}
          />
        </div>

        <motion.div
          style={{
            marginTop: '0.75rem',
            fontSize: '0.875rem',
            fontFamily: 'var(--font-heading)',
            color: 'var(--text-muted)',
            fontWeight: 500
          }}
        >
          {Math.round(progress)}%
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
