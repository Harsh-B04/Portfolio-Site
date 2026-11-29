import React, { useState } from 'react';
import { MapPin, X } from 'lucide-react';

// Final verified coordinates for the finished assembly photo (/gokart.webp)
const HOTSPOTS = [
  {
    id: 'front-brake',
    label: 'Front Brake Assembly',
    x: 67,   // Right front wheel hub & disc assembly
    y: 64,
    caption: 'Selected vented disc rotors, sized for 0.8g deceleration target. Coordinated with rear caliper to achieve target 65% front bias.',
  },
  {
    id: 'rear-caliper',
    label: 'Rear Brake Caliper',
    x: 66,   // Rear axle disc & caliper area beside seat
    y: 53,
    caption: 'Fixed-mount rear caliper positioned for balanced brake force distribution. Hydraulic line routed to keep pedal ratio effective.',
  },
  {
    id: 'chassis',
    label: 'Main Chassis Frame',
    x: 23,   // Left outer tubular space frame / nerf bar
    y: 58,
    caption: 'Cut, welded, and squared the main frame members. Torsional stiffness optimised by tube selection and joint placement.',
  },
  {
    id: 'steering',
    label: 'Steering Column',
    x: 44,   // Steering wheel & column shaft
    y: 43,
    caption: 'Rack-and-pinion geometry. Ackermann alignment verified for correct inside/outside tyre steer angles through corners.',
  },
];

export default function KartHotspot() {
  const [activePin, setActivePin] = useState(null);
  const active = HOTSPOTS.find(h => h.id === activePin);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="text-xs text-gray-400 font-medium">
        Click any pin or component tag below to inspect physical parts designed and fabricated on the vehicle:
      </div>

      {/* Finished Kart Photo Container with accurate 3:4 aspect ratio */}
      <div className="relative rounded-lg overflow-hidden bg-[#0d0d0d] max-w-[440px] mx-auto w-full aspect-[3/4]">
        {/* Finished Kart Photo */}
        <img
          src="/gokart.webp"
          alt="SAE Go-Kart Finished Assembly"
          className="w-full h-full object-contain select-none pointer-events-none"
        />

        {/* Hotspot Pins */}
        {HOTSPOTS.map(h => {
          const isSelected = activePin === h.id;
          return (
            <button
              key={h.id}
              onClick={() => setActivePin(isSelected ? null : h.id)}
              className="absolute z-20 group -translate-x-1/2 -translate-y-1/2 focus:outline-none p-2"
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              aria-label={h.label}
            >
              {/* Ping Ring */}
              <span
                className={`absolute inline-flex rounded-full h-7 w-7 -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 transition-opacity ${
                  isSelected ? 'opacity-0' : 'animate-ping opacity-60'
                }`}
                style={{ backgroundColor: '#F59E0B' }}
              />

              {/* Pin Center Marker */}
              <span
                className="relative inline-flex items-center justify-center w-6 h-6 rounded-full border-2 transition-all duration-200"
                style={{
                  backgroundColor: isSelected ? '#F59E0B' : 'rgba(10, 10, 10, 0.85)',
                  borderColor: '#F59E0B',
                  boxShadow: isSelected
                    ? '0 0 0 4px rgba(245,158,11,0.35), 0 4px 12px rgba(0,0,0,0.8)'
                    : '0 2px 8px rgba(0,0,0,0.6)',
                }}
              >
                <MapPin size={12} className={isSelected ? 'text-black' : 'text-kh-accent'} />
              </span>

              {/* Hover Tooltip Preview */}
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 whitespace-nowrap bg-[#050505] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 border border-kh-accent/30 shadow-lg z-30">
                {h.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Caption Detail Drawer */}
      {active && (
        <div className="bg-[#121212] rounded-lg p-4 sm:p-5 flex items-start justify-between gap-3 animate-in fade-in duration-200 border-l-2 border-kh-accent">
          <div>
            <div className="font-bold text-kh-accent text-sm mb-1">{active.label}</div>
            <div className="text-gray-300 text-xs sm:text-[13px] leading-relaxed">{active.caption}</div>
          </div>
          <button
            onClick={() => setActivePin(null)}
            className="flex-shrink-0 text-gray-400 hover:text-white p-1 transition-colors"
            aria-label="Close detail"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Clean 4-Button Legend Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        {HOTSPOTS.map(h => {
          const isSelected = activePin === h.id;
          return (
            <button
              key={h.id}
              onClick={() => setActivePin(isSelected ? null : h.id)}
              className={`px-3 py-2.5 text-xs font-semibold text-center rounded transition-all duration-200 truncate ${
                isSelected
                  ? 'bg-kh-accent text-black font-bold shadow-sm'
                  : 'border border-kh-accent/20 text-gray-300 bg-transparent hover:border-kh-accent/60 hover:text-kh-accent'
              }`}
              title={h.label}
            >
              {h.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
