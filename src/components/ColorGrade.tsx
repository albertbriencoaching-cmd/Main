import React from 'react';

// Iman Gadzhi signature: teal shadows, warm highlights, high contrast, slight desaturation
export const ColorGrade: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: 'relative', width: '100%', height: '100%' }}>
    {children}
    {/* Teal shadow overlay */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(ellipse at center, transparent 40%, rgba(0,20,30,0.45) 100%)',
        mixBlendMode: 'multiply',
        pointerEvents: 'none',
        zIndex: 10,
      }}
    />
    {/* Warm highlight center */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(255,200,100,0.08) 0%, transparent 70%)',
        mixBlendMode: 'screen',
        pointerEvents: 'none',
        zIndex: 11,
      }}
    />
    {/* Film grain texture */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.04,
        background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: '150px 150px',
        pointerEvents: 'none',
        zIndex: 12,
      }}
    />
  </div>
);
