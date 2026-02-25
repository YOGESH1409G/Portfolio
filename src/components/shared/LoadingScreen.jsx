import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import './LoadingScreen.css';

export default function LoadingScreen({ onLoadingComplete }) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const logoRef = useRef(null);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsComplete(true);
            setTimeout(onLoadingComplete, 500);
          }, 300);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    // Logo animation
    if (logoRef.current) {
      gsap.fromTo(logoRef.current,
        { scale: 0.8, opacity: 0, rotation: -180 },
        { 
          scale: 1, 
          opacity: 1, 
          rotation: 0,
          duration: 1,
          ease: 'elastic.out(1, 0.5)',
        }
      );

      gsap.to(logoRef.current, {
        y: -5,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 1.1,
            transition: { duration: 0.5, ease: 'easeInOut' }
          }}
        >
          <div className="loading-content">
            {/* Logo */}
            <div ref={logoRef} className="loading-logo">
              <div className="logo-ring">
                <div className="logo-inner">
                  <span className="logo-text">YG</span>
                </div>
              </div>
            </div>

            {/* Loading text */}
            <motion.div
              className="loading-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Loading Portfolio...
            </motion.div>

            {/* Progress bar */}
            <div className="progress-container">
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  initial={{ width: '0%' }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </div>
              <div className="progress-percentage">
                {Math.floor(Math.min(progress, 100))}%
              </div>
            </div>

            {/* Animated dots */}
            <div className="loading-dots">
              {[...Array(3)].map((_, i) => (
                <motion.span
                  key={i}
                  className="dot"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Background effects */}
          <div className="loading-background">
            <div className="loading-grid"></div>
            <div className="loading-glow"></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
