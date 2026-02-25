import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SkillPipelineNode.css';

gsap.registerPlugin(ScrollTrigger);

// Color mapping for categories
const CATEGORY_COLORS = {
  blue: {
    bg: 'rgba(96, 165, 250, 0.15)',
    text: '#60a5fa',
    border: 'rgba(96, 165, 250, 0.5)',
  },
  yellow: {
    bg: 'rgba(250, 204, 21, 0.15)',
    text: '#facc15',
    border: 'rgba(250, 204, 21, 0.5)',
  },
  green: {
    bg: 'rgba(52, 211, 153, 0.15)',
    text: '#34d399',
    border: 'rgba(52, 211, 153, 0.5)',
  },
  purple: {
    bg: 'rgba(168, 85, 247, 0.15)',
    text: '#a855f7',
    border: 'rgba(168, 85, 247, 0.5)',
  },
};

export default function SkillPipelineNode({ 
  category, 
  categoryIcon,
  skills, 
  color = 'blue',
  onSkillHover,
  onSkillLeave 
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [visibleSkills, setVisibleSkills] = useState(0);
  const hasAnimated = useRef(false);

  const colors = CATEGORY_COLORS[color] || CATEGORY_COLORS.blue;

  // Stagger skill reveal on scroll
  useEffect(() => {
    if (!containerRef.current || !isInView || hasAnimated.current) return;
    
    hasAnimated.current = true;
    let count = 0;
    const revealInterval = setInterval(() => {
      count++;
      setVisibleSkills(count);
      if (count >= skills.length) clearInterval(revealInterval);
    }, 150);

    return () => clearInterval(revealInterval);
  }, [isInView, skills.length]);

  return (
    <div className="skill-pipeline-node node-card" ref={containerRef}>
      <div className="skill-category-header">
        <span className="skill-category-icon" style={{ color: colors.text }}>
          {categoryIcon}
        </span>
        <span className="node-label" style={{ background: colors.bg, color: colors.text }}>
          {category}
        </span>
      </div>

      <div className="skill-items">
        {skills.slice(0, visibleSkills).map((skill, index) => (
          <motion.div
            key={skill.name}
            className="skill-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            onMouseEnter={() => onSkillHover?.(skill.description)}
            onMouseLeave={onSkillLeave}
          >
            <div className="skill-item-header">
              <div className="skill-item-icon" style={{ background: colors.bg, color: colors.text }}>
                {skill.icon}
              </div>
              <div className="skill-item-info">
                <div className="skill-item-name">{skill.name}</div>
                <div className="skill-item-level">{skill.level}%</div>
              </div>
            </div>
            
            {/* Proficiency bar */}
            <div className="skill-progress-track">
              <motion.div
                className="skill-progress-bar"
                style={{ background: `linear-gradient(90deg, ${colors.text}, ${colors.border})` }}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.2, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
