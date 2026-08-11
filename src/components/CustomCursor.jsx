import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [trails, setTrails] = useState([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const trailsRef = useRef([]);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    const updateCursor = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Add new trail point
      const newTrail = {
        x: e.clientX,
        y: e.clientY,
        id: Date.now() + Math.random(),
        opacity: 1,
      };

      trailsRef.current = [...trailsRef.current, newTrail].slice(-15); // Keep last 15 trails
    };

    const animateTrails = () => {
      // Fade out trails
      trailsRef.current = trailsRef.current
        .map(trail => ({
          ...trail,
          opacity: trail.opacity - 0.05,
        }))
        .filter(trail => trail.opacity > 0);

      setTrails([...trailsRef.current]);
      animationFrameRef.current = requestAnimationFrame(animateTrails);
    };

    window.addEventListener('mousemove', updateCursor);
    animationFrameRef.current = requestAnimationFrame(animateTrails);

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Trail particles */}
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="custom-cursor-trail"
          style={{
            left: `${trail.x}px`,
            top: `${trail.y}px`,
            opacity: trail.opacity,
            transform: `translate(-50%, -50%) scale(${trail.opacity})`,
          }}
        />
      ))}

      {/* Main cursor orb */}
      <div
        ref={cursorRef}
        className="custom-cursor-orb"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />

      {/* Outer glow ring */}
      <div
        className="custom-cursor-ring"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />
    </>
  );
}
