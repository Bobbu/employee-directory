'use client';

import { useState } from 'react';
import { getUniqueTimezones } from '@/lib/timezoneUtils';
import { ChevronUp, ChevronDown } from 'lucide-react';

export default function TimezoneLegend() {
  const [isExpanded, setIsExpanded] = useState(true);
  const timezones = getUniqueTimezones();

  return (
    <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg border z-[1000] max-w-xs">
      <div
        className="flex items-center justify-between p-3 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h3 className="text-sm font-semibold text-gray-900">Timezone Legend</h3>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </div>

      {isExpanded && (
        <div className="px-3 pb-3">
          <div className="space-y-2">
            {timezones.map((tz) => (
              <div key={tz.timezone} className="flex items-center space-x-3">
                <div
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{ backgroundColor: tz.color }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-gray-900 truncate">
                    {tz.abbreviation}
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {tz.offset}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="text-xs text-gray-600 space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                <span>Business hours</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-gray-300 flex-shrink-0" />
                <span>Outside hours</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}