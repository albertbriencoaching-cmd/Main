import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface SubtitleLine {
  text: string;
  startFrame: number;
  endFrame: number;
}

interface SubtitleProps {
  lines: SubtitleLine[];
}

// Word-by-word captions with yellow highlight — Iman style talking-head captions
export const Subtitle: React.FC<SubtitleProps> = ({ lines }) => {
  const frame = useCurrentFrame();

  const activeLine = lines.find(
    (l) => frame >= l.startFrame && frame <= l.endFrame
  );

  if (!activeLine) return null;

  const localFrame = frame - activeLine.startFrame;
  const opacity = interpolate(localFrame, [0, 4], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const words = activeLine.text.split(' ');

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 100,
        left: 0,
        right: 0,
        textAlign: 'center',
        padding: '0 80px',
        zIndex: 60,
        opacity,
      }}
    >
      {words.map((word, i) => {
        const wordProgress = interpolate(
          localFrame,
          [i * 3, i * 3 + 6],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
        const isHighlight = i % 4 === 0;
        return (
          <span
            key={i}
            style={{
              fontFamily: '"Arial Black", Impact, sans-serif',
              fontSize: 38,
              fontWeight: 900,
              color: isHighlight ? '#F5C518' : '#FFFFFF',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              textShadow: '2px 2px 8px rgba(0,0,0,1), 0 0 20px rgba(0,0,0,0.8)',
              marginRight: 10,
              opacity: wordProgress,
              display: 'inline-block',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
