'use client';

import { travelExposure } from '@/lib/data/seed-data';

export function TravelExposureView() {
  return (
    <div className="p-4">
      <h2 className="text-[var(--accent-cyan)] text-sm font-bold mb-6 uppercase">
        ◆ TRAVEL EXPOSURE ROUTES & CONNECTIONS
      </h2>

      <div className="space-y-6">
        {travelExposure.map((route) => (
          <div key={route.id} className="terminal-border p-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[var(--accent-orange)] text-sm font-bold">
                {route.type === 'cruise' ? '⛴️' : '✈️'}
              </span>
              <span className="text-[var(--text-primary)] text-sm font-bold uppercase">{route.name}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-[var(--text-secondary)] text-xs uppercase font-bold mb-1">📍 DEPARTURE</div>
                <div className="text-[var(--text-primary)] text-xs">{route.start.location}</div>
                <div className="text-[var(--accent-cyan)] text-xs">📅 {route.start.date}</div>
              </div>
              <div>
                <div className="text-[var(--text-secondary)] text-xs uppercase font-bold mb-1">📍 ARRIVAL</div>
                <div className="text-[var(--text-primary)] text-xs">{route.end.location}</div>
                <div className="text-[var(--accent-cyan)] text-xs">📅 {route.end.date}</div>
              </div>
            </div>

            {route.stops.length > 0 && (
              <div className="mb-4 pl-4 border-l border-[var(--text-primary)]">
                <div className="text-[var(--accent-cyan)] text-xs font-bold mb-2">PORTS OF CALL:</div>
                {route.stops.map((stop, idx) => (
                  <div key={idx} className="text-[var(--text-secondary)] text-xs mb-1">
                    • {stop.location} ({stop.date})
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[var(--text-secondary)]">PASSENGERS:</span>
                <div className="text-[var(--accent-orange)] font-bold">{route.passengers}</div>
              </div>
              <div>
                <span className="text-[var(--text-secondary)]">EXPOSURE RISK:</span>
                <div className="text-[var(--status-confirmed)]">{route.exposure}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="terminal-border p-4 mt-6">
        <div className="text-[var(--accent-cyan)] text-xs font-bold mb-3">📊 EXPOSURE ANALYSIS</div>
        <div className="text-[var(--text-secondary)] text-xs space-y-2">
          <p>
            <span className="text-[var(--text-primary)]">PRIMARY EXPOSURE:</span> MV Hondius cruise ship traveling
            Atlantic
          </p>
          <p>
            <span className="text-[var(--text-primary)]">EXPOSURE PERIOD:</span> May 1-10, 2026 (10 days aboard)
          </p>
          <p>
            <span className="text-[var(--text-primary)]">SECONDARY ROUTES:</span> Tenerife port calls and repatriation
            flights
          </p>
          <p>
            <span className="text-[var(--text-primary)]">CONTACT TRACING:</span> 500+ passengers, 200+ crew members
          </p>
          <p>
            <span className="text-[var(--text-primary)]">HOTSPOTS:</span> Argentina (origin), Atlantic (cruise), Tenerife
            (port), UK (repatriation)
          </p>
        </div>
      </div>

      <div className="terminal-border p-4 mt-6 bg-[var(--bg-secondary)]">
        <div className="text-[var(--accent-orange)] text-xs font-bold mb-2">✈️ REPATRIATION FLIGHT - May 11</div>
        <div className="text-[var(--text-secondary)] text-xs space-y-1">
          <p>Route: Tenerife, Spain → London, UK</p>
          <p>Passengers: 3 confirmed cases</p>
          <p>Status: Active contact tracing by UK Health Security Agency</p>
          <p>Quarantine: Implemented for all contacts</p>
        </div>
      </div>

      <div className="mt-4 text-xs text-[var(--text-secondary)]">
        <span className="text-[var(--accent-cyan)]">📊 SOURCE:</span> WHO DON599, CDC Travel Data, ECDC Surveillance
      </div>
    </div>
  );
}
