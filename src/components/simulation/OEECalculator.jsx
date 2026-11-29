import React, { useState } from 'react';
import { Activity } from 'lucide-react';

const DISCLAIMER = "Illustrative demo — generic methodology, example data only, not Hero MotoCorp figures";

export default function OEECalculator() {
  const [downtime, setDowntime] = useState(15);    // % of shift lost to downtime
  const [cycleTimeRatio, setCycleTimeRatio] = useState(90); // actual vs ideal cycle time %
  const [defectRate, setDefectRate] = useState(4);  // % defective parts

  const availability = +(100 - downtime).toFixed(1);
  const performance  = +cycleTimeRatio.toFixed(1);
  const quality      = +(100 - defectRate).toFixed(1);
  const oee          = +((availability / 100) * (performance / 100) * (quality / 100) * 100).toFixed(1);

  const worldClass = 85;
  const gap = +(oee - worldClass).toFixed(1);

  const oeeColor = oee >= worldClass
    ? '#22c55e'
    : oee >= 65
    ? '#F59E0B'
    : '#ef4444';

  const sliders = [
    {
      label: 'Unplanned Downtime',
      value: downtime,
      set: setDowntime,
      min: 0, max: 40, step: 1,
      unit: '%',
      derived: `Availability: ${availability}%`,
      derivedColor: availability >= 90 ? '#22c55e' : '#F59E0B',
    },
    {
      label: 'Actual vs. Ideal Cycle Time',
      value: cycleTimeRatio,
      set: setCycleTimeRatio,
      min: 50, max: 100, step: 1,
      unit: '%',
      derived: `Performance: ${performance}%`,
      derivedColor: performance >= 90 ? '#22c55e' : '#F59E0B',
    },
    {
      label: 'Defect / Scrap Rate',
      value: defectRate,
      set: setDefectRate,
      min: 0, max: 20, step: 0.5,
      unit: '%',
      derived: `Quality: ${quality}%`,
      derivedColor: quality >= 98 ? '#22c55e' : '#F59E0B',
    },
  ];

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Disclaimer */}
      <p className="text-[11px] italic text-gray-400 border-l-2 border-kh-accent pl-2.5 leading-relaxed">
        {DISCLAIMER}
      </p>

      {/* 45% / 55% Side-by-Side Two-Column Grid on Desktop, Stack on Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch w-full">
        
        {/* Left: Input Parameters (5 cols ≈ 42-45%) */}
        <div className="md:col-span-5 bg-[#121212] p-5 sm:p-6 rounded-lg flex flex-col justify-between space-y-4">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gray-300 font-bold flex items-center gap-2 mb-4">
              <Activity size={14} className="text-kh-accent" />
              Input Parameters
            </h4>

            <div className="space-y-4">
              {sliders.map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs font-semibold text-gray-300 mb-1.5">
                    <span>{s.label}</span>
                    <span className="text-kh-accent font-mono">{s.value}{s.unit}</span>
                  </div>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={s.value}
                    onChange={(e) => s.set(parseFloat(e.target.value))}
                    className="w-full accent-[#F59E0B] mb-1"
                  />
                  <div className="text-[11px] font-medium" style={{ color: s.derivedColor }}>
                    → {s.derived}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 text-[11px] text-gray-400 border-t border-white/[0.06]">
            Adjust production downtime, cycle efficiencies, and scrap rates to calculate overall plant performance.
          </div>
        </div>

        {/* Right: OEE Results & Gauge (7 cols ≈ 55-58%) */}
        <div className="md:col-span-7 bg-[#121212] p-5 sm:p-6 rounded-lg flex flex-col justify-between items-center text-center space-y-4">
          <div className="text-xs uppercase tracking-widest text-gray-300 font-bold">
            Overall Equipment Effectiveness (OEE)
          </div>

          {/* Big OEE number */}
          <div className="py-2">
            <span className="text-6xl sm:text-7xl font-black transition-all duration-300" style={{ color: oeeColor }}>
              {oee}
            </span>
            <span className="text-2xl sm:text-3xl font-bold text-gray-400 ml-1">%</span>
          </div>

          {/* Bar vs world-class benchmark */}
          <div className="w-full space-y-2 max-w-[480px]">
            <div className="flex justify-between text-[11px] text-gray-400 font-medium">
              <span>0%</span>
              <span className="text-white/90 font-semibold">World-class benchmark: {worldClass}%</span>
              <span>100%</span>
            </div>
            <div className="relative h-3.5 bg-[#0a0a0a] rounded-full overflow-hidden">
              {/* World-class marker line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white/70 z-10"
                style={{ left: `${worldClass}%` }}
                title="85% World Class Line"
              />
              {/* OEE bar */}
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${oee}%`, backgroundColor: oeeColor }}
              />
            </div>
          </div>

          {/* Formula breakdown */}
          <div className="text-xs text-gray-400 font-mono py-1">
            Availability ({availability}%) × Performance ({performance}%) × Quality ({quality}%)
          </div>

          {/* Gap label */}
          <div
            className="w-full max-w-[480px] text-xs font-bold py-2.5 px-4 rounded text-center transition-colors"
            style={{
              color: gap >= 0 ? '#22c55e' : '#ef4444',
              backgroundColor: gap >= 0 ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
            }}
          >
            {gap >= 0 ? `▲ ${gap}% above world-class manufacturing line` : `▼ ${Math.abs(gap)}% below world-class manufacturing line`}
          </div>
        </div>

      </div>
    </div>
  );
}
