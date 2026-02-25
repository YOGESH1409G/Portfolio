import { useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingWrapper({
  children,
  delay = 0,
  duration = 4,
  yOffset = 8,
  rotateRange = 0.5,
  className = '',
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={`floating-wrapper ${className}`}
      animate={
        isHovered
          ? { y: 0, rotate: 0 }
          : {
              y: [0, -yOffset, 0],
              rotate: [0, rotateRange, -rotateRange, 0],
            }
      }
      transition={
        isHovered
          ? { duration: 0.4, ease: 'easeOut' }
          : {
              repeat: Infinity,
              duration,
              ease: 'easeInOut',
              delay,
            }
      }
      whileHover={{
        scale: 1.02,
        boxShadow: '0 0 30px rgba(168,85,247,0.35)',
        borderColor: 'rgba(168,85,247,0.5)',
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{ borderRadius: 16 }}
    >
      {children}
    </motion.div>
  );
}
