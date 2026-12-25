import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [trails, setTrails] = useState([]);
  const [ripples, setRipples] = useState([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const trailsRef = useRef([]);
  const ripplesRef = useRef([]);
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

    const handleClick = (e) => {
      // Create ripple effect on click
      const newRipple = {
        x: e.clientX,
        y: e.clientY,
        id: Date.now() + Math.random(),
        scale: 0,
        opacity: 1,
      };

      ripplesRef.current = [...ripplesRef.current, newRipple];
    };

    const animateTrails = () => {
      // Fade out trails
      trailsRef.current = trailsRef.current
        .map(trail => ({
          ...trail,
          opacity: trail.opacity - 0.05,
        }))
        .filter(trail => trail.opacity > 0);

      // Animate ripples
      ripplesRef.current = ripplesRef.current
        .map(ripple => ({
          ...ripple,
          scale: ripple.scale + 0.08,
          opacity: ripple.opacity - 0.025,
        }))
        .filter(ripple => ripple.opacity > 0 && ripple.scale < 3);

      setTrails([...trailsRef.current]);
      setRipples([...ripplesRef.current]);
      animationFrameRef.current = requestAnimationFrame(animateTrails);
    };

    window.addEventListener('mousemove', updateCursor);
    window.addEventListener('click', handleClick);
    animationFrameRef.current = requestAnimationFrame(animateTrails);

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      window.removeEventListener('click', handleClick);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Ripple effects on click */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="custom-cursor-ripple"
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
            opacity: ripple.opacity,
            transform: `translate(-50%, -50%) scale(${ripple.scale})`,
          }}
        />
      ))}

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
