import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface FlashTransitionProps {
  atFrame: number;
  durationFrames?: number;
}

// White flash on cut — signature aggressive transition
export const FlashTransition: React.FC<FlashTransitionProps> = ({
  atFrame,
  durationFrames = 6,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [atFrame, atFrame + 2, atFrame + durationFrames],
    [0, 0.85, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#ffffff',
        opacity,
        pointerEvents: 'none',
        zIndex: 90,
      }}
    />
  );
};
