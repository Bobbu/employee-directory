'use client';

import { useEffect } from 'react';
import L from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import { Employee } from '@/lib/types';
import { getTimezoneInfo, getEmployeeLocalTime, isBusinessHours } from '@/lib/timezoneUtils';
import TimezoneLegend from './TimezoneLegend';
import 'leaflet/dist/leaflet.css';

interface LeafletMapProps {
  employees: Employee[];
}

export default function LeafletMap({ employees }: LeafletMapProps) {
  const createColoredIcon = (color: string, isAvailable: boolean) => {
    const svgIcon = `
      <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
        <path fill="${color}" stroke="#fff" stroke-width="2"
              d="M12.5 0C5.6 0 0 5.6 0 12.5S12.5 41 12.5 41 25 19.4 25 12.5 19.4 0 12.5 0z"/>
        <circle cx="12.5" cy="12.5" r="6" fill="white"/>
        <circle cx="12.5" cy="12.5" r="3" fill="${isAvailable ? '#10B981' : '#6B7280'}"/>
      </svg>
    `;

    return L.divIcon({
      html: svgIcon,
      className: 'timezone-marker',
      iconSize: [25, 41],
      iconAnchor: [12.5, 41],
      popupAnchor: [0, -41]
    });
  };

  useEffect(() => {
    // Clean up default icon setup
    const proto = L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown };
    delete proto._getIconUrl;
  }, [employees]);

  const bounds = L.latLngBounds(
    employees.map((emp) => [emp.location.coordinates.lat, emp.location.coordinates.lng])
  );

  return (
    <div style={{ height: '600px', width: '100%', position: 'relative' }}>
      <MapContainer
        bounds={bounds}
        style={{ height: '100%', width: '100%', position: 'absolute' }}
        className="z-0"
      >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {employees.map((employee) => {
        const timezoneInfo = getTimezoneInfo(employee.location.timezone);
        const inBusinessHours = isBusinessHours(employee.location.timezone);
        const localTime = getEmployeeLocalTime(employee.location.timezone);

        return (
          <Marker
            key={employee.id}
            position={[
              employee.location.coordinates.lat,
              employee.location.coordinates.lng
            ]}
            icon={createColoredIcon(timezoneInfo.color, inBusinessHours)}
          >
            <Tooltip permanent={false} direction="top" offset={[0, -10]}>
              {employee.name} - {localTime} {timezoneInfo.abbreviation}
            </Tooltip>
            <Popup>
              <div className="p-2 max-w-sm">
                <div className="flex items-center space-x-3">
                  <img
                    src={employee.avatar}
                    alt={employee.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{employee.name}</h3>
                    <p className="text-sm text-gray-600">{employee.position}</p>
                    <p className="text-xs text-gray-500">{employee.department}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {employee.location.city}, {employee.location.country}
                    </p>
                    <div className="flex items-center mt-2 space-x-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: timezoneInfo.color }}
                      />
                      <span className="text-xs text-gray-600">
                        {localTime} {timezoneInfo.abbreviation}
                      </span>
                      <div
                        className={`w-2 h-2 rounded-full ${
                          inBusinessHours ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                        title={inBusinessHours ? 'Likely available' : 'Outside business hours'}
                      />
                    </div>
                  </div>
                </div>

                {/* Bio */}
                {employee.bio.short && (
                  <p className="text-xs text-gray-600 mt-2 italic line-clamp-2">
                    {employee.bio.short}
                  </p>
                )}

                {/* Social links and contact */}
                <div className="flex items-center space-x-2 mt-2">
                  <a href={`mailto:${employee.email}`} className="text-xs text-blue-600 hover:underline">
                    Email
                  </a>
                  {employee.socials.linkedIn && (
                    <>
                      <span className="text-gray-400">•</span>
                      <a
                        href={employee.socials.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:underline"
                      >
                        LinkedIn
                      </a>
                    </>
                  )}
                  {employee.bio.resume && (
                    <>
                      <span className="text-gray-400">•</span>
                      <a
                        href={employee.bio.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:underline"
                      >
                        Resume
                      </a>
                    </>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
    <TimezoneLegend />
    </div>
  );
}