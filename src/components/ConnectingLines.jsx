import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

/*
  The path connects four node regions in a zigzag pattern:
    Node 1 (top-left)  →  Node 2 (top-right)
    Node 2             →  Node 3 (mid-left)
    Node 3             →  Node 4 (bottom-center)
  All segments are orthogonal (90° turns).
*/
const PATH_D = [
    'M 200 300',       // start near code editor
    'L 200 420',       // down
    'L 600 420',       // right to midpoint
    'L 600 380',       // up a bit
    'L 900 380',       // right to pipeline node area
    'L 900 520',       // down
    'L 900 700',       // further down
    'L 600 700',       // left to center
    'L 300 700',       // further left to database area
    'L 300 900',       // down
    'L 300 1050',      // further down
    'L 600 1050',      // right to center
    'L 600 1200',      // down to dashboard
].join(' ');

export default function ConnectingLines() {
    const orbRef = useRef(null);
    const pathRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        if (!orbRef.current || !pathRef.current || !containerRef.current) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current.closest('.pipeline-container'),
                start: 'top top',
                end: 'bottom bottom',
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
            ScrollTrigger.getAll().forEach((t) => t.kill());
        };
    }, []);

    return (
        <svg
            ref={containerRef}
            className="connecting-lines-svg"
            viewBox="0 0 1200 1500"
            preserveAspectRatio="xMidYMid meet"
            fill="none"
        >
            <defs>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <linearGradient id="pathGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(168,85,247,0.15)" />
                    <stop offset="50%" stopColor="rgba(168,85,247,0.08)" />
                    <stop offset="100%" stopColor="rgba(168,85,247,0.15)" />
                </linearGradient>
            </defs>

            {/* Faint connecting path */}
            <path
                ref={pathRef}
                d={PATH_D}
                stroke="url(#pathGrad)"
                strokeWidth="2"
                strokeDasharray="6 4"
                opacity="0.6"
            />

            {/* Glowing orb */}
            <circle
                ref={orbRef}
                cx="200"
                cy="300"
                r="6"
                className="orb-glow"
            />

            {/* Decorative junction dots */}
            {[
                [200, 420], [600, 420], [900, 380], [900, 700],
                [300, 700], [300, 1050], [600, 1050],
            ].map(([cx, cy], i) => (
                <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="3"
                    fill="rgba(168,85,247,0.25)"
                />
            ))}
        </svg>
    );
}
