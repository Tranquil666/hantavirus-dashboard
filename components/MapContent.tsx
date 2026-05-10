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
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Global Distribution</h2>
      <div className="rounded-lg overflow-hidden">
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
                fillColor="#dc2626"
                color="#991b1b"
                weight={2}
                opacity={opacity}
                fillOpacity={opacity * 0.7}
              >
                <Popup>
                  <div className="font-semibold">{country.name}</div>
                  <div className="text-sm mt-1">
                    <div>Cases: {country.cases.toLocaleString()}</div>
                    <div>Deaths: {country.deaths.toLocaleString()}</div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
      <p className="text-xs text-gray-500 mt-3">
        Circle size and intensity represent case count. Click on circles for details.
      </p>
    </div>
  );
}
