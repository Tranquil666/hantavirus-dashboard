'use client';

import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { CountryData } from '@/types/hantavirus';
import 'leaflet/dist/leaflet.css';

interface MapContentProps {
  countries: CountryData[];
}

export default function MapContent({ countries }: MapContentProps) {
  const maxCases = Math.max(...countries.map((c) => c.cases), 1);

  return (
    <div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <MapContainer center={[20, 0]} zoom={2} style={{ height: '500px', width: '100%', borderRadius: '12px' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {countries.map((country) => {
            if (!country.lat || !country.lng) return null;

            const radius = Math.sqrt(country.cases / maxCases) * 25 + 5;
            const opacity = Math.sqrt(country.cases / maxCases) * 0.7 + 0.3;

            return (
              <CircleMarker
                key={country.code}
                center={[country.lat, country.lng]}
                radius={radius}
                fill
                fillColor="#ef4444"
                color="#f87171"
                weight={1.5}
                opacity={opacity}
                fillOpacity={opacity * 0.5}
              >
                <Popup>
                  <div style={{ fontFamily: 'Inter, sans-serif', padding: '4px' }}>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: '#1e293b' }}>{country.name}</div>
                    <div style={{ marginTop: '8px', fontSize: '13px', color: '#475569' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                        <span>Cases</span>
                        <span style={{ fontWeight: 700, color: '#ef4444' }}>{country.cases.toLocaleString()}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', marginTop: '2px' }}>
                        <span>Deaths</span>
                        <span style={{ fontWeight: 700, color: '#f97316' }}>{country.deaths.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
      <div style={{ display: 'flex', gap: '16px', marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
        <span>📍 Circle size = case count</span>
        <span>🖱 Click circles for details</span>
      </div>
    </div>
  );
}
