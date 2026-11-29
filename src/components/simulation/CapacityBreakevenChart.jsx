import React, { useState } from 'react';
import { TrendingDown } from 'lucide-react';

const DISCLAIMER = "Illustrative demo — generic methodology, example data only, not Hero MotoCorp figures";

export default function CapacityBreakevenChart() {
  const [fixedCost, setFixedCost] = useState(500000);     // ₹ in-house fixed tooling
  const [perUnitOutsource, setPerUnitOutsource] = useState(450); // ₹ per-unit outsource cost
  const [perUnitInhouse, setPerUnitInhouse] = useState(200);     // ₹ per-unit in-house variable
  const [volumeMarker, setVolumeMarker] = useState(1800);  // draggable unit volume

  const maxVolume = 5000;
  const breakeven = fixedCost / Math.max(1, perUnitOutsource - perUnitInhouse);

  const chartWidth = 560;
  const chartHeight = 330;
  const paddingLeft = 85;
  const paddingBottom = 54;
  const paddingTop = 42;
  const paddingRight = 25;

  const plotWidth = chartWidth - paddingLeft - paddingRight;
  const plotHeight = chartHeight - paddingTop - paddingBottom;

  const volumes = Array.from({ length: 26 }, (_, i) => Math.round((i / 25) * maxVolume));

  const toX = (v) => paddingLeft + (v / maxVolume) * plotWidth;
  const maxCostValue = Math.max(
    fixedCost + perUnitInhouse * maxVolume,
    perUnitOutsource * maxVolume
  );
  const toY = (cost) => chartHeight - paddingBottom - (cost / maxCostValue) * plotHeight;

  // SVG paths
  const inhousePath = volumes
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(v)} ${toY(fixedCost + perUnitInhouse * v)}`)
    .join(' ');

  const outsourcePath = volumes
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(v)} ${toY(perUnitOutsource * v)}`)
    .join(' ');

  // Calculations at marker volume
  const markerInhouseCost = fixedCost + perUnitInhouse * volumeMarker;
  const markerOutsourceCost = perUnitOutsource * volumeMarker;
  const markerWinner = markerInhouseCost <= markerOutsourceCost ? 'In-House' : 'Outsource';
  const markerColor = markerWinner === 'In-House' ? '#F59E0B' : '#22c55e';

  const beX = toX(Math.min(breakeven, maxVolume));
  const beY = toY(breakeven * perUnitOutsource);
  const markerX = toX(volumeMarker);

  const fmt = (n) =>
    n >= 1000000 ? `₹${(n / 1000000).toFixed(2)}M`
    : n >= 1000 ? `₹${(n / 1000).toFixed(0)}K`
    : `₹${n}`;

  // Calculate non-overlapping badge position for Breakeven marker
  const badgeWidth = 145;
  const badgeHeight = 26;
  const badgeX = Math.max(paddingLeft + 5, Math.min(chartWidth - paddingRight - badgeWidth, beX - badgeWidth / 2));
  const badgeY = beY > paddingTop + 40 ? beY - 34 : beY + 12;

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Disclaimer */}
      <p className="text-[11px] italic text-gray-400 border-l-2 border-kh-accent pl-2.5 leading-relaxed">
        {DISCLAIMER}
      </p>

      {/* Equal-Height Two-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch w-full">
        
        {/* Left: Cost Inputs (5 cols ≈ 42-45%) */}
        <div className="md:col-span-5 bg-[#121212] p-5 sm:p-6 rounded-lg flex flex-col justify-between space-y-5">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gray-300 font-bold flex items-center gap-2 mb-4">
              <TrendingDown size={14} className="text-kh-accent" />
              Cost & Volume Model
            </h4>

            <div className="space-y-4">
              {[
                { label: 'In-House Fixed Tooling Cost', value: fixedCost, set: setFixedCost, min: 100000, max: 2000000, step: 50000 },
                { label: 'In-House Variable Cost / Unit', value: perUnitInhouse, set: setPerUnitInhouse, min: 50, max: 800, step: 10 },
                { label: 'Outsource Cost / Unit', value: perUnitOutsource, set: setPerUnitOutsource, min: 100, max: 1200, step: 10 },
              ].map(s => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs font-semibold text-gray-300 mb-1.5">
                    <span>{s.label}</span>
                    <span className="text-kh-accent font-mono font-bold">{fmt(s.value)}</span>
                  </div>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={s.value}
                    onChange={(e) => s.set(parseInt(e.target.value))}
                    className="w-full accent-[#F59E0B]"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.06] space-y-1.5">
            <div className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
              Crossover Breakeven Point
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white font-mono">
              {breakeven > 0 && breakeven < Infinity ? `${Math.round(breakeven).toLocaleString()} units` : 'N/A'}
            </div>
            <div className="text-xs text-gray-300 leading-relaxed">
              {markerWinner === 'In-House'
                ? `At ${volumeMarker.toLocaleString()} units, In-House saves ${fmt(markerOutsourceCost - markerInhouseCost)}.`
                : `At ${volumeMarker.toLocaleString()} units, Outsourcing saves ${fmt(markerInhouseCost - markerOutsourceCost)}.`}
            </div>
          </div>
        </div>

        {/* Right: Enlarged Chart (7 cols ≈ 55-58%) - Equal Height */}
        <div className="md:col-span-7 bg-[#121212] p-5 sm:p-6 rounded-lg flex flex-col justify-between space-y-4">
          
          <div>
            {/* Header & Clearly Spaced Legend */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-2 border-b border-white/[0.04]">
              <h4 className="text-xs uppercase tracking-widest text-gray-300 font-bold">
                Capacity Cost vs. Volume Curve
              </h4>
              
              {/* Spaced Legend with visual pills */}
              <div className="flex items-center gap-5 text-xs font-semibold">
                <span className="flex items-center gap-2 text-[#F59E0B]">
                  <span className="w-3.5 h-1 rounded-full bg-[#F59E0B]" /> In-House
                </span>
                <span className="flex items-center gap-2 text-[#22c55e]">
                  <span className="w-3.5 h-1 rounded-full bg-[#22c55e]" /> Outsource
                </span>
              </div>
            </div>

            {/* High-Readability SVG Chart */}
            <div className="w-full overflow-hidden">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto">
                {/* Horizontal Reference Grid lines & Y-axis labels (12px minimum) */}
                {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                  const val = maxCostValue * f;
                  const y = toY(val);
                  return (
                    <g key={f}>
                      <line
                        x1={paddingLeft}
                        y1={y}
                        x2={chartWidth - paddingRight}
                        y2={y}
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1"
                        strokeDasharray="4,4"
                      />
                      <text
                        x={paddingLeft - 10}
                        y={y + 4}
                        fill="rgba(255,255,255,0.7)"
                        fontSize="12"
                        fontWeight="500"
                        textAnchor="end"
                        fontFamily="monospace"
                      >
                        {fmt(val)}
                      </text>
                    </g>
                  );
                })}

                {/* Vertical Grid lines */}
                {[1000, 2000, 3000, 4000, 5000].map((v) => {
                  const x = toX(v);
                  return (
                    <line
                      key={`vgrid-${v}`}
                      x1={x}
                      y1={paddingTop}
                      x2={x}
                      y2={chartHeight - paddingBottom}
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                      strokeDasharray="4,4"
                    />
                  );
                })}

                {/* Y-axis Title */}
                <text
                  x={paddingLeft}
                  y={paddingTop - 16}
                  fill="rgba(255,255,255,0.85)"
                  fontSize="13"
                  fontWeight="bold"
                  textAnchor="start"
                  fontFamily="sans-serif"
                >
                  Cost (₹)
                </text>

                {/* Outsource Line (Green) */}
                <path d={outsourcePath} fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />

                {/* In-House Line (Amber) */}
                <path d={inhousePath} fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />

                {/* Breakeven Crossover Marker & Non-overlapping Callout */}
                {breakeven > 0 && breakeven <= maxVolume && (
                  <g>
                    {/* Vertical line down to X axis */}
                    <line
                      x1={beX}
                      y1={paddingTop}
                      x2={beX}
                      y2={chartHeight - paddingBottom}
                      stroke="rgba(255,255,255,0.4)"
                      strokeWidth="1.5"
                      strokeDasharray="4,3"
                    />
                    {/* Intersection Circle */}
                    <circle cx={beX} cy={beY} r="6" fill="#fff" stroke="#F59E0B" strokeWidth="2.5" />
                    
                    {/* Enlarged Crossover Badge Label */}
                    <rect
                      x={badgeX}
                      y={badgeY}
                      width={badgeWidth}
                      height={badgeHeight}
                      rx="4"
                      fill="#0a0a0a"
                      stroke="#F59E0B"
                      strokeWidth="1.5"
                    />
                    <text
                      x={badgeX + badgeWidth / 2}
                      y={badgeY + 17}
                      fill="#F59E0B"
                      fontSize="12"
                      fontWeight="bold"
                      textAnchor="middle"
                      fontFamily="monospace"
                    >
                      BE: {Math.round(breakeven).toLocaleString()} units
                    </text>
                  </g>
                )}

                {/* Draggable Active Volume Marker */}
                <line
                  x1={markerX}
                  y1={paddingTop}
                  x2={markerX}
                  y2={chartHeight - paddingBottom}
                  stroke={markerColor}
                  strokeWidth="2.5"
                />
                <circle
                  cx={markerX}
                  cy={toY(markerInhouseCost)}
                  r="5"
                  fill="#F59E0B"
                  stroke="#000"
                  strokeWidth="1.5"
                />
                <circle
                  cx={markerX}
                  cy={toY(markerOutsourceCost)}
                  r="5"
                  fill="#22c55e"
                  stroke="#000"
                  strokeWidth="1.5"
                />

                {/* X and Y Axes */}
                <line
                  x1={paddingLeft}
                  y1={paddingTop}
                  x2={paddingLeft}
                  y2={chartHeight - paddingBottom}
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="1.5"
                />
                <line
                  x1={paddingLeft}
                  y1={chartHeight - paddingBottom}
                  x2={chartWidth - paddingRight}
                  y2={chartHeight - paddingBottom}
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="1.5"
                />

                {/* X-axis Tick Labels (12px) */}
                {[0, 1000, 2000, 3000, 4000, 5000].map((v) => {
                  const x = toX(v);
                  return (
                    <g key={v}>
                      <line
                        x1={x}
                        y1={chartHeight - paddingBottom}
                        x2={x}
                        y2={chartHeight - paddingBottom + 5}
                        stroke="rgba(255,255,255,0.4)"
                        strokeWidth="1.5"
                      />
                      <text
                        x={x}
                        y={chartHeight - paddingBottom + 20}
                        fill="rgba(255,255,255,0.7)"
                        fontSize="12"
                        fontWeight="500"
                        textAnchor="middle"
                        fontFamily="monospace"
                      >
                        {v === 0 ? '0' : `${v / 1000}k`}
                      </text>
                    </g>
                  );
                })}

                {/* X-axis Title */}
                <text
                  x={(paddingLeft + chartWidth - paddingRight) / 2}
                  y={chartHeight - 4}
                  fill="rgba(255,255,255,0.85)"
                  fontSize="13"
                  fontWeight="bold"
                  textAnchor="middle"
                  fontFamily="sans-serif"
                >
                  Production Volume (Units)
                </text>
              </svg>
            </div>
          </div>

          {/* Interactive Volume Slider */}
          <div className="pt-3 border-t border-white/[0.06]">
            <div className="flex justify-between text-xs font-semibold text-gray-300 mb-1.5">
              <span>Draggable Volume Marker</span>
              <span style={{ color: markerColor }} className="font-mono font-bold">
                {volumeMarker.toLocaleString()} units → <strong className="text-white font-bold">{markerWinner}</strong> is cheaper
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={maxVolume}
              step={100}
              value={volumeMarker}
              onChange={(e) => setVolumeMarker(parseInt(e.target.value))}
              className="w-full accent-[#F59E0B]"
            />
          </div>

        </div>

      </div>
    </div>
  );
}
