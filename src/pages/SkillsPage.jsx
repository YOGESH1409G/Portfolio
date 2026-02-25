import { useState, useCallback } from 'react';
import FloatingWrapper from '../components/FloatingWrapper';
import SkillPipelineNode from '../components/skills/SkillPipelineNode';
import MagneticTooltip from '../components/MagneticTooltip';
import GlitchText from '../components/shared/GlitchText';
import TechDecorations from '../components/TechDecorations';
import FloatingTechBadges from '../components/FloatingTechBadges';
import { skills } from '../data/portfolio';

export default function SkillsPage() {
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

  const handleSkillHover = useCallback((text) => {
    setTooltip((prev) => ({ ...prev, text, visible: true }));
  }, []);

  const handleSkillLeave = useCallback(() => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  }, []);

  return (
    <div className="pipeline-container" onMouseMove={handleMouseMove}>
      {/* ── Tech Decorations ── */}
      <TechDecorations />
      
      {/* ── Floating Tech Badges ── */}
      <FloatingTechBadges />

      <GlitchText subtitle="Skills & Technologies Mastered">
        Tech Arsenal
      </GlitchText>

      <div className="nodes-layer">
        {/* Arrange skill categories in staggered layout */}
        {skills.map((skillCategory, index) => {
          // Alternate positioning: left, right, left, right
          const positions = ['left', 'right', 'left', 'right'];
          const position = positions[index % positions.length];
          
          return (
            <div key={skillCategory.category} className={`node-row ${position}`}>
              <FloatingWrapper 
                delay={index * 0.3} 
                duration={4 + index * 0.2} 
                yOffset={8 + index * 2} 
                rotateRange={0.4}
              >
                <SkillPipelineNode
                  category={skillCategory.category}
                  categoryIcon={skillCategory.icon}
                  skills={skillCategory.items}
                  color={skillCategory.color}
                  onSkillHover={handleSkillHover}
                  onSkillLeave={handleSkillLeave}
                />
              </FloatingWrapper>
            </div>
          );
        })}
      </div>

      <footer className="pipeline-footer">
        <span>✦ Skills Complete ✦</span>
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
