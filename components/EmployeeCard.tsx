import { Employee } from '@/lib/types';
import { Mail, Phone, MapPin, Calendar, Clock } from 'lucide-react';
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
    </div>
  );
}