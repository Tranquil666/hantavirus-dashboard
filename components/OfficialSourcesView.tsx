'use client';

import { officialSources, eventTimeline } from '@/lib/data/seed-data';
import { ExternalLink } from 'lucide-react';

export function OfficialSourcesView() {
  const getSourceIcon = (type: string) => {
    switch (type) {
      case 'WHO':
        return '🌍';
      case 'CDC':
        return '🇺🇸';
      case 'ECDC':
        return '🇪🇺';
      default:
        return '📋';
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-[var(--accent-cyan)] text-sm font-bold mb-6 uppercase">
        📋 OFFICIAL SOURCES & OUTBREAK TIMELINE
      </h2>

      {/* Official Sources */}
      <div className="mb-8">
        <div className="text-[var(--accent-orange)] text-xs font-bold uppercase mb-4">🏥 OFFICIAL SOURCES</div>

        <div className="space-y-3">
          {officialSources.map((source) => (
            <div key={source.name} className="terminal-border p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm">{getSourceIcon(source.type)}</span>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text-primary)] text-xs font-bold hover:text-[var(--accent-cyan)] transition-colors"
                    >
                      {source.name}
                    </a>
                  </div>
                  <div className="text-[var(--text-secondary)] text-xs mb-2">{source.summary}</div>
                  <div className="text-[var(--accent-cyan)] text-xs">📅 {source.date}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-[var(--accent-cyan)] flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Outbreak Timeline */}
      <div className="mb-8">
        <div className="text-[var(--accent-orange)] text-xs font-bold uppercase mb-4">📅 OUTBREAK TIMELINE</div>

        <div className="space-y-2">
          {eventTimeline.map((event, idx) => {
            const getTypeColor = (type: string) => {
              switch (type) {
                case 'exposure':
                  return 'status-monitoring';
                case 'confirmation':
                  return 'status-confirmed';
                case 'recovery':
                  return 'status-recovered';
                case 'response':
                  return 'status-asymptomatic';
                default:
                  return '';
              }
            };

            const getTypeIcon = (type: string) => {
              switch (type) {
                case 'exposure':
                  return '⚠️';
                case 'confirmation':
                  return '🔴';
                case 'recovery':
                  return '✅';
                case 'response':
                  return '🚨';
                default:
                  return '📌';
              }
            };

            return (
              <div key={idx} className="terminal-border p-3 ml-4 border-l-2 border-l-[var(--accent-cyan)]">
                <div className="flex items-start gap-3">
                  <span className="text-lg flex-shrink-0">{getTypeIcon(event.type)}</span>
                  <div className="flex-1">
                    <div className="text-[var(--text-primary)] text-xs font-bold">{event.date}</div>
                    <div className="text-[var(--text-secondary)] text-xs mt-1">{event.event}</div>
                    <div className="text-[var(--accent-cyan)] text-xs mt-1">📍 {event.location}</div>
                    <div className={`text-xs mt-1 ${getTypeColor(event.type)}`}>{event.type.toUpperCase()}</div>
                    <div className="text-[var(--text-secondary)] text-xs mt-1">
                      <span className="text-[var(--accent-orange)]">📊</span> {event.source}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Key Information */}
      <div className="terminal-border p-4">
        <div className="text-[var(--accent-cyan)] text-xs font-bold mb-3">ℹ️ KEY INFORMATION</div>
        <div className="text-[var(--text-secondary)] text-xs space-y-2">
          <p>
            <span className="text-[var(--text-primary)]">DISEASE:</span> Hantavirus (Andes virus strain)
          </p>
          <p>
            <span className="text-[var(--text-primary)]">TRANSMISSION:</span> Person-to-person via respiratory droplets
            (primary vector)
          </p>
          <p>
            <span className="text-[var(--text-primary)]">INCUBATION:</span> 5-21 days average (7 days typical)
          </p>
          <p>
            <span className="text-[var(--text-primary)]">SYMPTOMS:</span> Fever, headache, muscle aches, respiratory
            symptoms, hemorrhage
          </p>
          <p>
            <span className="text-[var(--text-primary)]">FATALITY RATE:</span> 17.6% (3 deaths / 17 cases)
          </p>
          <p>
            <span className="text-[var(--text-primary)]">TREATMENT:</span> Supportive care, antivirals (investigational)
          </p>
          <p>
            <span className="text-[var(--text-primary)]">PREVENTION:</span> Isolation, contact tracing, respiratory
            protection
          </p>
        </div>
      </div>

      <div className="terminal-border p-4 mt-6 bg-[var(--bg-secondary)]">
        <div className="text-[var(--accent-orange)] text-xs font-bold mb-2">🚨 CURRENT RESPONSE</div>
        <div className="text-[var(--text-secondary)] text-xs space-y-1">
          <p>✓ WHO expert team deployed to affected regions</p>
          <p>✓ Diagnostic kits shipped to member states</p>
          <p>✓ Contact tracing ongoing in 13 countries</p>
          <p>✓ International coordination via WHO and ECDC</p>
          <p>✓ Travel restrictions for confirmed cases</p>
          <p>✓ Quarantine protocols implemented</p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-[var(--bg-secondary)] border border-[var(--accent-cyan)]">
        <div className="text-[var(--accent-cyan)] text-xs font-bold mb-2">⚕️ FOR MORE INFORMATION</div>
        <div className="text-[var(--text-secondary)] text-xs space-y-1">
          <p>
            • WHO: <span className="text-[var(--text-primary)]">https://www.who.int/emergencies</span>
          </p>
          <p>
            • CDC: <span className="text-[var(--text-primary)]">https://www.cdc.gov/hantavirus</span>
          </p>
          <p>
            • ECDC: <span className="text-[var(--text-primary)]">https://www.ecdc.europa.eu</span>
          </p>
        </div>
      </div>
    </div>
  );
}
