'use client';

interface LiveCountersProps {
  cases: number;
  deaths: number;
  affectedCountries: number;
}

export function LiveCounters({
  cases,
  deaths,
  affectedCountries,
}: LiveCountersProps) {
  const deathRate = cases > 0 ? ((deaths / cases) * 100).toFixed(1) : '0';

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-lg">
        <div className="text-red-600 text-sm font-semibold uppercase tracking-wide">
          Total Cases
        </div>
        <div className="text-4xl font-bold text-red-900 mt-2">{cases.toLocaleString()}</div>
      </div>

      <div className="bg-orange-50 border-l-4 border-orange-600 p-6 rounded-lg">
        <div className="text-orange-600 text-sm font-semibold uppercase tracking-wide">
          Deaths
        </div>
        <div className="text-4xl font-bold text-orange-900 mt-2">{deaths.toLocaleString()}</div>
      </div>

      <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-lg">
        <div className="text-purple-600 text-sm font-semibold uppercase tracking-wide">
          Death Rate
        </div>
        <div className="text-4xl font-bold text-purple-900 mt-2">{deathRate}%</div>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg">
        <div className="text-blue-600 text-sm font-semibold uppercase tracking-wide">
          Affected Countries
        </div>
        <div className="text-4xl font-bold text-blue-900 mt-2">{affectedCountries}</div>
      </div>
    </div>
  );
}
