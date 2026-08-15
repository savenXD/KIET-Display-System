import React from 'react';

// 1. Lightweight Texture Overlay (Static, No feTurbulence GPU load)
export const NoiseOverlay = () => null;

// 2. Low-End Optimized Static Background Shapes
export const FloatingShapes = () => {
  const shapes = [
    { type: 'circle', color: '#E67E22', size: 40, top: '20%', left: '10%' },
    { type: 'square', color: '#2C3E50', size: 60, top: '70%', left: '80%' },
    { type: 'triangle', color: '#F39C12', size: 50, top: '15%', left: '85%' },
    { type: 'circle', color: '#2C3E50', size: 30, top: '80%', left: '20%' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {shapes.map((shape, i) => (
        <div
          key={i}
          className="absolute opacity-10"
          style={{
            top: shape.top,
            left: shape.left,
            backgroundColor: shape.type !== 'triangle' ? shape.color : 'transparent',
            borderRadius: shape.type === 'circle' ? '50%' : shape.type === 'square' ? '12px' : '0',
            borderBottom: shape.type === 'triangle' ? `${shape.size}px solid ${shape.color}` : 'none',
            borderLeft: shape.type === 'triangle' ? `${shape.size/2}px solid transparent` : 'none',
            borderRight: shape.type === 'triangle' ? `${shape.size/2}px solid transparent` : 'none',
            width: shape.type === 'triangle' ? 0 : shape.size,
            height: shape.type === 'triangle' ? 0 : shape.size,
          }}
        />
      ))}
    </div>
  );
};

// 3. Static High-Performance Background Graphics
export const BackgroundSVG = () => (
  <div className="absolute inset-0 z-0 overflow-hidden bg-[#F8F9FA]">
    <div className="absolute inset-0 bg-gradient-to-br from-[#F8F9FA] via-[#f3f4f6] to-[#e5e7eb]" />
    <div 
      className="absolute -right-[10%] -top-[40%] w-[70vh] h-[70vh] opacity-[0.04] border-[30px] border-dashed border-[#2C3E50] rounded-full"
    />
    <div 
      className="absolute -right-[5%] -top-[30%] w-[50vh] h-[50vh] opacity-[0.08] border-[2px] border-[#E67E22] rounded-full"
    />
  </div>
);