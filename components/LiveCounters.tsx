'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, AlertTriangle, Target, Globe } from 'lucide-react';

interface LiveCountersProps {
  cases: number;
  deaths: number;
  affectedCountries: number;
}

function AnimatedCounter({ value, duration = 1000 }: { value: number; duration?: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setDisplayValue(Math.floor(progress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  return <>{displayValue.toLocaleString()}</>;
}

export function LiveCounters({
  cases,
  deaths,
  affectedCountries,
}: LiveCountersProps) {
  const deathRate = cases > 0 ? ((deaths / cases) * 100).toFixed(1) : '0';

  const counters = [
    {
      label: 'Total Cases',
      value: cases,
      icon: TrendingUp,
      color: 'from-red-600 to-pink-600',
      iconColor: 'text-red-400',
      accentColor: '#ef4444',
    },
    {
      label: 'Deaths',
      value: deaths,
      icon: AlertTriangle,
      color: 'from-orange-600 to-red-600',
      iconColor: 'text-orange-400',
      accentColor: '#f97316',
    },
    {
      label: 'Fatality Rate',
      value: parseFloat(deathRate),
      isPercent: true,
      icon: Target,
      color: 'from-purple-600 to-pink-600',
      iconColor: 'text-purple-400',
      accentColor: '#a855f7',
    },
    {
      label: 'Affected Countries',
      value: affectedCountries,
      icon: Globe,
      color: 'from-blue-600 to-purple-600',
      iconColor: 'text-blue-400',
      accentColor: '#3b82f6',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {counters.map((counter, index) => {
        const Icon = counter.icon;
        return (
          <div
            key={counter.label}
            className="animate-slide-in-up group relative"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Gradient background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${counter.color} rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />

            {/* Card */}
            <div className="relative glassmorphism p-8 rounded-2xl border border-white/10 group-hover:border-white/20 overflow-hidden h-full">
              {/* Background accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${counter.color} opacity-5 rounded-full -mr-16 -mt-16`} />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon and label */}
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-sm font-medium text-slate-300 uppercase tracking-wider">
                    {counter.label}
                  </h3>
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${counter.color} opacity-20`}>
                    <Icon className={`w-5 h-5 ${counter.iconColor}`} />
                  </div>
                </div>

                {/* Value */}
                <div className="text-4xl font-bold text-white mb-4 font-geist-mono">
                  {counter.isPercent ? (
                    <>
                      <AnimatedCounter value={counter.value} duration={1500} />%
                    </>
                  ) : (
                    <AnimatedCounter value={counter.value} duration={1500} />
                  )}
                </div>

                {/* Accent line */}
                <div className={`h-1 w-12 rounded-full`} style={{ background: `linear-gradient(90deg, ${counter.accentColor}, transparent)` }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
