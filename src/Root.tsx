import React from 'react';
import { Composition } from 'remotion';
import { ImanGadzhiEdit } from './ImanGadzhiEdit';

// Total output frames: 6 clips × avg 120 frames = 720 frames @ 30fps = 24 seconds
// Adjust durationInFrames to match your source video length
export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="ImanGadzhi"
        component={ImanGadzhiEdit}
        durationInFrames={720}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
      {/* Vertical / Reels version */}
      <Composition
        id="ImanGadzhiVertical"
        component={ImanGadzhiEdit}
        durationInFrames={720}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
    </>
  );
};
