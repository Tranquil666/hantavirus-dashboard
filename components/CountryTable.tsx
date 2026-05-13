'use client';

import { useState, useMemo } from 'react';
import { CountryData } from '@/types/hantavirus';
import { caseDetails } from '@/lib/data/seed-data';

interface CountryTableProps {
  countries: CountryData[];
}

type SortKey = 'name' | 'cases' | 'deaths';
type SortOrder = 'asc' | 'desc';

export function CountryTable({ countries }: CountryTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('cases');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCase, setExpandedCase] = useState<string | null>(null);

  const sortedAndFiltered = useMemo(() => {
    let sorted = [...countries];
    if (searchTerm) {
      sorted = sorted.filter((c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    sorted.sort((a, b) => {
      const aVal = a[sortKey]; const bVal = b[sortKey];
      if (typeof aVal === 'string' && typeof bVal === 'string') return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      const diff = (bVal as number) - (aVal as number);
      return sortOrder === 'asc' ? -diff : diff;
    });
    return sorted;
  }, [countries, sortKey, sortOrder, searchTerm]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortOrder('desc'); }
  };

  const deceased = caseDetails.filter(c => c.status === 'deceased');
  const confirmed = caseDetails.filter(c => c.status === 'confirmed');
  const monitoring = caseDetails.filter(c => c.status === 'monitoring');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'deceased': return 'badge-red';
      case 'confirmed': return 'badge-orange';
      case 'monitoring': return 'badge-cyan';
      default: return 'badge-gray';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Fatality Registry */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>Fatality Registry</span>
          <span className="badge badge-red">{deceased.length} deaths</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {deceased.map((c) => (
            <div
              key={c.id}
              onClick={() => setExpandedCase(expandedCase === c.id ? null : c.id)}
              style={{
                background: expandedCase === c.id ? 'rgba(239, 68, 68, 0.08)' : 'var(--bg-secondary)',
                border: '1px solid',
                borderColor: expandedCase === c.id ? 'rgba(239, 68, 68, 0.3)' : 'var(--border)',
                borderRadius: '10px',
                padding: '10px 14px',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--accent-red)' }}>{c.label}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {c.nationality}{c.age ? `, ${c.age}` : ''}{c.sex !== 'Unknown' ? `, ${c.sex}` : ''}
                  </span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{expandedCase === c.id ? '▲' : '▼'}</span>
              </div>

              {expandedCase === c.id && (
                <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid rgba(239,68,68,0.15)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '12px' }}>
                  <Detail label="Onset" value={c.onset} />
                  <Detail label="Death" value={c.death || 'N/A'} color="var(--accent-red)" />
                  <Detail label="Location" value={c.country} />
                  <Detail label="Source" value={c.source} />
                  <div style={{ gridColumn: '1 / -1' }}>
                    <Detail label="Exposure" value={c.exposure} />
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <Detail label="Symptoms" value={c.symptoms.join(', ')} />
                  </div>
                  <div style={{ gridColumn: '1 / -1', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.5 }}>
                    {c.details}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* All Cases */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>Case Registry</span>
          <span className="badge badge-blue">{caseDetails.length} total</span>
          <span className="badge badge-orange">{confirmed.length} confirmed</span>
          <span className="badge badge-cyan">{monitoring.length} monitoring</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {caseDetails.filter(c => c.status !== 'deceased').map((c) => (
            <div
              key={c.id}
              onClick={() => setExpandedCase(expandedCase === c.id ? null : c.id)}
              style={{
                background: expandedCase === c.id ? 'var(--bg-hover)' : 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                padding: '10px 14px',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className={`badge ${getStatusBadge(c.status)}`}>{c.status}</span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>{c.label}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                    {c.nationality !== 'Unknown' ? c.nationality : ''} {c.country}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="badge badge-purple">G{c.generation}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{expandedCase === c.id ? '▲' : '▼'}</span>
                </div>
              </div>

              {expandedCase === c.id && (
                <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '12px' }}>
                  <Detail label="Onset" value={c.onset} />
                  <Detail label="Source" value={c.source} />
                  <div style={{ gridColumn: '1 / -1' }}><Detail label="Exposure" value={c.exposure} /></div>
                  {c.symptoms.length > 0 && <div style={{ gridColumn: '1 / -1' }}><Detail label="Symptoms" value={c.symptoms.join(', ')} /></div>}
                  <div style={{ gridColumn: '1 / -1', color: 'var(--text-secondary)', marginTop: '4px' }}>{c.details}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Country Table */}
      <div className="card">
        <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>Cases by Country</div>

        <input
          type="text"
          placeholder="Search countries..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '8px 12px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            color: 'var(--text-primary)',
            fontSize: '13px',
            outline: 'none',
            marginBottom: '12px',
            fontFamily: 'Inter, sans-serif',
          }}
        />

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {(['name', 'cases', 'deaths'] as SortKey[]).map((key) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key)}
                    style={{
                      padding: '8px 12px',
                      textAlign: key === 'name' ? 'left' : 'right',
                      cursor: 'pointer',
                      fontSize: '11px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      color: 'var(--text-muted)',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    {key} {sortKey === key ? (sortOrder === 'desc' ? '▼' : '▲') : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedAndFiltered.map((country) => (
                <tr key={country.code} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '8px 12px', fontSize: '13px', color: 'var(--text-primary)' }}>{country.name}</td>
                  <td style={{ padding: '8px 12px', textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', fontWeight: 600, color: 'var(--accent-red)' }}>{country.cases.toLocaleString()}</td>
                  <td style={{ padding: '8px 12px', textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', fontWeight: 600, color: country.deaths > 0 ? 'var(--accent-orange)' : 'var(--text-muted)' }}>{country.deaths.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
          {sortedAndFiltered.length} of {countries.length} countries
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div>
      <span style={{ color: 'var(--text-muted)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600 }}>{label}</span>
      <div style={{ color: color || 'var(--text-secondary)', marginTop: '1px' }}>{value}</div>
    </div>
  );
}
