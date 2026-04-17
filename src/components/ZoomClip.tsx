import React from 'react';
import { useCurrentFrame, interpolate, Video } from 'remotion';

interface ZoomClipProps {
  src: string;
  startFrom: number;
  endAt: number;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
  panY?: number;
}

// Ken Burns / push-in zoom effect — Iman loves slow zooms on cuts
export const ZoomClip: React.FC<ZoomClipProps> = ({
  src,
  startFrom,
  endAt,
  zoomFrom = 1.0,
  zoomTo = 1.08,
  panX = 0,
  panY = 0,
}) => {
  const frame = useCurrentFrame();
  const duration = endAt - startFrom;

  const scale = interpolate(frame, [startFrom, endAt], [zoomFrom, zoomTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateX = interpolate(frame, [startFrom, endAt], [0, panX], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(frame, [startFrom, endAt], [0, panY], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <Video
          src={src}
          startFrom={startFrom}
          endAt={endAt}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
        />
      </div>
    </div>
  );
};
