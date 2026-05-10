'use client';

import dynamic from 'next/dynamic';
import { CountryData } from '@/types/hantavirus';

const MapContent = dynamic(
  () => import('./MapContent'),
  {
    ssr: false,
    loading: () => (
      <div className="bg-white p-6 rounded-lg shadow-md mb-8 h-96 flex items-center justify-center">
        <p className="text-gray-600">Loading map...</p>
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
