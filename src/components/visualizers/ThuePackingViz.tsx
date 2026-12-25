import {useState} from 'react';
import {thuePackingDensity} from '../../utils/latticeMath';
import {MathTex} from '../MathTex';
import {SliderControl, VisualizerFrame} from './VisualizerFrame';

const DIST = 78; // 2r center-to-center distance in px
const CX = 260;
const CY = 190;

export function ThuePackingViz() {
  const [angle, setAngle] = useState<number>(60);
  const [radiusRatio, setRadiusRatio] = useState<number>(1.0);

  const rad = (angle * Math.PI) / 180;
  const v1 = {x: DIST, y: 0};
  const v2 = {x: DIST * Math.cos(rad), y: -DIST * Math.sin(rad)};
  const r = (DIST / 2) * radiusRatio;

  const maxHexDensity = Math.PI / (2 * Math.sqrt(3));
  const squareDensity = Math.PI / 4;
  const currentDensity = thuePackingDensity(angle) * radiusRatio * radiusRatio;
  const isHex = Math.abs(angle - 60) < 1.5 || Math.abs(angle - 120) < 1.5;
  const isSquare = Math.abs(angle - 90) < 1.5;
  const acuteRad = Math.min(rad, Math.PI - rad);
  const minDist = DIST * Math.min(1, 2 * Math.sin(acuteRad / 2));
  const overlapping = 2 * r > minDist + 0.5;
  const isTouching = !overlapping && radiusRatio > 0.98 && (Math.abs(2 * r - DIST) < 1);
  const kissing = isHex && isTouching ? 6 : isSquare && isTouching ? 4 : isTouching ? 4 : 0;

  const centers: Array<{x: number; y: number; i: number; j: number}> = [];
  for (let i = -3; i <= 3; i++) {
    for (let j = -3; j <= 3; j++) {
      const px = CX + i * v1.x + j * v2.x;
      const py = CY + i * v1.y + j * v2.y;
      if (px > -50 && px < 570 && py > -50 && py < 430) {
        centers.push({x: px, y: py, i, j});
      }
    }
  }

  // Fundamental parallelogram
  const p0 = {x: CX, y: CY};
  const p1 = {x: CX + v1.x, y: CY + v1.y};
  const p2 = {x: CX + v1.x + v2.x, y: CY + v1.y + v2.y};
  const p3 = {x: CX + v2.x, y: CY + v2.y};

  const stage = (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-label="2D lattice disk packing comparing square and hexagonal density"
    >
      {centers.map((c) => {
        const isOrigin = c.i === 0 && c.j === 0;
        const isNeighbor =
          radiusRatio > 0.98 &&
          ((Math.abs(c.i) === 1 && c.j === 0) ||
            (c.i === 0 && Math.abs(c.j) === 1) ||
            (isHex && ((angle < 90 && c.i === -c.j && Math.abs(c.i) === 1) || (angle > 90 && c.i === c.j && Math.abs(c.i) === 1))));
        return (
          <g key={`${c.i}-${c.j}`}>
            <circle
              cx={c.x}
              cy={c.y}
              r={r}
              fill={
                overlapping
                  ? '#FEE2E2'
                  : isOrigin
                    ? '#1D4ED8'
                    : isNeighbor
                      ? '#D1FAE5'
                      : '#EFF6FF'
              }
              fillOpacity={isOrigin ? 0.28 : 0.72}
              stroke={overlapping ? '#B91C1C' : isOrigin ? '#1D4ED8' : isNeighbor ? '#047857' : '#93C5FD'}
              strokeWidth={isOrigin ? 2.5 : 1.6}
            />
            <circle cx={c.x} cy={c.y} r="2.5" fill="#0F172A" />
          </g>
        );
      })}

      {/* Basis cell */}
      <polygon
        points={`${p0.x},${p0.y} ${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`}
        fill="none"
        stroke="#B45309"
        strokeWidth="2.2"
        strokeDasharray="5 4"
      />
    </svg>
  );

  const controls = (
    <>
      <SliderControl
        id="thue-angle"
        label={
          <>
            Lattice angle <MathTex math="\theta" />
          </>
        }
        valueLabel={`${angle}°`}
        min={50}
        max={130}
        value={angle}
        onChange={setAngle}
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setAngle(60)}
          className={`flex-1 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
            isHex ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          Hex (60°)
        </button>
        <button
          type="button"
          onClick={() => setAngle(90)}
          className={`flex-1 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
            isSquare ? 'bg-blue-50 border-blue-300 text-blue-800' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          Square (90°)
        </button>
      </div>
      <SliderControl
        id="thue-radius"
        label={
          <>
            Disk scale <MathTex math="r / r_{\max}" />
          </>
        }
        valueLabel={`${Math.round(radiusRatio * 100)}%`}
        min={0.5}
        max={1.0}
        step={0.01}
        value={radiusRatio}
        onChange={setRadiusRatio}
      />
    </>
  );

  return (
    <VisualizerFrame
      stage={stage}
      controls={controls}
      onReset={() => {
        setAngle(60);
        setRadiusRatio(1.0);
      }}
      legend={
        <>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-100 border border-emerald-700 inline-block" /> Kissing neighbors
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 border-b-2 border-dashed border-amber-700 inline-block" /> Fundamental cell
          </span>
        </>
      }
      caption="Proof covers lattice packings; general disk packings cite Thue / Fejes Tóth"
      readouts={[
        {
          label: 'Packing density δ',
          math: overlapping ? '\\text{overlap!}' : `\\delta = ${(currentDensity * 100).toFixed(2)}\\%`,
          tone: overlapping ? 'bad' : isHex && radiusRatio > 0.98 ? 'good' : 'default',
        },
        {label: 'Hex lattice opt. (60°)', math: `\\frac{\\pi}{2\\sqrt{3}} \\approx ${(maxHexDensity * 100).toFixed(2)}\\%`},
        {label: 'Square grid (90°)', math: `\\frac{\\pi}{4} \\approx ${(squareDensity * 100).toFixed(2)}\\%`},
        {label: 'Kissing number', math: overlapping ? '-' : `${kissing}`},
      ]}
    />
  );
}
