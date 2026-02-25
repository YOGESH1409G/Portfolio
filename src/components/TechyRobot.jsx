import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './TechyRobot.css';

export default function TechyRobot() {
  const robotRef = useRef(null);
  const eyeLeftRef = useRef(null);
  const eyeRightRef = useRef(null);
  const antennaRef = useRef(null);
  const armLeftRef = useRef(null);
  const armRightRef = useRef(null);
  const chestLightRef = useRef(null);

  useEffect(() => {
    // Floating animation for the entire robot
    gsap.to(robotRef.current, {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });

    // Subtle rotation
    gsap.to(robotRef.current, {
      rotation: 2,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Blinking eyes
    const blinkEyes = () => {
      const tl = gsap.timeline();
      tl.to([eyeLeftRef.current, eyeRightRef.current], {
        scaleY: 0.1,
        duration: 0.1,
        ease: 'power2.inOut',
      })
      .to([eyeLeftRef.current, eyeRightRef.current], {
        scaleY: 1,
        duration: 0.1,
        ease: 'power2.inOut',
      });
    };

    const blinkInterval = setInterval(() => {
      if (Math.random() > 0.3) {
        blinkEyes();
      }
    }, 2000);

    // Antenna oscillation
    gsap.to(antennaRef.current, {
      rotation: 8,
      transformOrigin: 'bottom center',
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Moving arms
    gsap.to(armLeftRef.current, {
      rotation: -15,
      transformOrigin: 'top right',
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });

    gsap.to(armRightRef.current, {
      rotation: 15,
      transformOrigin: 'top left',
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      delay: 1.25,
    });

    // Pulsing chest light
    gsap.to(chestLightRef.current, {
      opacity: 0.3,
      scale: 0.9,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Circuit patterns animation
    const circuits = robotRef.current?.querySelectorAll('.circuit-line');
    if (circuits) {
      gsap.to(circuits, {
        opacity: 0.8,
        duration: 0.5,
        stagger: {
          amount: 2,
          repeat: -1,
          yoyo: true,
        },
      });
    }

    return () => {
      clearInterval(blinkInterval);
    };
  }, []);

  return (
    <div className="robot-container">
      <div className="robot" ref={robotRef}>
        {/* Antenna */}
        <div className="antenna" ref={antennaRef}>
          <div className="antenna-tip"></div>
        </div>

        {/* Head */}
        <div className="robot-head">
          {/* Eyes */}
          <div className="eyes">
            <div className="eye left" ref={eyeLeftRef}>
              <div className="pupil"></div>
            </div>
            <div className="eye right" ref={eyeRightRef}>
              <div className="pupil"></div>
            </div>
          </div>

          {/* Display panel */}
          <div className="display-panel">
            <div className="display-line"></div>
            <div className="display-line"></div>
            <div className="display-line"></div>
          </div>
        </div>

        {/* Body */}
        <div className="robot-body">
          {/* Chest light/core */}
          <div className="chest-core" ref={chestLightRef}>
            <div className="core-ring"></div>
            <div className="core-center"></div>
          </div>

          {/* Circuit patterns */}
          <svg className="circuit-pattern" viewBox="0 0 100 120">
            <path className="circuit-line" d="M 20 30 L 30 30 L 30 50" />
            <path className="circuit-line" d="M 80 30 L 70 30 L 70 50" />
            <path className="circuit-line" d="M 50 60 L 50 80" />
            <circle className="circuit-dot" cx="30" cy="50" r="2" />
            <circle className="circuit-dot" cx="70" cy="50" r="2" />
            <circle className="circuit-dot" cx="50" cy="80" r="2" />
          </svg>

          {/* Panel details */}
          <div className="panel-lights">
            <span className="panel-light"></span>
            <span className="panel-light"></span>
            <span className="panel-light"></span>
          </div>
        </div>

        {/* Arms */}
        <div className="arm left" ref={armLeftRef}>
          <div className="arm-segment upper"></div>
          <div className="arm-joint"></div>
          <div className="arm-segment lower"></div>
          <div className="hand"></div>
        </div>

        <div className="arm right" ref={armRightRef}>
          <div className="arm-segment upper"></div>
          <div className="arm-joint"></div>
          <div className="arm-segment lower"></div>
          <div className="hand"></div>
        </div>

        {/* Legs */}
        <div className="robot-legs">
          <div className="leg left">
            <div className="leg-segment"></div>
            <div className="foot"></div>
          </div>
          <div className="leg right">
            <div className="leg-segment"></div>
            <div className="foot"></div>
          </div>
        </div>
      </div>

      {/* Shadow */}
      <div className="robot-shadow"></div>
    </div>
  );
}
