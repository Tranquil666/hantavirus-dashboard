'use client';

import { HantavirusData } from '@/types/hantavirus';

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

  const confirmedCases = data.global.cases;
  const symptomatic = Math.floor(data.global.cases * 0.7); // Estimate
  const asymptomatic = Math.floor(data.global.cases * 0.3); // Estimate
  const recovered = 0;
  const deaths = data.global.deaths;
  const tracked = data.global.cases;
  const generation = 0;

  return (
    <div className="bg-[var(--bg-secondary)] border-b border-[var(--text-primary)]">
      {/* Header with logo and title */}
      <div className="px-4 py-2 border-b border-[var(--text-primary)] bg-[var(--bg-primary)]">
        <div className="text-xs text-[var(--accent-cyan)]">
          ▲ ALERT: UNOFFICIAL TRACKER - NOT AN OFFICIAL PUBLIC HEALTH RESOURCE
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-3">
            <div className="text-[var(--text-primary)] font-bold text-sm">
              🦠 OUTBREAK TRACKER
            </div>
            <div className="text-xs text-[var(--text-secondary)]">
              BY HONDIUS • HANTAVIRUS OUTBREAK TRACKER
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="terminal-btn text-xs px-2 py-1">📱 Mobile View</button>
            <button className="terminal-btn accent text-xs px-2 py-1">📤 SHARE WITH MOB</button>
            <button className="terminal-btn accent text-xs px-2 py-1">🔗 SHARE</button>
          </div>
        </div>
      </div>

      {/* Statistics bar */}
      <div className="px-4 py-2 border-b border-[var(--text-primary)] bg-[var(--bg-primary)] overflow-x-auto">
        <div className="flex gap-2 text-xs whitespace-nowrap">
          <div className="stat-box">
            <span className="status-confirmed">CONFIRMED</span> <span className="count">{confirmedCases}</span>
          </div>
          <div className="stat-box">
            <span className="status-monitoring">SYMPTOMATIC</span> <span className="count">{symptomatic}</span>
          </div>
          <div className="stat-box">
            <span className="status-asymptomatic">ASYMPTOMATIC</span> <span className="count">{asymptomatic}</span>
          </div>
          <div className="stat-box">
            <span className="status-recovered">RECOVERED</span> <span className="count">{recovered}</span>
          </div>
          <div className="stat-box">
            <span className="status-deceased">DEATHS</span> <span className="count">{deaths}</span>
          </div>
          <div className="stat-box">
            <span className="text-[var(--accent-cyan)]">TRACKED</span> <span className="count">{tracked}</span>
          </div>
          <div className="stat-box">
            <span className="text-[var(--text-secondary)]">GEN</span> <span className="count">{generation}</span>
          </div>
          <div className="stat-box text-xs text-[var(--text-secondary)]">
            ⏰ Updated {new Date(data.global.lastUpdate).toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="tab-bar">
        {tabs.map((tab) => (
          <div
            key={tab}
            className={`tab-item ${activeTab === tab ? 'active' : ''}`}
            onClick={() => onTabChange(tab)}
          >
            {tab}
          </div>
        ))}
      </div>
    </div>
  );
}
