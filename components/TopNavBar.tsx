'use client';

import { HantavirusData } from '@/types/hantavirus';
import { caseDetails } from '@/lib/data/seed-data';

interface TopNavBarProps {
  data: HantavirusData;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function TopNavBar({ data, activeTab, onTabChange }: TopNavBarProps) {
  const tabs = [
    'WORLD MAP',
    'TRANSMISSION CHAINS',
    'TRANSMISSION TIMELINE',
    'TRAVEL EXPOSURE',
    'LIVE TRACKING',
    'INFO',
  ];

  const totalCases = data.global.cases;
  const deaths = data.global.deaths;
  const confirmed = caseDetails.filter(c => c.status === 'confirmed').length;
  const deceased = caseDetails.filter(c => c.status === 'deceased').length;
  const monitoring = caseDetails.filter(c => c.status === 'monitoring').length;
  const countries = data.global.affectedCountries;
  const cfr = totalCases > 0 ? ((deaths / totalCases) * 100).toFixed(1) : '0';

  return (
    <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
      {/* Header row */}
      <div style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ fontSize: '18px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>
            🦠 Hantavirus Tracker
          </div>
          <span className="badge badge-purple" style={{ fontSize: '9px' }}>ANDES VIRUS</span>
          <span className="badge badge-cyan" style={{ fontSize: '9px' }}>MV HONDIUS</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="pulse-live" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-green)', boxShadow: '0 0 8px var(--accent-green)' }} />
          <span style={{ fontSize: '11px', color: 'var(--accent-green)', fontWeight: 600 }}>LIVE</span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: '8px' }}>
            Updated {new Date(data.global.lastUpdate).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ padding: '0 20px 12px', display: 'flex', gap: '8px', overflowX: 'auto' }}>
        <StatCard label="Total Cases" value={totalCases} color="var(--accent-red)" />
        <StatCard label="Deaths" value={deaths} color="var(--accent-orange)" />
        <StatCard label="Confirmed" value={confirmed} color="var(--accent-red)" />
        <StatCard label="Deceased" value={deceased} color="#888" />
        <StatCard label="Monitoring" value={monitoring} color="var(--accent-orange)" />
        <StatCard label="Countries" value={countries} color="var(--accent-cyan)" />
        <StatCard label="CFR" value={`${cfr}%`} color="var(--accent-purple)" />
      </div>

      {/* Tab navigation */}
      <div style={{ padding: '0 16px 8px' }}>
        <div className="nav-tabs">
          {tabs.map((tab) => (
            <div
              key={tab}
              className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => onTabChange(tab)}
            >
              {tab}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: number | string; color: string }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={{ color }}>{typeof value === 'number' ? value.toLocaleString() : value}</div>
    </div>
  );
}
