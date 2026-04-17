import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

// Thin gold progress bar at top — keeps viewers engaged
export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 4,
        backgroundColor: 'rgba(255,255,255,0.15)',
        zIndex: 200,
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #F5C518, #FFE066)',
          boxShadow: '0 0 8px rgba(245,197,24,0.8)',
        }}
      />
    </div>
  );
};
