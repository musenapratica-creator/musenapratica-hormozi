import React, { useRef } from 'react';

type Tilt3DProps = {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
};

export const Tilt3D: React.FC<Tilt3DProps> = ({ children, className = '', intensity = 6 }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * intensity).toFixed(2);
    const ry = (px * intensity).toFixed(2);
    node.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
  };

  const handlePointerLeave = () => {
    const node = containerRef.current;
    if (!node) return;
    node.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`perspective-3d min-w-0 transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};
