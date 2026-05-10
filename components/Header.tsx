'use client';

import { Activity, AlertCircle, Globe } from 'lucide-react';

interface HeaderProps {
  lastUpdate: string;
}

export function Header({ lastUpdate }: HeaderProps) {
  const updateTime = new Date(lastUpdate);
  const isRecent = Date.now() - updateTime.getTime() < 600000; // 10 minutes

  return (
    <header className="relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 blur-3xl" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="relative px-6 py-16 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto">
          {/* Main title */}
          <div className="animate-slide-in-down mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-xl glassmorphism">
                <AlertCircle className="w-8 h-8 text-red-400" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="gradient-text">Hantavirus</span>
                <br />
                <span className="text-slate-100">Outbreak Tracker</span>
              </h1>
            </div>
            <p className="text-lg text-slate-300 ml-0 mt-4 max-w-2xl">
              Real-time global outbreak monitoring with live data from CDC and WHO
            </p>
          </div>

          {/* Status indicators */}
          <div className="animate-slide-in-up flex flex-wrap gap-6 mt-8 pt-8 border-t border-white/10">
            {/* Live indicator */}
            <div className="flex items-center gap-3">
              <div className="relative w-3 h-3">
                <div className="absolute inset-0 bg-green-500 rounded-full animate-pulse-glow" />
                <div className="absolute inset-0 bg-green-400 rounded-full" />
              </div>
              <span className="text-sm font-medium text-slate-300">
                Live Data
              </span>
            </div>

            {/* Last update */}
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Activity className="w-4 h-4" />
              <span>Updated {updateTime.toLocaleTimeString()}</span>
            </div>

            {/* Data sources */}
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Globe className="w-4 h-4" />
              <span>CDC • WHO • HantaCount API</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom border gradient */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
    </header>
  );
}
