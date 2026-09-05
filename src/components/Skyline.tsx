/** Building silhouettes as [x, width, height], drawn up from the baseline. */
type Building = [number, number, number];

const BACK: Building[] = [
  [10, 54, 150],
  [74, 38, 96],
  [122, 64, 190],
  [196, 44, 124],
  [250, 72, 160],
  [332, 40, 214],
  [382, 58, 130],
  [450, 48, 176],
  [508, 66, 112],
  [584, 42, 198],
  [636, 60, 142],
  [706, 50, 168],
  [766, 70, 120],
  [846, 44, 204],
  [900, 56, 134],
  [966, 48, 172],
  [1024, 68, 116],
  [1102, 52, 158],
];

const FRONT: Building[] = [
  [0, 76, 92],
  [86, 58, 118],
  [154, 84, 76],
  [248, 62, 104],
  [320, 90, 84],
  [420, 54, 126],
  [484, 78, 70],
  [572, 66, 110],
  [648, 86, 80],
  [744, 58, 118],
  [812, 74, 72],
  [896, 62, 106],
  [968, 88, 86],
  [1066, 68, 112],
];

/** Antennas on the tallest back towers: [x, height above the roof]. */
const SPIRES: [number, number][] = [
  [352, 32],
  [605, 28],
  [868, 36],
];

const BASE = 260;

/** A few lit windows, placed on a grid so they read as a city, not noise. */
function windows() {
  const lit: { x: number; y: number }[] = [];
  FRONT.forEach(([x, w, h], b) => {
    const top = BASE - h;
    for (let cx = x + 9; cx < x + w - 6; cx += 13) {
      for (let cy = top + 12; cy < BASE - 10; cy += 16) {
        // Deterministic scatter — roughly a third of the windows are lit.
        if ((b * 7 + cx * 3 + cy) % 11 < 4) lit.push({ x: cx, y: cy });
      }
    }
  });
  return lit;
}

const LIT = windows();

/**
 * A faded Gotham skyline for the foot of a band. Drawn in currentColor so it
 * picks up whichever band it sits in.
 */
export function Skyline({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 1200 ${BASE}`}
      /* Stretched rather than cropped: in a short strip, `slice` would cut the
         roofline off and leave a row of identical columns. */
      preserveAspectRatio="none"
      className={className}
      aria-hidden
      focusable="false"
    >
      {/* Opacity lives per layer, not on a wrapper, so the lit windows keep
          their glow instead of being crushed along with the silhouettes. */}
      <g fill="currentColor" opacity="0.055">
        {BACK.map(([x, w, h]) => (
          <rect key={`b${x}`} x={x} y={BASE - h} width={w} height={h} />
        ))}
        {SPIRES.map(([x, h]) => {
          const tower = BACK.find(([bx, bw]) => x >= bx && x <= bx + bw);
          const roof = tower ? BASE - tower[2] : BASE;
          return <rect key={`s${x}`} x={x} y={roof - h} width={2.5} height={h} />;
        })}
      </g>

      <g fill="currentColor" opacity="0.1">
        {FRONT.map(([x, w, h]) => (
          <rect key={`f${x}`} x={x} y={BASE - h} width={w} height={h} />
        ))}
      </g>

      <g fill="var(--color-signal-fill)" opacity="0.3">
        {LIT.map(({ x, y }) => (
          <rect key={`w${x}-${y}`} x={x} y={y} width={3} height={5} />
        ))}
      </g>
    </svg>
  );
}
