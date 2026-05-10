'use client';

import { formatDistanceToNow } from 'date-fns';

interface HeaderProps {
  lastUpdate: string;
}

export function Header({ lastUpdate }: HeaderProps) {
  const updateTime = new Date(lastUpdate);
  const timeAgo = formatDistanceToNow(updateTime, { addSuffix: true });

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 shadow-lg">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">🦠 Hantavirus Outbreak Tracker</h1>
        <p className="text-blue-100">Real-time global hantavirus outbreak data</p>
        <div className="mt-4 flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>Last updated {timeAgo}</span>
        </div>
        <p className="text-xs text-blue-200 mt-2">
          Data source: HantaCount API | CDC & WHO official data
        </p>
      </div>
    </header>
  );
}
