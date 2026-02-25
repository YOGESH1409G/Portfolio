import { useEffect, useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from './components/shared/Navigation';
import ScrollToTop from './components/shared/ScrollToTop';
import Footer from './components/shared/Footer';
import TechyBackground from './components/shared/TechyBackground';
import MagneticTooltip from './components/MagneticTooltip';
import LoadingScreen from './components/shared/LoadingScreen';
import ScrollProgress from './components/shared/ScrollProgress';
import ResumeButton from './components/shared/ResumeButton';
import PageTransition from './components/shared/PageTransition';

import HomePage from './pages/HomePage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import EducationPage from './pages/EducationPage';

import './App.css';
import './components.css';

gsap.registerPlugin(ScrollTrigger);

// Animated Routes Component (needs to be inside Router)
function AnimatedRoutes({ onStepHover, onStepLeave }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route 
          path="/" 
          element={
            <PageTransition>
              <HomePage 
                onStepHover={onStepHover}
                onStepLeave={onStepLeave}
              />
            </PageTransition>
          } 
        />
        <Route 
          path="/skills" 
          element={
            <PageTransition>
              <SkillsPage />
            </PageTransition>
          } 
        />
        <Route 
          path="/projects" 
          element={
            <PageTransition>
              <ProjectsPage />
            </PageTransition>
          } 
        />
        <Route 
          path="/education" 
          element={
            <PageTransition>
              <EducationPage />
            </PageTransition>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // ── Lenis smooth scroll ──
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  // ── Magnetic tooltip state (global) ──
  const [tooltip, setTooltip] = useState({
    text: '',
    visible: false,
    x: 0,
    y: 0,
  });

  // Global mouse tracker
  const handleMouseMove = useCallback((e) => {
    setTooltip((prev) => ({
      ...prev,
      x: e.clientX,
      y: e.clientY,
    }));
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  const handleStepHover = useCallback((text) => {
    setTooltip((prev) => ({ ...prev, text, visible: true }));
  }, []);

  const handleStepLeave = useCallback(() => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  }, []);

  return (
    <>
      {/* ── Loading Screen ── */}
      <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <Router>
          <ScrollToTop />
          
          {/* ── Scroll Progress Indicator ── */}
          <ScrollProgress />

          <div className="app">
            {/* ── Techy Background Effects ── */}
            <TechyBackground />

            {/* ── Skip to main content (accessibility) ── */}
            <a href="#main-content" className="skip-to-main">
              Skip to main content
            </a>

            {/* ── Fixed Navigation ── */}
            <Navigation />

            {/* ── Page Routes with Transitions ── */}
            <main id="main-content">
              <AnimatedRoutes 
                onStepHover={handleStepHover}
                onStepLeave={handleStepLeave}
              />
            </main>

            {/* ── Footer ── */}
            <Footer />

            {/* ── Resume Download Button ── */}
            <ResumeButton />

            {/* ── Global Magnetic Tooltip ── */}
            <MagneticTooltip
              text={tooltip.text}
              visible={tooltip.visible}
              x={tooltip.x}
              y={tooltip.y}
            />
          </div>
        </Router>
      )}
    </>
  );
}
