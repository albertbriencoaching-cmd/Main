import React from 'react';
import { useCurrentFrame, spring, useVideoConfig } from 'remotion';

interface StatCardProps {
  number: string;
  label: string;
  startFrame: number;
  endFrame: number;
  x?: number;
  y?: number;
}

// Floating stat/callout card — classic Iman Gadzhi wealth flexing element
export const StatCard: React.FC<StatCardProps> = ({
  number,
  label,
  startFrame,
  endFrame,
  x = 60,
  y = 200,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const localFrame = frame - startFrame;

  const scale = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.5 },
    from: 0,
    to: 1,
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `scale(${scale})`,
        transformOrigin: 'left center',
        zIndex: 55,
        background: 'rgba(0,0,0,0.75)',
        border: '1px solid rgba(245,197,24,0.6)',
        borderLeft: '4px solid #F5C518',
        padding: '14px 24px',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div
        style={{
          fontFamily: '"Impact", "Arial Black", sans-serif',
          fontSize: 52,
          fontWeight: 900,
          color: '#F5C518',
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}
      >
        {number}
      </div>
      <div
        style={{
          fontFamily: '"Arial", sans-serif',
          fontSize: 16,
          fontWeight: 600,
          color: '#FFFFFF',
          textTransform: 'uppercase',
          letterSpacing: '0.14em',
          marginTop: 4,
          opacity: 0.85,
        }}
      >
        {label}
      </div>
    </div>
  );
};
