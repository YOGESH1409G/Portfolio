import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import './GlitchText.css';

gsap.registerPlugin(TextPlugin);

export default function GlitchText({ children, subtitle }) {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const glitchRef = useRef(null);

  useEffect(() => {
    // Initial glitch animation
    const tl = gsap.timeline();
    
    tl.fromTo(titleRef.current, 
      { 
        opacity: 0,
        x: -20,
        filter: 'blur(10px)'
      },
      {
        opacity: 1,
        x: 0,
        filter: 'blur(0px)',
        duration: 0.8,
        ease: 'power3.out'
      }
    );

    if (subtitleRef.current && subtitle) {
      tl.fromTo(subtitleRef.current,
        {
          opacity: 0,
          y: 20
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out'
        },
        '-=0.3'
      );
    }

    // Random glitch effect
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        gsap.to(glitchRef.current, {
          opacity: 1,
          duration: 0.05,
          yoyo: true,
          repeat: 3,
          onComplete: () => {
            gsap.set(glitchRef.current, { opacity: 0 });
          }
        });
      }
    }, 3000);

    return () => clearInterval(glitchInterval);
  }, [subtitle]);

  return (
    <header className="pipeline-header glitch-header">
      <div className="glitch-container">
        <h1 ref={titleRef} className="glitch-title">
          {children}
        </h1>
        <h1 ref={glitchRef} className="glitch-title glitch-overlay" aria-hidden="true">
          {children}
        </h1>
      </div>
      {subtitle && (
        <p ref={subtitleRef} className="glitch-subtitle">
          <span className="terminal-prompt">&gt;</span> {subtitle}
        </p>
      )}
    </header>
  );
}
