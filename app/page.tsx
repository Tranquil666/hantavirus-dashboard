'use client';

import { useEffect, useState } from 'react';
import { HantavirusData } from '@/types/hantavirus';
import { TopNavBar } from '@/components/TopNavBar';
import { LeftSidebar } from '@/components/LeftSidebar';
import { GlobalMap } from '@/components/GlobalMap';
import { TimelineChart } from '@/components/TimelineChart';
import { CountryTable } from '@/components/CountryTable';
import { TransmissionChainsView } from '@/components/TransmissionChainsView';
import { TravelExposureView } from '@/components/TravelExposureView';
import { OfficialSourcesView } from '@/components/OfficialSourcesView';

export default function Home() {
  const [data, setData] = useState<HantavirusData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('WORLD MAP');
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [selectedGeneration, setSelectedGeneration] = useState<string[]>([]);

  const fetchData = async () => {
    try {
      const response = await fetch('/api/hantavirus');
      if (!response.ok) throw new Error('Failed to fetch data');
      const result = await response.json();
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = (status: string) => {
    setSelectedStatus((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
  };

  const handleGenerationChange = (gen: string) => {
    setSelectedGeneration((prev) =>
      prev.includes(gen) ? prev.filter((g) => g !== gen) : [...prev, gen]
    );
  };

  if (isLoading && !data) {
    return (
      <div className="w-screen h-screen bg-[var(--bg-primary)] flex items-center justify-center">
        <div className="text-center">
          <div className="text-[var(--text-primary)] text-xl mb-4 typing">
            INITIALIZING HANTAVIRUS OUTBREAK TRACKER...
          </div>
          <div className="text-[var(--text-secondary)] text-sm">
            LOADING GLOBAL SURVEILLANCE DATA
          </div>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="w-screen h-screen bg-[var(--bg-primary)] flex items-center justify-center p-4">
        <div className="terminal-border p-6 max-w-md w-full">
          <div className="text-[var(--accent-red)] mb-4 text-sm">
            ⚠️ ERROR LOADING DATA
          </div>
          <p className="text-[var(--text-secondary)] text-xs mb-4">{error}</p>
          <button
            onClick={fetchData}
            className="terminal-btn w-full py-2"
          >
            RETRY
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="w-screen h-screen bg-[var(--bg-primary)] flex items-center justify-center">
        <div className="text-[var(--text-secondary)]">NO DATA AVAILABLE</div>
      </div>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'WORLD MAP':
        return (
          <div className="p-4">
            <h2 className="text-[var(--accent-cyan)] text-sm font-bold mb-4 uppercase">
              ◆ GEOGRAPHIC DISTRIBUTION
            </h2>
            <GlobalMap countries={data.countries} />
          </div>
        );
      case 'TRANSMISSION TIMELINE':
        return (
          <div className="p-4">
            <h2 className="text-[var(--accent-cyan)] text-sm font-bold mb-4 uppercase">
              ◆ OUTBREAK TIMELINE
            </h2>
            <TimelineChart data={data.timeline} />
          </div>
        );
      case 'LIVE TRACKING':
        return (
          <div className="p-4">
            <h2 className="text-[var(--accent-cyan)] text-sm font-bold mb-4 uppercase">
              ◆ CASES BY COUNTRY
            </h2>
            <CountryTable countries={data.countries} />
          </div>
        );
      case 'TRANSMISSION CHAINS':
        return <TransmissionChainsView />;
      case 'TRAVEL EXPOSURE':
        return <TravelExposureView />;
      case 'INFO':
      default:
        return <OfficialSourcesView />;
    }
  };

  return (
    <div className="w-screen h-screen bg-[var(--bg-primary)] flex flex-col">
      {/* Top navigation */}
      <TopNavBar data={data} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main content area */}
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr' }} className="flex-1 overflow-hidden">
        {/* Left sidebar */}
        <div style={{ overflow: 'auto', borderRight: '1px solid #00ff41' }}>
          <LeftSidebar
            countries={data.countries}
            selectedStatus={selectedStatus}
            onStatusChange={handleStatusChange}
            selectedGeneration={selectedGeneration}
            onGenerationChange={handleGenerationChange}
          />
        </div>

        {/* Main content */}
        <div style={{ overflow: 'auto' }}>
          {renderTabContent()}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-[var(--text-primary)] bg-[var(--bg-secondary)] px-4 py-2 text-xs text-[var(--text-secondary)]">
        <div className="flex justify-between items-center">
          <div>
            ◆ HANTAVIRUS OUTBREAK TRACKER | Built by Claude | Data from HantaCount API
          </div>
          <div>
            LIVE ● {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
}
