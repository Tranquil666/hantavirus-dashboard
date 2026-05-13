'use client';

import { transmissionChains } from '@/lib/data/seed-data';

export function TransmissionChainsView() {
  const G0 = transmissionChains.filter((c) => c.generation === 0);
  const G1 = transmissionChains.filter((c) => c.generation === 1);
  const G2 = transmissionChains.filter((c) => c.generation === 2);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed': return 'badge-orange';
      case 'monitoring': return 'badge-cyan';
      case 'exposure': return 'badge-blue';
      case 'deceased': return 'badge-red';
      default: return 'badge-gray';
    }
  };

  const getDot = (status: string) => {
    switch (status) {
      case 'confirmed': return 'dot-orange';
      case 'monitoring': return 'dot-blue';
      case 'exposure': return 'dot-blue';
      case 'deceased': return 'dot-red';
      default: return 'dot-gray';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Overview card */}
      <div className="card">
        <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Transmission Chain Analysis
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
          <InfoRow label="Source" value="MV Hondius — Ushuaia, Argentina (Apr 1)" />
          <InfoRow label="Virus" value="Andes orthohantavirus (ANDV)" />
          <InfoRow label="Cases" value="8 total (5 confirmed + 3 suspected) — 3 deaths" />
          <InfoRow label="Fatalities" value="Dutch male 70, Dutch female 69, German female" />
          <InfoRow label="Transmission" value="Close contact, respiratory droplets, bodily fluids" />
          <InfoRow label="Voyage" value="40 days — Ushuaia → St Helena → Cape Verde → Tenerife" />
        </div>
      </div>

      {/* Generation chains */}
      {[
        { cases: G0, label: 'G0 — Source Cluster', color: 'var(--accent-blue)' },
        { cases: G1, label: 'G1 — Primary Contacts', color: 'var(--accent-orange)' },
        { cases: G2, label: 'G2 — Secondary Contacts', color: 'var(--accent-purple)' },
      ].map(({ cases, label, color }) => (
        <div key={label} className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <div style={{ width: '3px', height: '16px', borderRadius: '2px', background: color }} />
            <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>{label}</span>
            <span className="badge badge-gray">{cases.length}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {cases.map((c) => (
              <div key={c.id} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '10px', padding: '10px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span className={`dot ${getDot(c.status)}`} />
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{c.name}</span>
                  <span className={`badge ${getStatusBadge(c.status)}`}>{c.status}</span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {c.details}
                </div>
                <div style={{ display: 'flex', gap: '16px', marginTop: '6px', fontSize: '11px', color: 'var(--text-muted)' }}>
                  <span>📍 {c.country}</span>
                  <span>📅 {c.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Key Insights */}
      <div className="card" style={{ borderColor: 'rgba(239, 68, 68, 0.3)' }}>
        <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--accent-red)', marginBottom: '10px' }}>
          ⚠ Key Insights
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          <p>• <span style={{ color: 'var(--accent-red)' }}>3 deaths</span>: Dutch couple (70M, 69F) and German woman</p>
          <p>• First death April 11 — body removed at Saint Helena April 24</p>
          <p>• Wife died in Johannesburg after removal from KLM flight KL592</p>
          <p>• Third death May 2 — postmortem confirmed Andes virus</p>
          <p>• French passenger symptomatic during repatriation flight</p>
          <p>• 17 Americans disembarked in Tenerife — none positive per CDC</p>
          <p>• WHO assessment: low risk to general public</p>
        </div>
      </div>

      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
        Sources: WHO DON599, CDC, ECDC Surveillance Data
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600 }}>{label}</span>
      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '1px' }}>{value}</div>
    </div>
  );
}
