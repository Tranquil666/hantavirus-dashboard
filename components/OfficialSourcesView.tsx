'use client';

import { officialSources, eventTimeline } from '@/lib/data/seed-data';

export function OfficialSourcesView() {
  const getSourceBadge = (type: string) => {
    switch (type) {
      case 'WHO': return 'badge-blue';
      case 'CDC': return 'badge-green';
      case 'ECDC': return 'badge-purple';
      default: return 'badge-gray';
    }
  };

  const getEventBadge = (type: string) => {
    switch (type) {
      case 'exposure': return 'badge-orange';
      case 'confirmation': return 'badge-red';
      case 'recovery': return 'badge-green';
      case 'response': return 'badge-blue';
      default: return 'badge-gray';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Official Sources */}
      <div className="card">
        <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Official Sources
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {officialSources.map((source) => (
            <a
              key={source.name}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                padding: '12px 14px',
                textDecoration: 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span className={`badge ${getSourceBadge(source.type)}`}>{source.type}</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent-blue)' }}>{source.name}</span>
                <span style={{ marginLeft: 'auto', fontSize: '11px', color: 'var(--text-muted)' }}>{source.date} →</span>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {source.summary}
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Event Timeline */}
      <div className="card">
        <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Outbreak Timeline
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {eventTimeline.map((event, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '8px',
                background: event.type === 'confirmation' ? 'rgba(239, 68, 68, 0.05)' : 'transparent',
                borderLeft: '3px solid',
                borderLeftColor: event.type === 'confirmation' ? 'var(--accent-red)' : event.type === 'response' ? 'var(--accent-blue)' : 'var(--accent-orange)',
              }}
            >
              <div style={{ minWidth: '80px', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-muted)', paddingTop: '2px' }}>
                {event.date}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12px', color: 'var(--text-primary)', lineHeight: 1.5 }}>{event.event}</div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                  <span className={`badge ${getEventBadge(event.type)}`}>{event.type}</span>
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>📍 {event.location}</span>
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>via {event.source}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Info */}
      <div className="card">
        <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Key Information
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '12px' }}>
          <InfoItem label="Disease" value="Andes orthohantavirus — only hantavirus with person-to-person transmission" />
          <InfoItem label="Source" value="MV Hondius — 147 passengers + crew, 23 nationalities" />
          <InfoItem label="Transmission" value="Close, prolonged contact or bodily fluids. Rare human-to-human." />
          <InfoItem label="Symptoms" value="Fever, GI symptoms → pneumonia → ARDS → shock" />
          <InfoItem label="Cases" value="8 total (5 confirmed, 3 suspected) — onset Apr 6 to Apr 28" />
          <InfoItem label="Deaths" value="3 — Dutch male (70), Dutch female (69), German female" />
          <InfoItem label="CFR" value="37.5% (3/8)" />
          <InfoItem label="WHO Risk" value="Low risk to general public" />
        </div>
      </div>

      {/* Current Response */}
      <div className="card" style={{ borderColor: 'rgba(59, 130, 246, 0.3)' }}>
        <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--accent-blue)', marginBottom: '10px' }}>
          Current Response
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
          <p>✓ WHO Director-General traveled to Tenerife for disembarkation</p>
          <p>✓ CDC deployed epidemiologists to Canary Islands</p>
          <p>✓ Ship arrived Port of Granadilla, Tenerife May 10</p>
          <p>✓ 17 Americans disembarked — none positive per CDC</p>
          <p>✓ 5 French passengers repatriated — 1 symptomatic, all isolated</p>
          <p>✓ Contact tracing across 23+ nationalities</p>
          <p>✓ 5 US states monitoring former passengers</p>
          <p>✓ Postmortem confirmed Andes virus in Netherlands lab</p>
        </div>
      </div>

      {/* Links */}
      <div className="card">
        <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
          More Information
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
          <p>• WHO: <a href="https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON599" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-blue)' }}>DON599</a></p>
          <p>• CDC: <a href="https://www.cdc.gov/hantavirus" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-blue)' }}>cdc.gov/hantavirus</a></p>
          <p>• ECDC: <a href="https://www.ecdc.europa.eu" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-blue)' }}>ecdc.europa.eu</a></p>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600 }}>{label}</div>
      <div style={{ color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.4 }}>{value}</div>
    </div>
  );
}
