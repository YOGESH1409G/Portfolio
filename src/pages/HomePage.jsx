import { useCallback } from 'react';
import FloatingWrapper from '../components/FloatingWrapper';
import CodeEditorNode from '../components/CodeEditorNode';
import PipelineNode from '../components/PipelineNode';
import DatabaseNode from '../components/DatabaseNode';
import DashboardNode from '../components/DashboardNode';
import ConnectingLines from '../components/ConnectingLines';
import GlitchText from '../components/shared/GlitchText';
import TechyRobot from '../components/TechyRobot';
import FloatingCodeSnippet from '../components/FloatingCodeSnippet';
import TechDecorations from '../components/TechDecorations';
import FloatingTechBadges from '../components/FloatingTechBadges';
import ContactSection from '../components/shared/ContactSection';

const codeSnippets = [
  {
    language: 'React',
    lines: [
      'const App = () => {',
      '  return (',
      '    <Portfolio />',
      '  );',
      '};'
    ]
  },
  {
    language: 'Node.js',
    lines: [
      'app.get("/api", (req, res) => {',
      '  res.json({',
      '    status: "success"',
      '  });',
      '});'
    ]
  },
  {
    language: 'MongoDB',
    lines: [
      'db.users.find({',
      '  role: "developer",',
      '  active: true',
      '}).limit(10);'
    ]
  },
  {
    language: 'CSS',
    lines: [
      '.container {',
      '  display: flex;',
      '  justify-content: center;',
      '  gap: 2rem;',
      '}'
    ]
  }
];

export default function HomePage({ onStepHover, onStepLeave }) {
  return (
    <div className="pipeline-container">
      {/* ── Tech Decorations ── */}
      <TechDecorations />

      {/* ── SVG Connecting Lines (z-index 1) ── */}
      <ConnectingLines />

      {/* ── Header ── */}
      <GlitchText subtitle="From HTML to Deployment — A Techy Pipeline">
        My Journey
      </GlitchText>

      {/* ── Techy Robot Assistant ── */}
      <TechyRobot />

      {/* ── Floating Code Snippets ── */}
      <FloatingCodeSnippet code={codeSnippets[0]} position="top-left" delay={0.5} />
      <FloatingCodeSnippet code={codeSnippets[1]} position="top-right" delay={0.7} />
      <FloatingCodeSnippet code={codeSnippets[2]} position="bottom-left" delay={0.9} />
      <FloatingCodeSnippet code={codeSnippets[3]} position="bottom-right" delay={1.1} />

      {/* ── Floating Tech Badges ── */}
      <FloatingTechBadges />

      {/* ── Nodes Layer (z-index 10) ── */}
      <div className="nodes-layer">
        {/* Row 1: Code Editor */}
        <div className="node-row left">
          <FloatingWrapper delay={0} duration={4.2} yOffset={8} rotateRange={0.4}>
            <CodeEditorNode />
          </FloatingWrapper>
        </div>

        {/* Row 2: Pipeline */}
        <div className="node-row right">
          <FloatingWrapper delay={0.8} duration={3.8} yOffset={6} rotateRange={0.6}>
            <PipelineNode
              onStepHover={onStepHover}
              onStepLeave={onStepLeave}
            />
          </FloatingWrapper>
        </div>

        {/* Row 3: Database */}
        <div className="node-row left">
          <FloatingWrapper delay={1.5} duration={4.5} yOffset={10} rotateRange={0.3}>
            <DatabaseNode />
          </FloatingWrapper>
        </div>

        {/* Row 4: Dashboard */}
        <div className="node-row center">
          <FloatingWrapper delay={0.4} duration={3.6} yOffset={7} rotateRange={0.5}>
            <DashboardNode />
          </FloatingWrapper>
        </div>
      </div>

      {/* ── Contact Section ── */}
      <ContactSection />

      {/* ── Footer ── */}
      <footer className="pipeline-footer">
        <span>✦ Pipeline Complete ✦</span>
      </footer>
    </div>
  );
}
