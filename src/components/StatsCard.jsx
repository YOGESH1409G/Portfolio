import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './StatsCard.css';

gsap.registerPlugin(ScrollTrigger);

export default function StatsCard({ icon, value, label, delay = 0, position }) {
  const cardRef = useRef(null);
  const valueRef = useRef(null);

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(cardRef.current,
      {
        opacity: 0,
        scale: 0.8,
        y: 30
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.8,
        delay,
        ease: 'back.out(1.4)'
      }
    );

    // Counter animation
    const finalValue = parseInt(value);
    gsap.fromTo(valueRef.current,
      { textContent: 0 },
      {
        textContent: finalValue,
        duration: 2,
        delay: delay + 0.5,
        ease: 'power2.out',
        snap: { textContent: 1 },
        onUpdate: function() {
          valueRef.current.textContent = Math.floor(this.targets()[0].textContent) + (value.includes('+') ? '+' : '');
        }
      }
    );

    // Floating animation
    gsap.to(cardRef.current, {
      y: -8,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay,
    });
  }, [delay, value]);

  return (
    <div ref={cardRef} className={`stats-card ${position}`}>
      <div className="stats-icon">{icon}</div>
      <div className="stats-value" ref={valueRef}>0</div>
      <div className="stats-label">{label}</div>
      <div className="stats-glow"></div>
    </div>
  );
}
