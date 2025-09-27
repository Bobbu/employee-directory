import { Employee } from '@/lib/types';
import { Mail, Phone, MapPin, Calendar, Clock, FileText, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  getEmployeeLocalTime,
  getTimezoneInfo,
  isBusinessHours,
  getTimeDifference,
  getEmployeeDayOfWeek
} from '@/lib/timezoneUtils';

interface EmployeeCardProps {
  employee: Employee;
}

export default function EmployeeCard({ employee }: EmployeeCardProps) {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [timeDiff, setTimeDiff] = useState<string>('');
  const [dayOfWeek, setDayOfWeek] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(getEmployeeLocalTime(employee.location.timezone));
      setTimeDiff(getTimeDifference(employee.location.timezone));
      setDayOfWeek(getEmployeeDayOfWeek(employee.location.timezone));
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [employee.location.timezone]);

  const timezoneInfo = getTimezoneInfo(employee.location.timezone);
  const inBusinessHours = isBusinessHours(employee.location.timezone);
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
      <div className="flex items-start space-x-4">
        <img
          src={employee.avatar}
          alt={employee.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{employee.name}</h3>
              <p className="text-sm text-gray-600">{employee.position}</p>
              <p className="text-xs text-gray-500 mt-1">{employee.department}</p>
            </div>
            <div className="flex items-center space-x-1">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: timezoneInfo.color }}
                title={`${timezoneInfo.abbreviation} - ${timezoneInfo.offset}`}
              />
              <div
                className={`w-2 h-2 rounded-full ${
                  inBusinessHours ? 'bg-green-500' : 'bg-gray-300'
                }`}
                title={inBusinessHours ? 'Likely available' : 'Outside business hours'}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center text-sm text-gray-600">
          <Mail className="w-4 h-4 mr-2 text-gray-400" />
          <a href={`mailto:${employee.email}`} className="hover:text-blue-600">
            {employee.email}
          </a>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <Phone className="w-4 h-4 mr-2 text-gray-400" />
          <a href={`tel:${employee.phone}`} className="hover:text-blue-600">
            {employee.phone}
          </a>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="w-4 h-4 mr-2 text-gray-400" />
          <span>
            {employee.location.city}
            {employee.location.state && `, ${employee.location.state}`}, {employee.location.country}
          </span>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 mr-2 text-gray-400" />
          <span>Joined {new Date(employee.startDate).toLocaleDateString()}</span>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <Clock className="w-4 h-4 mr-2 text-gray-400" />
          <div className="flex items-center space-x-2">
            <span className="font-medium">{currentTime}</span>
            <span className="text-xs text-gray-500">
              {dayOfWeek} {timezoneInfo.abbreviation}
            </span>
            {timeDiff !== 'Same time' && (
              <span className="text-xs bg-gray-100 px-1 py-0.5 rounded">
                {timeDiff}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bio section */}
      {employee.bio.short && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600 italic">{employee.bio.short}</p>
        </div>
      )}

      {/* Social links and resume */}
      <div className="mt-4 flex items-center space-x-3">
        {employee.socials.linkedIn && (
          <a
            href={employee.socials.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-600 transition-colors"
            title="LinkedIn"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        )}
        {employee.socials.x && (
          <a
            href={employee.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-900 transition-colors"
            title="X (Twitter)"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
        )}
        {employee.socials.facebook && (
          <a
            href={employee.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-500 transition-colors"
            title="Facebook"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
        )}
        {employee.bio.resume && (
          <a
            href={employee.bio.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-green-600 transition-colors ml-auto"
            title="Resume/CV"
          >
            <FileText className="w-4 h-4" />
          </a>
        )}
      </div>

      {/* Interests */}
      {employee.bio.interests && (
        <div className="mt-3 flex items-start">
          <Heart className="w-3 h-3 mr-1.5 text-gray-400 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-gray-500 leading-relaxed">{employee.bio.interests}</p>
        </div>
      )}
    </div>
  );
}