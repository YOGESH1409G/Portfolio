import { useState, useCallback } from 'react';
import FloatingWrapper from '../components/FloatingWrapper';
import ProjectCard from '../components/projects/ProjectCard';
import MagneticTooltip from '../components/MagneticTooltip';
import GlitchText from '../components/shared/GlitchText';
import TechDecorations from '../components/TechDecorations';
import FloatingCodeSnippet from '../components/FloatingCodeSnippet';
import { projects } from '../data/portfolio';

export default function ProjectsPage() {
  const [tooltip, setTooltip] = useState({
    text: '',
    visible: false,
    x: 0,
    y: 0,
  });

  const handleMouseMove = useCallback((e) => {
    setTooltip((prev) => ({
      ...prev,
      x: e.clientX,
      y: e.clientY,
    }));
  }, []);

  const handleTechHover = useCallback((techName) => {
    const techDescriptions = {
      'React': 'Modern UI library for building interactive interfaces',
      'GSAP': 'Professional-grade animation library',
      'Framer Motion': 'Production-ready motion library for React',
      'Lenis': 'Smooth scroll library',
      'Node.js': 'JavaScript runtime for backend development',
      'PostgreSQL': 'Powerful relational database',
      'Stripe': 'Payment processing platform',
      'Socket.io': 'Real-time bidirectional communication',
      'MongoDB': 'NoSQL document database',
      'AWS': 'Amazon cloud computing platform',
    };
    setTooltip((prev) => ({ 
      ...prev, 
      text: techDescriptions[techName] || techName, 
      visible: true 
    }));
  }, []);

  const handleTechLeave = useCallback(() => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  }, []);

  // Get only featured projects (first 3-4)
  const featuredProjects = projects.filter(p => p.featured).slice(0, 4);

  const codeSnippets = [
    {
      language: 'React',
      lines: [
        'const Chess = () => {',
        '  const [game, setGame]',
        '  return <Board />;',
        '};'
      ]
    },
    {
      language: 'Socket.io',
      lines: [
        'io.on("connection", (socket) => {',
        '  socket.emit("update");',
        '});'
      ]
    }
  ];

  return (
    <div className="pipeline-container" onMouseMove={handleMouseMove}>
      {/* ── Tech Decorations ── */}
      <TechDecorations />
      
      {/* ── Floating Code Snippets ── */}
      <FloatingCodeSnippet code={codeSnippets[0]} position="top-left" delay={0.5} />
      <FloatingCodeSnippet code={codeSnippets[1]} position="top-right" delay={0.7} />

      <GlitchText subtitle="Curated Projects & Applications">
        Featured Work
      </GlitchText>

      <div className="nodes-layer">
        {featuredProjects.map((project, index) => {
          // Alternate positioning for visual interest
          const positions = ['left', 'right', 'left', 'right'];
          const position = positions[index % positions.length];
          
          return (
            <div key={project.id} className={`node-row ${position}`}>
              <FloatingWrapper 
                delay={index * 0.2} 
                duration={4.5 + index * 0.3} 
                yOffset={7 + index} 
                rotateRange={0.3}
              >
                <ProjectCard
                  project={project}
                  index={index}
                  onTechHover={handleTechHover}
                  onTechLeave={handleTechLeave}
                />
              </FloatingWrapper>
            </div>
          );
        })}
      </div>

      <footer className="pipeline-footer">
        <span>✦ Projects Showcase Complete ✦</span>
      </footer>

      <MagneticTooltip
        text={tooltip.text}
        visible={tooltip.visible}
        x={tooltip.x}
        y={tooltip.y}
      />
    </div>
  );
}
