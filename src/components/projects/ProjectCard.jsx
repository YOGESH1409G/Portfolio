import { motion } from 'framer-motion';
import './ProjectCard.css';

export default function ProjectCard({ 
  project,
  index = 0,
  onTechHover,
  onTechLeave 
}) {
  const { title, description, tech, github, demo, metrics, date } = project;

  // Format date
  const formattedDate = new Date(date).toLocaleDateString('en-US', { 
    month: 'short', 
    year: 'numeric' 
  });

  return (
    <div className="project-card node-card">
      {/* Code Editor Style Titlebar */}
      <div className="project-titlebar">
        <div className="titlebar-dots">
          <span /><span /><span />
        </div>
        <span className="titlebar-text">{formattedDate}</span>
      </div>

      {/* Project Image Placeholder */}
      <div className="project-image">
        <div className="project-image-overlay">
          <span className="project-image-icon">💻</span>
        </div>
      </div>

      {/* Project Info */}
      <div className="project-info">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>

        {/* Tech Stack */}
        <div className="project-tech-stack">
          {tech.map((techName) => (
            <motion.span
              key={techName}
              className="tech-badge node-label"
              whileHover={{ scale: 1.05, y: -2 }}
              onMouseEnter={() => onTechHover?.(techName)}
              onMouseLeave={onTechLeave}
            >
              {techName}
            </motion.span>
          ))}
        </div>

        {/* Metrics (Dashboard style) */}
        {metrics && (
          <div className="project-metrics">
            {Object.entries(metrics).map(([key, value]) => (
              <div key={key} className="project-metric-card">
                <div className="metric-value">{value}</div>
                <div className="metric-label">{key}</div>
              </div>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="project-links">
          {github && (
            <a 
              href={github} 
              className="project-link" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <span className="project-link-icon">📦</span>
              GitHub
            </a>
          )}
          {demo && (
            <a 
              href={demo} 
              className="project-link project-link-primary" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <span className="project-link-icon">🚀</span>
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
