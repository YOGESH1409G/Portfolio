import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import './EducationTimeline.css';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export default function EducationTimeline({ itemCount = 2 }) {
  const orbRef = useRef(null);
  const pathRef = useRef(null);
  const containerRef = useRef(null);

  // Generate vertical path based on item count
  const spacing = 400; // Space between items
  const startY = 100;
  
  // Create vertical path with dots at each education milestone
  const pathD = `M 50 ${startY} ${Array.from({ length: itemCount }, (_, i) => 
    `L 50 ${startY + (i + 1) * spacing}`
  ).join(' ')}`;

  const dotPositions = Array.from({ length: itemCount }, (_, i) => ({
    cx: 50,
    cy: startY + (i + 1) * spacing,
  }));

  useEffect(() => {
    if (!orbRef.current || !pathRef.current || !containerRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: 1.5,
      },
    });

    tl.to(orbRef.current, {
      motionPath: {
        path: pathRef.current,
        align: pathRef.current,
        alignOrigin: [0.5, 0.5],
      },
      duration: 1,
      ease: 'none',
    });

    return () => {
      tl.kill();
    };
  }, [itemCount]);

  return (
    <svg
      ref={containerRef}
      className="education-timeline-svg"
      viewBox={`0 0 100 ${startY + itemCount * spacing + 100}`}
      preserveAspectRatio="xMidYMin meet"
      fill="none"
    >
      <defs>
        <filter id="timeline-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="timelineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(168,85,247,0.2)" />
          <stop offset="50%" stopColor="rgba(168,85,247,0.1)" />
          <stop offset="100%" stopColor="rgba(168,85,247,0.2)" />
        </linearGradient>
      </defs>

      {/* Vertical timeline path */}
      <path
        ref={pathRef}
        d={pathD}
        stroke="url(#timelineGrad)"
        strokeWidth="3"
        strokeDasharray="8 6"
        opacity="0.8"
      />

      {/* Glowing orb traveling along timeline */}
      <circle
        ref={orbRef}
        cx="50"
        cy={startY}
        r="8"
        fill="var(--purple-glow)"
        filter="url(#timeline-glow)"
      />

      {/* Milestone dots */}
      {dotPositions.map((pos, i) => (
        <circle
          key={i}
          cx={pos.cx}
          cy={pos.cy}
          r="5"
          fill="rgba(168,85,247,0.4)"
          stroke="rgba(168,85,247,0.6)"
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}
