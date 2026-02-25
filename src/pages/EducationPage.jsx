import FloatingWrapper from '../components/FloatingWrapper';
import EducationTimeline from '../components/education/EducationTimeline';
import EducationCard from '../components/education/EducationCard';
import GlitchText from '../components/shared/GlitchText';
import TechDecorations from '../components/TechDecorations';
import { education } from '../data/portfolio';
import './EducationPage.css';

export default function EducationPage() {
  return (
    <div className="pipeline-container education-page">
      {/* ── Tech Decorations ── */}
      <TechDecorations />

      <GlitchText subtitle="Education & Continuous Learning">
        Academic Journey
      </GlitchText>

      <div className="education-timeline-container">
        {/* Vertical timeline SVG */}
        <EducationTimeline itemCount={education.length} />

        {/* Education cards positioned along timeline */}
        <div className="education-cards-layer">
          {education.map((edu, index) => {
            // Alternate left/right positioning
            const alignLeft = index % 2 === 0;
            
            return (
              <div 
                key={edu.id} 
                className="education-card-wrapper"
                style={{ marginBottom: index < education.length - 1 ? '300px' : '100px' }}
              >
                <FloatingWrapper 
                  delay={index * 0.3} 
                  duration={4.2 + index * 0.2} 
                  yOffset={6} 
                  rotateRange={0.3}
                >
                  <EducationCard 
                    education={edu} 
                    index={index}
                    alignLeft={alignLeft}
                  />
                </FloatingWrapper>
              </div>
            );
          })}
        </div>
      </div>

      <footer className="pipeline-footer">
        <span>✦ Education Journey Complete ✦</span>
      </footer>
    </div>
  );
}
