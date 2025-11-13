'use client';

import { useEffect, useRef } from 'react';

export function Globe({ className }) {
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const updateCanvasSize = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth || 400;
        canvas.height = container.clientHeight || 400;
      }
    };

    updateCanvasSize();
    
    // Only add event listener if window is available (client-side)
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', updateCanvasSize);
    }

    // Animation variables
    let angle = 0;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(canvas.width, canvas.height) * 0.35;

    const draw = () => {
      // Safety check
      if (!ctx || !canvas || canvas.width === 0 || canvas.height === 0) {
        animationFrameRef.current = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update canvas size if needed
      const container = canvas.parentElement;
      if (container && (canvas.width !== container.clientWidth || canvas.height !== container.clientHeight)) {
        updateCanvasSize();
        // Recalculate after size update
        if (canvas.width === 0 || canvas.height === 0) {
          animationFrameRef.current = requestAnimationFrame(draw);
          return;
        }
      }

      const currentCenterX = canvas.width / 2;
      const currentCenterY = canvas.height / 2;
      const currentRadius = Math.max(Math.min(canvas.width, canvas.height) * 0.35, 10); // Minimum radius of 10

      // Draw main globe circle
      ctx.strokeStyle = '#0ea5e9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(currentCenterX, currentCenterY, currentRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Draw latitude lines
      for (let i = 1; i < 4; i++) {
        const latAngle = (i * Math.PI) / 4 - Math.PI / 2; // Range from -π/2 to π/2
        const latRadius = Math.abs(currentRadius * Math.cos(latAngle));
        const latY = currentCenterY + currentRadius * Math.sin(latAngle);
        const minorRadius = Math.max(latRadius * 0.3, 1); // Ensure minimum radius of 1
        
        // Only draw if the radius is valid and within canvas bounds
        if (latRadius > 1 && minorRadius > 1 && latY > 0 && latY < canvas.height) {
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(currentCenterX, latY, latRadius, minorRadius, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Draw longitude lines (rotating)
      angle += 0.01;
      for (let i = 0; i < 8; i++) {
        const lonAngle = angle + (i * Math.PI * 2) / 8;
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(currentCenterX, currentCenterY, currentRadius, lonAngle, lonAngle + Math.PI);
        ctx.stroke();
      }

      // Draw flight path lines (animated)
      const flightPaths = [
        { angle: angle, color: '#0ea5e9', width: 2 },
        { angle: angle + Math.PI / 3, color: '#38bdf8', width: 2 },
        { angle: angle + (Math.PI * 2) / 3, color: '#7dd3fc', width: 2 },
      ];

      flightPaths.forEach((path) => {
        const startX = currentCenterX + Math.cos(path.angle) * currentRadius * 0.6;
        const startY = currentCenterY + Math.sin(path.angle) * currentRadius * 0.6;
        const endX = currentCenterX + Math.cos(path.angle + Math.PI) * currentRadius * 0.6;
        const endY = currentCenterY + Math.sin(path.angle + Math.PI) * currentRadius * 0.6;

        ctx.strokeStyle = path.color;
        ctx.lineWidth = path.width;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      animationFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', updateCanvasSize);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className={className} style={{ width: '100%', height: '100%', position: 'relative' }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
    </div>
  );
}
