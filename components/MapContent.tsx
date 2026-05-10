'use client';

import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Map } from 'lucide-react';
import { CountryData } from '@/types/hantavirus';
import 'leaflet/dist/leaflet.css';

interface MapContentProps {
  countries: CountryData[];
}

export default function MapContent({ countries }: MapContentProps) {
  const maxCases = Math.max(...countries.map((c) => c.cases), 1);

  return (
    <div className="animate-slide-in-up mb-8">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/10 to-blue-600/10 rounded-2xl blur-xl" />

      <div className="relative glassmorphism p-8 rounded-2xl border border-white/10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-600 to-blue-600 opacity-20">
            <Map className="w-5 h-5 text-cyan-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">Global Distribution</h2>
        </div>

        {/* Map container */}
        <div className="rounded-xl overflow-hidden border border-white/10 mb-6">
          <MapContainer center={[20, 0]} zoom={2} style={{ height: '400px', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {countries.map((country) => {
              if (!country.lat || !country.lng) return null;

              const radius = Math.sqrt(country.cases / maxCases) * 25 + 5;
              const opacity = Math.sqrt(country.cases / maxCases) * 0.8 + 0.2;

              return (
                <CircleMarker
                  key={country.code}
                  center={[country.lat, country.lng]}
                  radius={radius}
                  fill
                  fillColor="#ef4444"
                  color="#991b1b"
                  weight={2}
                  opacity={opacity}
                  fillOpacity={opacity * 0.7}
                >
                  <Popup>
                    <div className="font-semibold text-slate-800">{country.name}</div>
                    <div className="text-sm mt-2 text-slate-700">
                      <div>Cases: <span className="font-bold">{country.cases.toLocaleString()}</span></div>
                      <div>Deaths: <span className="font-bold">{country.deaths.toLocaleString()}</span></div>
                    </div>
                  </Popup>
                </CircleMarker>
              );
            })}
          </MapContainer>
        </div>

        {/* Legend/Info */}
        <div className="text-xs text-slate-400">
          <p>📍 Circle size and intensity represent case count</p>
          <p className="mt-2">💡 Click on circles for detailed country information</p>
        </div>
      </div>
    </div>
  );
}
