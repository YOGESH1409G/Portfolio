import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './EducationCard.css';

gsap.registerPlugin(ScrollTrigger);

export default function EducationCard({ education, index, alignLeft = true }) {
  const containerRef = useRef(null);
  const [visibleLines, setVisibleLines] = useState(0);
  const hasAnimated = useRef(false);

  const { degree, institution, location, startDate, endDate, gpa, achievements, courses } = education;

  // Format dates
  const formatDate = (dateStr) => {
    if (!dateStr) return 'Present';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const dateRange = `${formatDate(startDate)} - ${formatDate(endDate)}`;

  // Count total lines for animation
  const totalLines = 3 + (gpa ? 1 : 0) + (achievements?.length || 0) + (courses?.length || 0);

  // Typing animation effect
  useEffect(() => {
    if (!containerRef.current) return;

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;
        let line = 0;
        const typeInterval = setInterval(() => {
          line++;
          setVisibleLines(line);
          if (line >= totalLines) clearInterval(typeInterval);
        }, 80);
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [totalLines]);

  return (
    <div 
      className={`education-card node-card ${alignLeft ? 'align-left' : 'align-right'}`} 
      ref={containerRef}
    >
      <div className="education-label-wrapper">
        <span className="education-dot" />
        <span className="node-label">{degree}</span>
      </div>

      <div className="education-schema-block">
        <span className="db-bracket">{'{'}</span>
        <div className="db-nested">
          {visibleLines >= 1 && (
            <div>
              <span className="db-key">"institution"</span>: <span className="db-value">"{institution}"</span>,
            </div>
          )}
          {visibleLines >= 2 && (
            <div>
              <span className="db-key">"location"</span>: <span className="db-value">"{location}"</span>,
            </div>
          )}
          {visibleLines >= 3 && (
            <div>
              <span className="db-key">"period"</span>: <span className="db-value">"{dateRange}"</span>,
            </div>
          )}
          {gpa && visibleLines >= 4 && (
            <div>
              <span className="db-key">"gpa"</span>: <span className="db-type">{gpa}</span>,
            </div>
          )}
          
          {/* Achievements array */}
          {achievements && achievements.length > 0 && visibleLines > (gpa ? 4 : 3) && (
            <div>
              <span className="db-key">"achievements"</span>: <span className="db-bracket">[</span>
              <div className="db-nested">
                {achievements.map((achievement, i) => {
                  const lineIndex = (gpa ? 5 : 4) + i;
                  return visibleLines > lineIndex ? (
                    <div key={i}>
                      <span className="db-value">"{achievement}"</span>
                      {i < achievements.length - 1 ? ',' : ''}
                    </div>
                  ) : null;
                })}
              </div>
              {visibleLines > (gpa ? 4 : 3) + achievements.length && (
                <span className="db-bracket">]</span>
              )}
              {courses && courses.length > 0 ? ',' : ''}
            </div>
          )}

          {/* Courses array */}
          {courses && courses.length > 0 && visibleLines > (gpa ? 4 : 3) + (achievements?.length || 0) + 1 && (
            <div>
              <span className="db-key">"courses"</span>: <span className="db-bracket">[</span>
              <div className="db-nested">
                {courses.map((course, i) => {
                  const lineIndex = (gpa ? 5 : 4) + (achievements?.length || 0) + 1 + i;
                  return visibleLines > lineIndex ? (
                    <div key={i}>
                      <span className="db-value">"{course}"</span>
                      {i < courses.length - 1 ? ',' : ''}
                    </div>
                  ) : null;
                })}
              </div>
              {visibleLines >= totalLines && <span className="db-bracket">]</span>}
            </div>
          )}
        </div>
        {visibleLines >= totalLines && <span className="db-bracket">{'}'}</span>}
        {visibleLines < totalLines && <span className="code-cursor" />}
      </div>
    </div>
  );
}
