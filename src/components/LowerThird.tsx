import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface LowerThirdProps {
  title: string;
  subtitle?: string;
  startFrame: number;
  endFrame: number;
}

export const LowerThird: React.FC<LowerThirdProps> = ({
  title,
  subtitle,
  startFrame,
  endFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const localFrame = frame - startFrame;

  const slideIn = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 200, mass: 0.8 },
    from: -300,
    to: 0,
  });

  const exitTranslate = interpolate(
    frame,
    [endFrame - 12, endFrame],
    [0, -300],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateX = frame < endFrame - 12 ? slideIn : exitTranslate;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 120,
        left: 60,
        transform: `translateX(${translateX}px)`,
        zIndex: 60,
      }}
    >
      <div
        style={{
          borderLeft: '5px solid #F5C518',
          paddingLeft: 16,
        }}
      >
        <div
          style={{
            fontFamily: '"Arial Black", Impact, sans-serif',
            fontSize: 36,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            textShadow: '2px 2px 8px rgba(0,0,0,0.9)',
            lineHeight: 1,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontFamily: '"Arial", sans-serif',
              fontSize: 22,
              fontWeight: 400,
              color: '#F5C518',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginTop: 6,
              textShadow: '1px 1px 6px rgba(0,0,0,0.9)',
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
