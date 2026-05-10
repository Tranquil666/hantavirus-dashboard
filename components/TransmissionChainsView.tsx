'use client';

import { transmissionChains } from '@/lib/data/seed-data';

export function TransmissionChainsView() {
  const G0Cases = transmissionChains.filter((c) => c.generation === 0);
  const G1Cases = transmissionChains.filter((c) => c.generation === 1);
  const G2Cases = transmissionChains.filter((c) => c.generation === 2);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'status-confirmed';
      case 'monitoring':
        return 'status-monitoring';
      case 'exposure':
        return 'status-asymptomatic';
      case 'deceased':
        return 'status-deceased';
      default:
        return '';
    }
  };

  const renderChain = (cases: typeof transmissionChains, label: string, description: string) => (
    <div className="mb-6">
      <div className="text-[var(--accent-cyan)] text-sm font-bold uppercase mb-2">
        ◆ {label} - {description}
      </div>
      <div className="space-y-2">
        {cases.map((c) => (
          <div key={c.id} className="terminal-border p-3 ml-4">
            <div className="flex items-start gap-3">
              <div className={`text-xs font-bold ${getStatusColor(c.status)}`}>●</div>
              <div className="flex-1">
                <div className="text-[var(--text-primary)] text-xs font-bold">{c.name}</div>
                <div className="text-[var(--text-secondary)] text-xs mt-1">{c.country}</div>
                <div className={`text-xs mt-2 ${getStatusColor(c.status)}`}>{c.status.toUpperCase()}</div>
                <div className="text-[var(--accent-cyan)] text-xs mt-2">📍 {c.details}</div>
                <div className="text-[var(--accent-orange)] text-xs mt-1">📅 {c.date}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-4">
      <h2 className="text-[var(--accent-cyan)] text-sm font-bold mb-6 uppercase">
        ◆ TRANSMISSION CHAIN ANALYSIS
      </h2>

      <div className="terminal-border p-4 mb-6">
        <div className="text-[var(--text-secondary)] text-xs space-y-2">
          <p>
            <span className="text-[var(--text-primary)]">OUTBREAK SOURCE:</span> MV Hondius cruise ship
          </p>
          <p>
            <span className="text-[var(--text-primary)]">INITIAL EXPOSURE:</span> Pre-cruise birdwatching in Argentina
            (May 1, 2026)
          </p>
          <p>
            <span className="text-[var(--text-primary)]">TRANSMISSION PATTERN:</span> Person-to-person via close contact and
            respiratory droplets
          </p>
          <p>
            <span className="text-[var(--text-primary)]">CURRENT GENERATIONS:</span> 2 confirmed, 3 potential
          </p>
        </div>
      </div>

      {renderChain(G0Cases, 'G0', 'SOURCE CLUSTER')}
      {renderChain(G1Cases, 'G1', 'PRIMARY CONTACTS')}
      {renderChain(G2Cases, 'G2', 'SECONDARY CONTACTS')}

      <div className="terminal-border p-4 mt-6">
        <div className="text-[var(--accent-orange)] text-xs font-bold mb-2">⚠️ KEY INSIGHTS</div>
        <div className="text-[var(--text-secondary)] text-xs space-y-1">
          <p>• G0 cluster aboard cruise vessel (Atlantic crossing)</p>
          <p>• G1 cases in 9 countries via international travel</p>
          <p>• G2 cases emerging in healthcare and household settings</p>
          <p>• Highest concentration in Netherlands and UK (repatriation)</p>
          <p>• No evidence of sustained community transmission yet</p>
        </div>
      </div>

      <div className="mt-4 text-xs text-[var(--text-secondary)]">
        <span className="text-[var(--accent-cyan)]">📊 SOURCE:</span> WHO DON599, CDC, ECDC Surveillance Data
      </div>
    </div>
  );
}
