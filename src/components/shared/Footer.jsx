import { personal } from '../../data/portfolio';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>{personal.name}</h3>
            <p>{personal.title}</p>
          </div>

          <div className="footer-links">
            <h4>Connect</h4>
            <div className="footer-social">
              {personal.socials.github && (
                <a 
                  href={personal.socials.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                >
                  GitHub
                </a>
              )}
              {personal.socials.linkedin && (
                <a 
                  href={personal.socials.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                >
                  LinkedIn
                </a>
              )}
              <a href={`mailto:${personal.email}`} aria-label="Send Email">
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} {personal.name}. Built with React, GSAP & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
