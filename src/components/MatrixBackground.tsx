import React, { useEffect, useRef } from 'react';

export const MatrixBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters pool: binary, code symbols, brand letters
    const characters = '01{}/<>APIXCODEJAVA';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Array to track Y position of drops for each column
    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    const draw = () => {
      // Clear with translucent off-white trail to create smooth rain effect
      ctx.fillStyle = 'rgba(248, 250, 251, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px 'Fira Code', monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Random character
        const char = characters.charAt(Math.floor(Math.random() * characters.length));
        
        // Subtle blue to cyan gradient color with low opacity for light theme legibility
        const opacity = Math.random() * 0.18 + 0.05;
        if (i % 3 === 0) {
          ctx.fillStyle = `rgba(37, 99, 235, ${opacity})`; // Deep blue
        } else if (i % 3 === 1) {
          ctx.fillStyle = `rgba(6, 182, 212, ${opacity})`; // Cyan
        } else {
          ctx.fillStyle = `rgba(79, 70, 229, ${opacity})`; // Indigo
        }

        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(char, x, y);

        // Reset drop to top randomly after it crosses bottom
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80 z-0"
    />
  );
};
