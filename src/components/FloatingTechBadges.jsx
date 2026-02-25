import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './FloatingTechBadges.css';

const techLogos = [
  { name: 'React', icon: '⚛️', color: '#61dafb' },
  { name: 'Node.js', icon: '🟢', color: '#68a063' },
  { name: 'MongoDB', icon: '🍃', color: '#4db33d' },
  { name: 'JavaScript', icon: '🟨', color: '#f7df1e' },
  { name: 'Docker', icon: '🐳', color: '#0db7ed' },
  { name: 'Git', icon: '📦', color: '#f05032' },
];

export default function FloatingTechBadges() {
  const badgeRefs = useRef([]);

  useEffect(() => {
    badgeRefs.current.forEach((badge, index) => {
      if (!badge) return;

      // Entrance animation
      gsap.fromTo(badge,
        {
          opacity: 0,
          scale: 0,
          rotate: -180,
        },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 1,
          delay: index * 0.2,
          ease: 'elastic.out(1, 0.5)',
        }
      );

      // Continuous floating
      gsap.to(badge, {
        y: gsap.utils.random(-20, 20),
        x: gsap.utils.random(-15, 15),
        rotation: gsap.utils.random(-10, 10),
        duration: gsap.utils.random(3, 5),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.3,
      });

      // Pulse effect
      gsap.to(badge, {
        scale: 1.1,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.4,
      });
    });
  }, []);

  return (
    <div className="floating-tech-badges">
      {techLogos.map((tech, index) => (
        <div
          key={tech.name}
          ref={el => badgeRefs.current[index] = el}
          className="tech-badge"
          style={{
            top: `${15 + (index * 12)}%`,
            left: index % 2 === 0 ? '8%' : 'auto',
            right: index % 2 !== 0 ? '8%' : 'auto',
          }}
          title={tech.name}
        >
          <span className="tech-icon">{tech.icon}</span>
        </div>
      ))}
    </div>
  );
}
