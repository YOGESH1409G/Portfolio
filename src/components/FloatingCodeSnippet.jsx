import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './FloatingCodeSnippet.css';

export default function FloatingCodeSnippet({ code, position, delay = 0 }) {
  const snippetRef = useRef(null);
  const linesRef = useRef([]);

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(snippetRef.current,
      { 
        opacity: 0,
        y: 50,
        scale: 0.8
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        delay,
        ease: 'power3.out'
      }
    );

    // Floating animation
    gsap.to(snippetRef.current, {
      y: -10,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay,
    });

    // Typing effect for code lines
    linesRef.current.forEach((line, index) => {
      if (line) {
        const text = line.textContent;
        line.textContent = '';
        
        gsap.to(line, {
          duration: 0.05 * text.length,
          delay: delay + 0.5 + (index * 0.3),
          onUpdate: function() {
            const progress = this.progress();
            const currentLength = Math.floor(progress * text.length);
            line.textContent = text.substring(0, currentLength);
          }
        });
      }
    });
  }, [delay]);

  return (
    <div 
      ref={snippetRef}
      className={`floating-code-snippet ${position}`}
    >
      <div className="code-snippet-header">
        <div className="snippet-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <span className="snippet-language">{code.language}</span>
      </div>
      <div className="code-snippet-body">
        {code.lines.map((line, index) => (
          <div 
            key={index}
            ref={el => linesRef.current[index] = el}
            className="code-snippet-line"
          >
            {line}
          </div>
        ))}
      </div>
      <div className="snippet-glow"></div>
    </div>
  );
}
