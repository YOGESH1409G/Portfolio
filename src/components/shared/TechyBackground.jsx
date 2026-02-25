import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './TechyBackground.css';

export default function TechyBackground() {
  const gridRef = useRef(null);
  const scanlineRef = useRef(null);
  const binaryRainRef = useRef(null);

  useEffect(() => {
    // Animated grid lines
    const gridLines = gridRef.current?.querySelectorAll('.grid-line');
    if (gridLines) {
      gsap.to(gridLines, {
        opacity: 0.3,
        duration: 2,
        stagger: {
          amount: 3,
          repeat: -1,
          yoyo: true,
        },
      });
    }

    // Scanline animation
    if (scanlineRef.current) {
      gsap.to(scanlineRef.current, {
        top: '100%',
        duration: 8,
        repeat: -1,
        ease: 'none',
      });
    }

    // Floating particles
    const createParticles = () => {
      const container = document.querySelector('.tech-particles');
      if (!container) return;

      for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'tech-particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.animationDuration = `${5 + Math.random() * 10}s`;
        container.appendChild(particle);
      }
    };

    // Binary rain effect
    const createBinaryRain = () => {
      const container = binaryRainRef.current;
      if (!container) return;

      for (let i = 0; i < 15; i++) {
        const column = document.createElement('div');
        column.className = 'binary-column';
        column.style.left = `${Math.random() * 100}%`;
        column.style.animationDelay = `${Math.random() * 3}s`;
        column.style.animationDuration = `${8 + Math.random() * 4}s`;
        
        // Random binary digits
        const length = 10 + Math.floor(Math.random() * 10);
        let text = '';
        for (let j = 0; j < length; j++) {
          text += Math.random() > 0.5 ? '1' : '0';
          if (j < length - 1) text += '\n';
        }
        column.textContent = text;
        
        container.appendChild(column);
      }
    };

    createParticles();
    createBinaryRain();
  }, []);

  return (
    <div className="techy-background">
      {/* Binary Rain */}
      <div className="binary-rain" ref={binaryRainRef} />

      {/* Animated Grid */}
      <div className="tech-grid" ref={gridRef}>
        {[...Array(20)].map((_, i) => (
          <div key={`v-${i}`} className="grid-line vertical" style={{ left: `${i * 5}%` }} />
        ))}
        {[...Array(20)].map((_, i) => (
          <div key={`h-${i}`} className="grid-line horizontal" style={{ top: `${i * 5}%` }} />
        ))}
      </div>

      {/* Scanline Effect */}
      <div className="scanline" ref={scanlineRef} />

      {/* Floating Particles */}
      <div className="tech-particles" />

      {/* Corner Brackets */}
      <div className="corner-brackets">
        <div className="bracket top-left"></div>
        <div className="bracket top-right"></div>
        <div className="bracket bottom-left"></div>
        <div className="bracket bottom-right"></div>
      </div>
    </div>
  );
}
