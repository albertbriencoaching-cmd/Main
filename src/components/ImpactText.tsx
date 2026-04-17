import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

interface ImpactTextProps {
  text: string;
  startFrame: number;
  endFrame: number;
  top?: string | number;
  fontSize?: number;
  color?: string;
  accent?: boolean;
  uppercase?: boolean;
  align?: 'left' | 'center' | 'right';
  animationType?: 'slam' | 'slide-up' | 'fade';
}

export const ImpactText: React.FC<ImpactTextProps> = ({
  text,
  startFrame,
  endFrame,
  top = '50%',
  fontSize = 72,
  color = '#FFFFFF',
  accent = false,
  uppercase = true,
  align = 'center',
  animationType = 'slam',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const localFrame = frame - startFrame;
  const totalFrames = endFrame - startFrame;

  // Exit fade
  const exitOpacity = interpolate(
    frame,
    [endFrame - 8, endFrame],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  let scale = 1;
  let opacity = exitOpacity;
  let translateY = 0;

  if (animationType === 'slam') {
    scale = spring({
      frame: localFrame,
      fps,
      config: { damping: 14, stiffness: 280, mass: 0.6 },
      from: 1.4,
      to: 1,
    });
    opacity = interpolate(localFrame, [0, 3], [0, 1], { extrapolateRight: 'clamp' }) * exitOpacity;
  } else if (animationType === 'slide-up') {
    translateY = interpolate(localFrame, [0, 12], [40, 0], { extrapolateRight: 'clamp' });
    opacity = interpolate(localFrame, [0, 8], [0, 1], { extrapolateRight: 'clamp' }) * exitOpacity;
  } else if (animationType === 'fade') {
    opacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp' }) * exitOpacity;
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top,
        transform: `translateY(-50%) scale(${scale}) translateY(${translateY}px)`,
        textAlign: align,
        padding: '0 60px',
        zIndex: 50,
        opacity,
      }}
    >
      <span
        style={{
          fontFamily: '"Impact", "Arial Black", sans-serif',
          fontSize,
          fontWeight: 900,
          color: accent ? '#F5C518' : color,
          textTransform: uppercase ? 'uppercase' : 'none',
          letterSpacing: accent ? '0.04em' : '0.02em',
          WebkitTextStroke: accent ? '0px' : '2px rgba(0,0,0,0.8)',
          textShadow: accent
            ? '0 0 30px rgba(245,197,24,0.6), 3px 3px 0 #000'
            : '3px 3px 0 #000, 0 0 20px rgba(0,0,0,0.9)',
          display: 'inline-block',
          lineHeight: 1.1,
        }}
      >
        {text}
      </span>
    </div>
  );
};
