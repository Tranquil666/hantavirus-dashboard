'use client';

import { CountryData } from '@/types/hantavirus';
import { caseDetails } from '@/lib/data/seed-data';

interface LeftSidebarProps {
  countries: CountryData[];
  selectedStatus: string[];
  onStatusChange: (status: string) => void;
  selectedGeneration: string[];
  onGenerationChange: (gen: string) => void;
}

export function LeftSidebar({
  countries,
  selectedStatus,
  onStatusChange,
  selectedGeneration,
  onGenerationChange,
}: LeftSidebarProps) {
  const statuses = [
    { key: 'CONFIRMED', dot: 'dot-red', count: caseDetails.filter(c => c.status === 'confirmed').length },
    { key: 'MONITORING', dot: 'dot-orange', count: caseDetails.filter(c => c.status === 'monitoring').length },
    { key: 'DECEASED', dot: 'dot-gray', count: caseDetails.filter(c => c.status === 'deceased').length },
  ];

  const generations = [
    { key: 'G0', count: caseDetails.filter(c => c.generation === 0).length },
    { key: 'G1', count: caseDetails.filter(c => c.generation === 1).length },
    { key: 'G2', count: caseDetails.filter(c => c.generation === 2).length },
  ];

  const getCaseColor = (status: string) => {
    switch (status) {
      case 'deceased': return 'var(--accent-red)';
      case 'confirmed': return 'var(--accent-orange)';
      case 'monitoring': return 'var(--accent-cyan)';
      default: return 'var(--text-muted)';
    }
  };

  return (
    <div style={{ padding: '16px', background: 'var(--bg-secondary)' }}>
      {/* Status filters */}
      <div className="sidebar-section">
        <div className="sidebar-title">Status Filter</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {statuses.map(({ key, dot, count }) => (
            <button
              key={key}
              className={`filter-btn ${selectedStatus.includes(key) ? 'active' : ''}`}
              onClick={() => onStatusChange(key)}
            >
              <span className={`dot ${dot}`} />
              <span style={{ flex: 1 }}>{key}</span>
              <span style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px' }}>{count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Generation filters */}
      <div className="sidebar-section">
        <div className="sidebar-title">Generation</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px' }}>
          {generations.map(({ key, count }) => (
            <button
              key={key}
              className={`filter-btn ${selectedGeneration.includes(key) ? 'active' : ''}`}
              onClick={() => onGenerationChange(key)}
              style={{ justifyContent: 'center', flexDirection: 'column', padding: '8px 6px', gap: '2px' }}
            >
              <span style={{ fontSize: '12px', fontWeight: 700 }}>{key}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '10px' }}>{count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Case registry */}
      <div className="sidebar-section">
        <div className="sidebar-title">Case Registry ({caseDetails.length})</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '320px', overflowY: 'auto' }}>
          {caseDetails.map((c) => (
            <div
              key={c.id}
              className="card"
              style={{ padding: '8px 10px', borderRadius: '8px', borderLeftWidth: '3px', borderLeftColor: getCaseColor(c.status) }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'JetBrains Mono, monospace' }}>{c.id}</span>
                <span className={`badge ${c.status === 'deceased' ? 'badge-red' : c.status === 'confirmed' ? 'badge-orange' : 'badge-cyan'}`}>
                  {c.status}
                </span>
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '3px' }}>
                {c.nationality}{c.age ? `, ${c.age}` : ''}{c.sex !== 'Unknown' ? ` ${c.sex}` : ''}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '10px', color: 'var(--text-muted)' }}>
                <span>G{c.generation} • {c.onset}</span>
                {c.death && <span style={{ color: 'var(--accent-red)' }}>† {c.death}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Countries */}
      <div className="sidebar-section">
        <div className="sidebar-title">Affected Countries ({countries.length})</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', maxHeight: '200px', overflowY: 'auto' }}>
          {countries
            .filter(c => c.cases > 0)
            .sort((a, b) => b.cases - a.cases)
            .map((c) => (
              <div key={c.code} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 8px', fontSize: '12px', borderRadius: '6px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>{c.name}</span>
                <div style={{ display: 'flex', gap: '12px', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px' }}>
                  <span style={{ color: 'var(--accent-orange)' }}>{c.cases}c</span>
                  {c.deaths > 0 && <span style={{ color: 'var(--accent-red)' }}>{c.deaths}d</span>}
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Source */}
      <div style={{ textAlign: 'center', padding: '12px 0', borderTop: '1px solid var(--border)', marginTop: '8px' }}>
        <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
          Data: HantaCount API • Source: WHO DON599
        </div>
      </div>
    </div>
  );
}
