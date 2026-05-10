'use client';

import { useState, useMemo } from 'react';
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
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Cases by Country</h2>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search countries..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 border-b-2 border-gray-300">
              <th
                className="px-4 py-3 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center gap-2">
                  Country {sortKey === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                </div>
              </th>
              <th
                className="px-4 py-3 text-right cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort('cases')}
              >
                <div className="flex items-center justify-end gap-2">
                  Cases {sortKey === 'cases' && (sortOrder === 'asc' ? '↑' : '↓')}
                </div>
              </th>
              <th
                className="px-4 py-3 text-right cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort('deaths')}
              >
                <div className="flex items-center justify-end gap-2">
                  Deaths {sortKey === 'deaths' && (sortOrder === 'asc' ? '↑' : '↓')}
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedAndFiltered.map((country) => (
              <tr key={country.code} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{country.name}</td>
                <td className="px-4 py-3 text-right text-gray-700">
                  {country.cases.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right text-gray-700">
                  {country.deaths.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        Showing {sortedAndFiltered.length} of {countries.length} countries
      </div>
    </div>
  );
}
