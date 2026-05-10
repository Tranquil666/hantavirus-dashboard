'use client';

import { useEffect, useState } from 'react';
import { HantavirusData } from '@/types/hantavirus';
import { Header } from '@/components/Header';
import { LiveCounters } from '@/components/LiveCounters';
import { GlobalMap } from '@/components/GlobalMap';
import { TimelineChart } from '@/components/TimelineChart';
import { CountryTable } from '@/components/CountryTable';

export default function Home() {
  const [data, setData] = useState<HantavirusData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  // Initial fetch
  useEffect(() => {
    fetchData();
  }, []);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (isLoading && !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-700">Loading hantavirus data...</p>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 p-6 rounded-lg max-w-md">
          <p className="text-red-800 font-semibold">Error loading data</p>
          <p className="text-red-700 text-sm mt-2">{error}</p>
          <button
            onClick={fetchData}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-700">No data available</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header lastUpdate={data.global.lastUpdate} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <LiveCounters
          cases={data.global.cases}
          deaths={data.global.deaths}
          affectedCountries={data.global.affectedCountries}
        />

        <GlobalMap countries={data.countries} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TimelineChart data={data.timeline} />
          </div>

          <div className="lg:col-span-1 bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg h-fit">
            <h3 className="text-lg font-bold text-blue-900 mb-3">About</h3>
            <p className="text-sm text-blue-800 mb-3">
              Real-time tracker for the current hantavirus outbreak.
            </p>
            <div className="text-xs text-blue-700 space-y-2">
              <p>
                <strong>Data Sources:</strong>
              </p>
              <ul className="list-disc list-inside">
                <li>HantaCount API</li>
                <li>CDC</li>
                <li>WHO</li>
              </ul>
            </div>
            <div className="text-xs text-blue-600 mt-4 pt-4 border-t border-blue-200">
              <p>Last updated: {new Date(data.global.lastUpdate).toLocaleString()}</p>
              <p>Auto-refreshes every 30 seconds</p>
            </div>
          </div>
        </div>

        <CountryTable countries={data.countries} />
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          <p>
            Hantavirus Outbreak Tracker • Data sources: HantaCount, CDC, WHO
          </p>
          <p className="mt-2">
            For official information, visit{' '}
            <a href="https://www.cdc.gov/hantavirus" className="text-blue-400 hover:underline">
              CDC.gov
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
