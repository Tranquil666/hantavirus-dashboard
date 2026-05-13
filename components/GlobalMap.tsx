'use client';

import dynamic from 'next/dynamic';
import { CountryData } from '@/types/hantavirus';

const MapContent = dynamic(
  () => import('./MapContent'),
  {
    ssr: false,
    loading: () => (
      <div className="card" style={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-3" style={{ borderColor: 'var(--accent-blue)', borderTopColor: 'transparent' }} />
          <div style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Loading map...</div>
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
