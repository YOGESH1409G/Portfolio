import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './TechDecorations.css';

export default function TechDecorations() {
  const dataStreamRef = useRef(null);
  const orbitRef = useRef(null);

  useEffect(() => {
    // Animated data streams
    const streams = dataStreamRef.current?.querySelectorAll('.data-stream');
    if (streams) {
      streams.forEach((stream, index) => {
        gsap.to(stream, {
          strokeDashoffset: 0,
          duration: 3 + index,
          repeat: -1,
          ease: 'none',
        });
      });
    }

    // Orbiting particles
    const particles = orbitRef.current?.querySelectorAll('.orbit-particle');
    if (particles) {
      particles.forEach((particle, index) => {
        gsap.to(particle, {
          rotate: 360,
          duration: 10 + index * 2,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      });
    }

    // Glowing nodes animation
    const nodes = document.querySelectorAll('.tech-node');
    nodes.forEach((node, index) => {
      gsap.to(node, {
        scale: 1.2,
        opacity: 0.8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        delay: index * 0.3,
        ease: 'sine.inOut',
      });
    });
  }, []);

  return (
    <div className="tech-decorations">
      {/* Top Left Corner */}
      <div className="corner-decoration top-left">
        <svg className="decoration-svg" viewBox="0 0 200 200">
          <path
            className="data-stream"
            d="M 0 100 Q 50 50, 100 100 T 200 100"
            fill="none"
            stroke="url(#gradient1)"
            strokeWidth="2"
            strokeDasharray="10 5"
            strokeDashoffset="100"
          />
          <circle className="tech-node" cx="100" cy="100" r="4" fill="var(--purple-glow)" />
          <circle className="tech-node" cx="50" cy="75" r="3" fill="var(--purple-glow)" />
          <circle className="tech-node" cx="150" cy="75" r="3" fill="var(--purple-glow)" />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="var(--purple-glow)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Top Right Corner */}
      <div className="corner-decoration top-right">
        <div className="orbit-container" ref={orbitRef}>
          <div className="orbit-ring">
            <div className="orbit-particle"></div>
          </div>
          <div className="orbit-ring ring-2">
            <div className="orbit-particle"></div>
          </div>
          <div className="orbit-center"></div>
        </div>
      </div>

      {/* Bottom Left Corner */}
      <div className="corner-decoration bottom-left">
        <svg className="decoration-svg" viewBox="0 0 200 200">
          <path
            className="data-stream"
            d="M 0 0 L 100 100 L 200 0"
            fill="none"
            stroke="url(#gradient2)"
            strokeWidth="2"
            strokeDasharray="8 4"
            strokeDashoffset="100"
          />
          <circle className="tech-node" cx="100" cy="100" r="5" fill="var(--purple-glow)" />
          <defs>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--purple-glow)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Bottom Right Corner */}
      <div className="corner-decoration bottom-right">
        <div className="hex-grid">
          <div className="hex"></div>
          <div className="hex"></div>
          <div className="hex"></div>
          <div className="hex"></div>
        </div>
      </div>

      {/* Floating data points */}
      <div className="floating-data-points">
        <div className="data-point" style={{ top: '25%', left: '15%' }}>01</div>
        <div className="data-point" style={{ top: '30%', right: '18%' }}>10</div>
        <div className="data-point" style={{ bottom: '28%', left: '12%' }}>11</div>
        <div className="data-point" style={{ bottom: '25%', right: '15%' }}>00</div>
      </div>
    </div>
  );
}
