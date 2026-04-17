import React from 'react';

// Classic cinematic 2.35:1 aspect ratio black bars
export const Letterbox: React.FC = () => (
  <>
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 80,
        backgroundColor: '#000',
        zIndex: 100,
      }}
    />
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 80,
        backgroundColor: '#000',
        zIndex: 100,
      }}
    />
  </>
);
