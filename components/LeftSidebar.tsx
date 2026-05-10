'use client';

import { CountryData } from '@/types/hantavirus';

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
  const statuses = ['CONFIRMED', 'MONITORING', 'RECOVERED', 'DECEASED'];
  const generations = ['G0', 'G1', 'G2', 'G3+'];

  // Mock case data - in real implementation would come from API
  const cases = countries.slice(0, 5).map((country, idx) => ({
    id: `P00${idx + 1}`,
    country: country.name,
    status: statuses[idx % statuses.length],
    cases: country.cases,
  }));

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CONFIRMED':
        return 'status-confirmed';
      case 'MONITORING':
        return 'status-monitoring';
      case 'RECOVERED':
        return 'status-recovered';
      case 'DECEASED':
        return 'status-deceased';
      default:
        return '';
    }
  };

  return (
    <div className="sidebar bg-[var(--bg-primary)] border-r border-[var(--text-primary)] overflow-y-auto p-4">
      {/* Status section */}
      <div className="sidebar-section">
        <div className="sidebar-title">⊙ STATUS</div>
        <div className="space-y-2">
          {statuses.map((status) => (
            <button
              key={status}
              className={`w-full terminal-btn text-xs py-2 ${
                selectedStatus.includes(status) ? 'active' : ''
              }`}
              onClick={() => onStatusChange(status)}
            >
              ● {status}
            </button>
          ))}
        </div>
      </div>

      {/* Generation section */}
      <div className="sidebar-section">
        <div className="sidebar-title">◆ GENERATION</div>
        <div className="grid grid-cols-2 gap-2">
          {generations.map((gen) => (
            <button
              key={gen}
              className={`terminal-btn text-xs py-2 ${
                selectedGeneration.includes(gen) ? 'active' : ''
              }`}
              onClick={() => onGenerationChange(gen)}
            >
              {gen}
            </button>
          ))}
        </div>
      </div>

      {/* Cases section */}
      <div className="sidebar-section">
        <div className="sidebar-title">◈ CASES ({countries.length})</div>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {cases.map((caseItem, idx) => (
            <div
              key={caseItem.id}
              className="p-2 border border-[var(--text-primary)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-primary)] cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[var(--accent-orange)]">●</span>
                <span className="text-xs font-bold text-[var(--text-primary)]">{caseItem.id}</span>
              </div>
              <div className={`text-xs mt-1 ${getStatusColor(caseItem.status)}`}>
                {countries[idx].name}
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-1">
                <span className="text-[var(--status-monitoring)]">{caseItem.status}</span>
              </div>
              <div className="flex justify-between items-center mt-2 text-xs">
                <span className="text-[var(--accent-cyan)]">Gen 0 • {countries[idx].cases}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info footer */}
      <div className="mt-4 p-2 border border-[var(--text-primary)] text-center">
        <div className="text-xs text-[var(--text-secondary)]">
          💾 Buy the builder a latte
        </div>
      </div>
    </div>
  );
}
