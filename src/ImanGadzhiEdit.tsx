import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import { Letterbox } from './components/Letterbox';
import { ImpactText } from './components/ImpactText';
import { ColorGrade } from './components/ColorGrade';
import { FlashTransition } from './components/FlashTransition';
import { LowerThird } from './components/LowerThird';
import { StatCard } from './components/StatCard';
import { Subtitle } from './components/Subtitle';
import { ProgressBar } from './components/ProgressBar';

// ─── EDIT CONFIGURATION ───────────────────────────────────────────────────────
// Place your video file at:  public/0415.mp4
// The edit timeline below assumes a ~60-second source clip at 30fps (1800 frames).
// Adjust CUT_POINTS and TEXT_OVERLAYS to match your actual footage.

const VIDEO_SRC = 'public/0415.mp4';

// Cut points in SOURCE frames (where to slice the video)
const CUTS = [
  { from: 0,   to: 90  },  // clip 1 – hook / opening
  { from: 90,  to: 210 },  // clip 2 – main statement
  { from: 210, to: 330 },  // clip 3 – proof / credibility
  { from: 330, to: 450 },  // clip 4 – insight 1
  { from: 450, to: 570 },  // clip 5 – insight 2
  { from: 570, to: 720 },  // clip 6 – call to action / closer
];

// Build timeline: each clip placed sequentially in output timeline
function buildTimeline(cuts: typeof CUTS) {
  let cursor = 0;
  return cuts.map((cut) => {
    const outStart = cursor;
    const duration = cut.to - cut.from;
    cursor += duration;
    return { ...cut, outStart, duration };
  });
}

const TIMELINE = buildTimeline(CUTS);
const TOTAL_FRAMES = TIMELINE.reduce((sum, c) => sum + c.duration, 0);

// ─── TEXT OVERLAY DATA ────────────────────────────────────────────────────────
const IMPACT_TEXTS = [
  {
    text: 'THIS CHANGED EVERYTHING',
    startFrame: 5,
    endFrame: 65,
    top: '22%',
    fontSize: 86,
    animationType: 'slam' as const,
  },
  {
    text: 'THE TRUTH NOBODY TELLS YOU',
    startFrame: 95,
    endFrame: 175,
    top: '18%',
    fontSize: 74,
    animationType: 'slide-up' as const,
  },
  {
    text: '$0 → $1,000,000',
    startFrame: 220,
    endFrame: 305,
    top: '20%',
    fontSize: 96,
    accent: true,
    animationType: 'slam' as const,
  },
  {
    text: 'MOST PEOPLE WILL IGNORE THIS',
    startFrame: 340,
    endFrame: 420,
    top: '19%',
    fontSize: 70,
    animationType: 'slide-up' as const,
  },
  {
    text: 'ARE YOU READY?',
    startFrame: 460,
    endFrame: 540,
    top: '20%',
    fontSize: 90,
    accent: true,
    animationType: 'slam' as const,
  },
  {
    text: 'WATCH THIS TO THE END',
    startFrame: 580,
    endFrame: 680,
    top: '20%',
    fontSize: 80,
    animationType: 'fade' as const,
  },
];

const LOWER_THIRDS = [
  {
    title: 'Albert Brien',
    subtitle: 'Online Business Coach',
    startFrame: 30,
    endFrame: 85,
  },
  {
    title: 'The Method',
    subtitle: 'That Actually Works',
    startFrame: 345,
    endFrame: 435,
  },
];

const STAT_CARDS = [
  { number: '10K+', label: 'Students Transformed', startFrame: 225, endFrame: 325, x: 60, y: 280 },
  { number: '6 Figures', label: 'Average Student Result', startFrame: 470, endFrame: 555, x: 60, y: 300 },
];

const SUBTITLES = [
  { text: 'What I am about to share changed my life', startFrame: 15, endFrame: 65 },
  { text: 'And it will change yours too if you apply it', startFrame: 100, endFrame: 160 },
  { text: 'Most people spend years figuring this out', startFrame: 220, endFrame: 295 },
  { text: 'I am going to show you the shortcut', startFrame: 340, endFrame: 410 },
  { text: 'The ones who act on this win', startFrame: 465, endFrame: 535 },
  { text: 'Start today. Not tomorrow. Today.', startFrame: 585, endFrame: 695 },
];

// Flash cuts between each major clip
const FLASH_FRAMES = TIMELINE.slice(1).map((clip) => clip.outStart);

// ─── MAIN COMPOSITION ─────────────────────────────────────────────────────────
export const ImanGadzhiEdit: React.FC = () => {
  const frame = useCurrentFrame();

  // Slight global vignette pulse on beat (every 30 frames)
  const beatPulse = interpolate(
    frame % 30,
    [0, 3, 6],
    [0, 0.12, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#000', overflow: 'hidden' }}>
      <ColorGrade>
        {/* ── VIDEO CLIPS ── */}
        {TIMELINE.map((clip, i) => (
          <Sequence
            key={i}
            from={clip.outStart}
            durationInFrames={clip.duration}
          >
            <AbsoluteFill>
              <Video
                src={VIDEO_SRC}
                startFrom={clip.from}
                endAt={clip.to}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  // Slight desaturation + contrast boost per clip
                  filter: `saturate(0.82) contrast(1.18) brightness(0.95)`,
                }}
              />
            </AbsoluteFill>
          </Sequence>
        ))}

        {/* ── BEAT VIGNETTE PULSE ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            boxShadow: `inset 0 0 120px ${beatPulse * 120}px rgba(0,0,0,${beatPulse})`,
            pointerEvents: 'none',
            zIndex: 15,
          }}
        />

        {/* ── FLASH TRANSITIONS ── */}
        {FLASH_FRAMES.map((f, i) => (
          <FlashTransition key={i} atFrame={f} durationFrames={5} />
        ))}

        {/* ── IMPACT TEXT OVERLAYS ── */}
        {IMPACT_TEXTS.map((t, i) => (
          <ImpactText key={i} {...t} />
        ))}

        {/* ── LOWER THIRDS ── */}
        {LOWER_THIRDS.map((l, i) => (
          <LowerThird key={i} {...l} />
        ))}

        {/* ── STAT CARDS ── */}
        {STAT_CARDS.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}

        {/* ── SUBTITLES ── */}
        <Subtitle lines={SUBTITLES} />

        {/* ── CINEMATIC LETTERBOX ── */}
        <Letterbox />

        {/* ── PROGRESS BAR ── */}
        <ProgressBar />
      </ColorGrade>
    </AbsoluteFill>
  );
};
