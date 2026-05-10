'use client';

import dynamic from 'next/dynamic';
import { Map } from 'lucide-react';
import { CountryData } from '@/types/hantavirus';

const MapContent = dynamic(
  () => import('./MapContent'),
  {
    ssr: false,
    loading: () => (
      <div className="animate-slide-in-up">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/10 to-blue-600/10 rounded-2xl blur-xl" />
        <div className="relative glassmorphism p-8 rounded-2xl border border-white/10 mb-8 h-96 flex flex-col items-center justify-center">
          <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-600 to-blue-600 opacity-20 mb-4">
            <Map className="w-8 h-8 text-cyan-400 animate-pulse" />
          </div>
          <p className="text-slate-400 text-center">Loading global map...</p>
        </div>
      </div>
    ),
  }
);

interface GlobalMapProps {
  countries: CountryData[];
}

export function GlobalMap({ countries }: GlobalMapProps) {
  return <MapContent countries={countries} />;
}
