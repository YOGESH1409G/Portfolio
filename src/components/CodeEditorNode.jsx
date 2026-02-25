import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

gsap.registerPlugin(ScrollTrigger, TextPlugin);

const CODE_LINES = [
    { num: 1, tokens: [{ text: 'import ', cls: 'code-keyword' }, { text: 'React', cls: 'code-bracket' }, { text: ' from ', cls: 'code-keyword' }, { text: "'react'", cls: 'code-string' }] },
    { num: 2, tokens: [{ text: 'import ', cls: 'code-keyword' }, { text: '{ motion }', cls: 'code-bracket' }, { text: ' from ', cls: 'code-keyword' }, { text: "'framer-motion'", cls: 'code-string' }] },
    { num: 3, tokens: [{ text: '', cls: '' }] },
    { num: 4, tokens: [{ text: '// Anti-Gravity Pipeline Component', cls: 'code-comment' }] },
    { num: 5, tokens: [{ text: 'const ', cls: 'code-keyword' }, { text: 'Pipeline', cls: 'code-bracket' }, { text: ' = () => {', cls: 'code-bracket' }] },
    { num: 6, tokens: [{ text: '  return ', cls: 'code-keyword' }, { text: '(', cls: 'code-bracket' }] },
    { num: 7, tokens: [{ text: '    <', cls: 'code-bracket' }, { text: 'motion.div', cls: 'code-tag' }, { text: ' animate', cls: 'code-attr' }, { text: '={{', cls: 'code-bracket' }] },
    { num: 8, tokens: [{ text: '      y: ', cls: 'code-attr' }, { text: '[0, -8, 0]', cls: 'code-string' }] },
    { num: 9, tokens: [{ text: '    }}', cls: 'code-bracket' }, { text: '>', cls: 'code-bracket' }] },
    { num: 10, tokens: [{ text: '      <', cls: 'code-bracket' }, { text: 'TechNode', cls: 'code-tag' }, { text: ' />', cls: 'code-bracket' }] },
    { num: 11, tokens: [{ text: '    </', cls: 'code-bracket' }, { text: 'motion.div', cls: 'code-tag' }, { text: '>', cls: 'code-bracket' }] },
    { num: 12, tokens: [{ text: '  )', cls: 'code-bracket' }] },
    { num: 13, tokens: [{ text: '}', cls: 'code-bracket' }] },
];

export default function CodeEditorNode() {
    const containerRef = useRef(null);
    const [visibleLines, setVisibleLines] = useState(0);
    const hasAnimated = useRef(false);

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
                    if (line >= CODE_LINES.length) clearInterval(typeInterval);
                }, 180);
            },
        });

        return () => ScrollTrigger.getAll().forEach((t) => t.kill());
    }, []);

    return (
        <div className="node-card code-editor" ref={containerRef}>
            <div className="code-editor-titlebar">
                <div className="titlebar-dots">
                    <span /><span /><span />
                </div>
                <span className="titlebar-text">Pipeline.jsx</span>
            </div>
            <div className="code-editor-body">
                <span className="node-label">HTML / React</span>
                {CODE_LINES.slice(0, visibleLines).map((line) => (
                    <div className="code-line" key={line.num}>
                        <span className="code-line-number">{line.num}</span>
                        <span className="code-line-content">
                            {line.tokens.map((t, i) => (
                                <span key={i} className={t.cls}>{t.text}</span>
                            ))}
                            {line.num === visibleLines && visibleLines < CODE_LINES.length && (
                                <span className="code-cursor" />
                            )}
                        </span>
                    </div>
                ))}
                {visibleLines === 0 && <span className="code-cursor" />}
            </div>
        </div>
    );
}
