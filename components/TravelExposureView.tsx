'use client';

import { travelExposure } from '@/lib/data/seed-data';

export function TravelExposureView() {
  const getTypeIcon = (type: string) => type === 'cruise' ? '⛴️' : '✈️';
  const getTypeBadge = (type: string) => type === 'cruise' ? 'badge-blue' : 'badge-purple';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card">
        <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
          Travel Exposure Routes
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          Ship routes, repatriation flights, and exposure connections
        </div>
      </div>

      {travelExposure.map((route) => (
        <div key={route.id} className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <span style={{ fontSize: '18px' }}>{getTypeIcon(route.type)}</span>
            <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>{route.name}</span>
            <span className={`badge ${getTypeBadge(route.type)}`}>{route.type}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '12px', alignItems: 'center', marginBottom: '14px' }}>
            <div style={{ background: 'var(--bg-secondary)', borderRadius: '8px', padding: '10px 12px' }}>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '4px' }}>Departure</div>
              <div style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 600 }}>{route.start.location}</div>
              <div style={{ fontSize: '11px', color: 'var(--accent-cyan)', marginTop: '2px' }}>{route.start.date}</div>
            </div>

            <div style={{ color: 'var(--text-muted)', fontSize: '16px' }}>→</div>

            <div style={{ background: 'var(--bg-secondary)', borderRadius: '8px', padding: '10px 12px' }}>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '4px' }}>Arrival</div>
              <div style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 600 }}>{route.end.location}</div>
              <div style={{ fontSize: '11px', color: 'var(--accent-cyan)', marginTop: '2px' }}>{route.end.date}</div>
            </div>
          </div>

          {route.stops.length > 0 && (
            <div style={{ marginBottom: '14px', paddingLeft: '12px', borderLeft: '2px solid var(--accent-cyan)' }}>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '6px' }}>Stops</div>
              {route.stops.map((stop, idx) => (
                <div key={idx} style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '3px' }}>
                  • {stop.location} <span style={{ color: 'var(--text-muted)' }}>({stop.date})</span>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '12px' }}>
            <div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Passengers</div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--accent-orange)', fontFamily: 'JetBrains Mono, monospace' }}>{route.passengers}</div>
            </div>
            <div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Exposure Risk</div>
              <div style={{ fontSize: '12px', color: 'var(--accent-red)', marginTop: '2px', lineHeight: 1.4 }}>{route.exposure}</div>
            </div>
          </div>
        </div>
      ))}

      {/* Analysis */}
      <div className="card">
        <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
          Exposure Analysis
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
          <InfoItem label="Primary Exposure" value="MV Hondius — 40-day Atlantic voyage" />
          <InfoItem label="Exposure Period" value="April 1 — May 10, 2026" />
          <InfoItem label="Secondary Routes" value="Repatriation flights + Saint Helena contacts" />
          <InfoItem label="Contact Tracing" value="147 passengers + 80 crew across 23 nationalities" />
          <InfoItem label="Hotspots" value="Argentina → St Helena → Cape Verde → Tenerife" />
          <InfoItem label="CDC Action" value="Team deployed to Canary Islands, 42-day monitoring" />
        </div>
      </div>

      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
        Sources: WHO DON599, CDC Travel Data, ECDC
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600 }}>{label}</div>
      <div style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>{value}</div>
    </div>
  );
}
