import React, { useEffect, useRef } from 'react';

export const SnowParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles: { x: number; y: number; r: number; d: number; }[] = [];
    const maxParticles = 100;

    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 1, // radius
        d: Math.random() * maxParticles // density
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
      ctx.beginPath();
      
      for (let i = 0; i < maxParticles; i++) {
        const p = particles[i];
        ctx.moveTo(p.x, p.y);
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
      }
      
      ctx.fill();
      update();
    };

    let angle = 0;
    const update = () => {
      angle += 0.01;
      for (let i = 0; i < maxParticles; i++) {
        const p = particles[i];
        // Updating X and Y coordinates
        // We add 1 to cos function to prevent negative values which might move flakes upwards
        // Every particle has its own density which can be used to make the downward movement different for each flake
        // Make it more random by adding in the radius
        p.y += Math.cos(angle + p.d) + 1 + p.r / 2;
        p.x += Math.sin(angle) * 2;

        // Sending flakes back from the top when it exits
        if (p.x > w + 5 || p.x < -5 || p.y > h) {
          if (i % 3 > 0) {
            // 66.67% of the flakes
            particles[i] = { x: Math.random() * w, y: -10, r: p.r, d: p.d };
          } else {
            // If the flake is exitting from the right
            if (Math.sin(angle) > 0) {
              // Enter from the left
              particles[i] = { x: -5, y: Math.random() * h, r: p.r, d: p.d };
            } else {
              // Enter from the right
              particles[i] = { x: w + 5, y: Math.random() * h, r: p.r, d: p.d };
            }
          }
        }
      }
    };

    const handleResize = () => {
      if (canvas) {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    const animationId = setInterval(draw, 33);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(animationId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 pointer-events-none z-20 mix-blend-screen"
    />
  );
};