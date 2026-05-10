'use client';

import { useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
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
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="mb-6 relative">
            <div className="w-16 h-16 rounded-full border-4 border-slate-700 border-t-blue-500 animate-spin mx-auto" />
          </div>
          <p className="text-slate-300 text-lg">Loading outbreak data...</p>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glassmorphism p-8 rounded-2xl border border-white/10 max-w-md w-full animate-slide-in-up">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-red-400" />
            <h2 className="text-xl font-bold text-white">Error Loading Data</h2>
          </div>
          <p className="text-slate-300 mb-6">{error}</p>
          <button
            onClick={fetchData}
            className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-400">No data available</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Background gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <Header lastUpdate={data.global.lastUpdate} />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Live Counters */}
        <section className="mb-16">
          <LiveCounters
            cases={data.global.cases}
            deaths={data.global.deaths}
            affectedCountries={data.global.affectedCountries}
          />
        </section>

        {/* Map */}
        <section className="mb-16">
          <GlobalMap countries={data.countries} />
        </section>

        {/* Charts and Stats */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Timeline Chart */}
            <div className="lg:col-span-2">
              <TimelineChart data={data.timeline} />
            </div>

            {/* Info Card */}
            <div className="animate-slide-in-up lg:col-span-1">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 to-cyan-600/10 rounded-2xl blur-xl" />
              <div className="relative glassmorphism p-8 rounded-2xl border border-white/10 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Dashboard Info
                  </h3>
                  <p className="text-sm text-slate-300 mb-6">
                    Real-time global hantavirus outbreak monitoring with live data updates.
                  </p>
                  <div className="space-y-3 text-xs text-slate-400">
                    <p>
                      <span className="text-slate-300 font-semibold">Data Sources:</span><br />
                      HantaCount API, CDC, WHO
                    </p>
                    <p>
                      <span className="text-slate-300 font-semibold">Update Interval:</span><br />
                      Every 30 seconds
                    </p>
                    <p>
                      <span className="text-slate-300 font-semibold">Last Update:</span><br />
                      {new Date(data.global.lastUpdate).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Country Table */}
        <section className="mb-16">
          <CountryTable countries={data.countries} />
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">About</h4>
              <p className="text-xs text-slate-400">
                Real-time hantavirus outbreak tracker providing live data from official health authorities worldwide.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Data Sources</h4>
              <ul className="text-xs text-slate-400 space-y-2">
                <li>• CDC (Centers for Disease Control)</li>
                <li>• WHO (World Health Organization)</li>
                <li>• HantaCount API</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Information</h4>
              <ul className="text-xs text-slate-400 space-y-2">
                <li>• Updates: Every 30 seconds</li>
                <li>• Timezone: UTC</li>
                <li>• Open Source Dashboard</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
            <p className="text-xs text-slate-400">
              Hantavirus Outbreak Tracker • Built with Next.js & Vercel
            </p>
            <p className="text-xs text-slate-500 mt-4 md:mt-0">
              For official information, visit{' '}
              <a href="https://www.cdc.gov/hantavirus" className="text-blue-400 hover:text-blue-300 transition-colors">
                CDC.gov
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
