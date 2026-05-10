'use client';

import { useState, useMemo } from 'react';
import { ChevronDown, Search, Globe } from 'lucide-react';
import { CountryData } from '@/types/hantavirus';

interface CountryTableProps {
  countries: CountryData[];
}

type SortKey = 'name' | 'cases' | 'deaths';
type SortOrder = 'asc' | 'desc';

export function CountryTable({ countries }: CountryTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('cases');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [searchTerm, setSearchTerm] = useState('');

  const sortedAndFiltered = useMemo(() => {
    let sorted = [...countries];

    if (searchTerm) {
      sorted = sorted.filter((c) =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    sorted.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }

      const diff = (bVal as number) - (aVal as number);
      return sortOrder === 'asc' ? -diff : diff;
    });

    return sorted;
  }, [countries, sortKey, sortOrder, searchTerm]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  return (
    <div className="animate-slide-in-up">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10 rounded-2xl blur-xl" />

      <div className="relative glassmorphism p-8 rounded-2xl border border-white/10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 opacity-20">
            <Globe className="w-5 h-5 text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">Cases by Country</h2>
        </div>

        {/* Search */}
        <div className="mb-8 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search countries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 pl-12 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-white/30 focus:bg-white/10"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th
                  className="px-6 py-4 text-left cursor-pointer group hover:bg-white/5 transition-colors"
                  onClick={() => handleSort('name')}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                      Country
                    </span>
                    {sortKey === 'name' && (
                      <ChevronDown
                        className={`w-4 h-4 text-blue-400 transition-transform ${
                          sortOrder === 'asc' ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </div>
                </th>
                <th
                  className="px-6 py-4 text-right cursor-pointer group hover:bg-white/5 transition-colors"
                  onClick={() => handleSort('cases')}
                >
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                      Cases
                    </span>
                    {sortKey === 'cases' && (
                      <ChevronDown
                        className={`w-4 h-4 text-red-400 transition-transform ${
                          sortOrder === 'asc' ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </div>
                </th>
                <th
                  className="px-6 py-4 text-right cursor-pointer group hover:bg-white/5 transition-colors"
                  onClick={() => handleSort('deaths')}
                >
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                      Deaths
                    </span>
                    {sortKey === 'deaths' && (
                      <ChevronDown
                        className={`w-4 h-4 text-orange-400 transition-transform ${
                          sortOrder === 'asc' ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedAndFiltered.map((country) => (
                <tr
                  key={country.code}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors group"
                >
                  <td className="px-6 py-4 font-medium text-slate-100">
                    {country.name}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-block px-3 py-1 rounded-lg bg-red-500/10 text-red-300 font-semibold">
                      {country.cases.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-block px-3 py-1 rounded-lg bg-orange-500/10 text-orange-300 font-semibold">
                      {country.deaths.toLocaleString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-6 border-t border-white/10 text-sm text-slate-400">
          Showing <span className="text-white font-semibold">{sortedAndFiltered.length}</span> of{' '}
          <span className="text-white font-semibold">{countries.length}</span> countries
        </div>
      </div>
    </div>
  );
}
