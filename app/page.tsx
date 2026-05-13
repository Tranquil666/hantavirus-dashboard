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

  useEffect(() => { fetchData(); }, []);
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
      <div className="w-screen h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{ borderColor: 'var(--accent-blue)', borderTopColor: 'transparent' }} />
          <div style={{ color: 'var(--text-primary)', fontSize: '16px', fontWeight: 600 }}>
            Loading outbreak data...
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '4px' }}>
            Fetching from HantaCount API
          </div>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="w-screen h-screen flex items-center justify-center p-4" style={{ background: 'var(--bg-primary)' }}>
        <div className="card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center', padding: '2rem' }}>
          <div style={{ color: 'var(--accent-red)', fontSize: '24px', marginBottom: '12px' }}>⚠</div>
          <div style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: '8px' }}>Connection Error</div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '16px' }}>{error}</p>
          <button
            onClick={fetchData}
            style={{
              background: 'var(--accent-blue)',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 24px',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '13px',
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="w-screen h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ color: 'var(--text-muted)' }}>No data available</div>
      </div>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'WORLD MAP':
        return <GlobalMap countries={data.countries} />;
      case 'TRANSMISSION TIMELINE':
        return <TimelineChart data={data.timeline} />;
      case 'LIVE TRACKING':
        return <CountryTable countries={data.countries} />;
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
    <div className="w-screen h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <TopNavBar data={data} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 overflow-hidden" style={{ display: 'grid', gridTemplateColumns: '260px 1fr' }}>
        <div className="hide-mobile" style={{ overflow: 'auto', borderRight: '1px solid var(--border)' }}>
          <LeftSidebar
            countries={data.countries}
            selectedStatus={selectedStatus}
            onStatusChange={handleStatusChange}
            selectedGeneration={selectedGeneration}
            onGenerationChange={handleGenerationChange}
          />
        </div>

        <div style={{ overflow: 'auto', padding: '16px' }}>
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
