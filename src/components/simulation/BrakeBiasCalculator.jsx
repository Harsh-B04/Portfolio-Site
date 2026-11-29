import React, { useState } from 'react';
import { Wrench } from 'lucide-react';

export default function BrakeBiasCalculator() {
  const [frontWeight, setFrontWeight] = useState(42);   // % of total weight on front
  const [muFront, setMuFront]         = useState(0.38); // front friction coeff
  const [muRear, setMuRear]           = useState(0.35); // rear friction coeff
  const [decel, setDecel]             = useState(0.8);  // target deceleration in g

  // Dynamic Weight transfer calculation during braking
  const totalWeight = 280; // kg — kart + driver
  const wheelbase   = 1.05; // m
  const cg          = 0.30; // m — CoG height
  const weightTransfer = (decel * totalWeight * cg) / wheelbase; // kg transferred forward

  const frontAxleLoad = (frontWeight / 100) * totalWeight + weightTransfer;
  const rearAxleLoad  = (1 - frontWeight / 100) * totalWeight - weightTransfer;

  const frontBrakeForce = frontAxleLoad * muFront * decel * 9.81;
  const rearBrakeForce  = rearAxleLoad  * muRear  * decel * 9.81;
  const totalBrakeForce = frontBrakeForce + rearBrakeForce;

  const frontBias = totalBrakeForce > 0
    ? ((frontBrakeForce / totalBrakeForce) * 100).toFixed(1)
    : 0;
  const rearBias  = (100 - frontBias).toFixed(1);

  // Mechanical Pedal Ratio
  const pedalRatio = "4.0";
  const idealFrontBias = 65; // typical target
  const biasOk = Math.abs(frontBias - idealFrontBias) <= 5;

  return (
    <div className="flex flex-col gap-4">
      {/* Equal-Height Two-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Inputs (7 cols) */}
        <div className="md:col-span-7 bg-[#121212] p-5 sm:p-6 rounded-lg flex flex-col justify-between space-y-4">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gray-300 font-bold flex items-center gap-2 mb-4">
              <Wrench size={14} className="text-kh-accent" />
              Dynamic Kart Inputs
            </h4>

            <div className="space-y-4">
              {[
                { label: 'Static Front Weight Distribution', value: frontWeight, set: setFrontWeight, min: 30, max: 60, step: 1, unit: '%' },
                { label: 'Target Deceleration', value: decel, set: setDecel, min: 0.3, max: 1.2, step: 0.05, unit: 'g' },
                { label: 'Front Tyre Friction (μ)', value: muFront, set: setMuFront, min: 0.2, max: 0.6, step: 0.01, unit: '' },
                { label: 'Rear Tyre Friction (μ)', value: muRear, set: setMuRear, min: 0.2, max: 0.6, step: 0.01, unit: '' },
              ].map(s => (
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
                    className="w-full accent-[#F59E0B]"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 text-[11px] text-gray-400 border-t border-white/[0.06]">
            Calculates dynamic longitudinal load transfer and required hydraulic split for optimal stopping distance.
          </div>
        </div>

        {/* Right: Results (5 cols) - Equal Height */}
        <div className="md:col-span-5 bg-[#121212] p-5 sm:p-6 rounded-lg flex flex-col justify-between space-y-4">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gray-300 font-bold mb-4">
              Calculated Brake Outputs
            </h4>

            {/* Brake bias split bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs font-semibold text-gray-300 mb-1.5">
                <span className="text-[#F59E0B]">Front Bias: {frontBias}%</span>
                <span className="text-[#22c55e]">Rear Bias: {rearBias}%</span>
              </div>
              <div className="h-3 flex rounded-full overflow-hidden bg-[#0a0a0a]">
                <div
                  className="h-full transition-all duration-500 bg-[#F59E0B]"
                  style={{ width: `${frontBias}%` }}
                />
                <div
                  className="h-full transition-all duration-500 bg-[#22c55e]"
                  style={{ width: `${rearBias}%` }}
                />
              </div>
            </div>

            {/* Force metrics table */}
            <div className="space-y-2 pt-2 border-t border-white/[0.06]">
              {[
                { label: 'Front Brake Force', value: `${frontBrakeForce.toFixed(0)} N`, color: '#F59E0B' },
                { label: 'Rear Brake Force',  value: `${rearBrakeForce.toFixed(0)} N`,  color: '#22c55e' },
                { label: 'Total Retarding Force', value: `${totalBrakeForce.toFixed(0)} N`, color: '#ffffff' },
                { label: 'Dynamic Load Transfer', value: `+${weightTransfer.toFixed(1)} kg Fwd`, color: '#a78bfa' },
              ].map(r => (
                <div key={r.label} className="flex justify-between items-center text-xs py-1 border-b border-white/[0.03]">
                  <span className="text-gray-300">{r.label}</span>
                  <span className="font-mono font-semibold" style={{ color: r.color }}>{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pedal Ratio & Balance Status */}
          <div className="pt-3 border-t border-white/[0.06] space-y-2">
            <div className="flex justify-between items-center text-xs font-medium">
              <span className="text-gray-400 uppercase tracking-wider text-[10px]">Pedal Ratio:</span>
              <span className="text-white font-mono font-bold text-sm">{pedalRatio} : 1</span>
            </div>

            <div
              className="text-xs font-semibold py-2 px-3 rounded text-center"
              style={{
                color: biasOk ? '#22c55e' : '#F59E0B',
                backgroundColor: biasOk ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)',
              }}
            >
              {biasOk
                ? `✓ Front split (${frontBias}%) in optimum window (60–70%)`
                : `⚠ Front split (${frontBias}%) outside optimum range`}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
