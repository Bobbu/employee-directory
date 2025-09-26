import { format, formatInTimeZone } from 'date-fns-tz';
import { differenceInHours } from 'date-fns';

export interface TimezoneInfo {
  timezone: string;
  abbreviation: string;
  color: string;
  offset: string;
}

// Map of timezone regions to colors and info
export const TIMEZONE_MAP: Record<string, TimezoneInfo> = {
  // Pacific Time (UTC-8/-7)
  'America/Los_Angeles': {
    timezone: 'America/Los_Angeles',
    abbreviation: 'PST/PDT',
    color: '#3B82F6', // Blue
    offset: 'UTC-8/-7'
  },

  // Mountain Time (UTC-7/-6)
  'America/Denver': {
    timezone: 'America/Denver',
    abbreviation: 'MST/MDT',
    color: '#8B5CF6', // Purple
    offset: 'UTC-7/-6'
  },

  // Central Time (UTC-6/-5)
  'America/Chicago': {
    timezone: 'America/Chicago',
    abbreviation: 'CST/CDT',
    color: '#10B981', // Green
    offset: 'UTC-6/-5'
  },

  // Eastern Time (UTC-5/-4)
  'America/New_York': {
    timezone: 'America/New_York',
    abbreviation: 'EST/EDT',
    color: '#F59E0B', // Amber
    offset: 'UTC-5/-4'
  },

  // Mexico City (UTC-6/-5)
  'America/Mexico_City': {
    timezone: 'America/Mexico_City',
    abbreviation: 'CST/CDT',
    color: '#10B981', // Green (same as Central)
    offset: 'UTC-6/-5'
  },

  // London (UTC+0/+1)
  'Europe/London': {
    timezone: 'Europe/London',
    abbreviation: 'GMT/BST',
    color: '#EF4444', // Red
    offset: 'UTC+0/+1'
  },

  // Paris (UTC+1/+2)
  'Europe/Paris': {
    timezone: 'Europe/Paris',
    abbreviation: 'CET/CEST',
    color: '#EC4899', // Pink
    offset: 'UTC+1/+2'
  },

  // Berlin (UTC+1/+2)
  'Europe/Berlin': {
    timezone: 'Europe/Berlin',
    abbreviation: 'CET/CEST',
    color: '#EC4899', // Pink (same as Paris)
    offset: 'UTC+1/+2'
  },

  // India (UTC+5:30)
  'Asia/Kolkata': {
    timezone: 'Asia/Kolkata',
    abbreviation: 'IST',
    color: '#F97316', // Orange
    offset: 'UTC+5:30'
  },

  // Tokyo (UTC+9)
  'Asia/Tokyo': {
    timezone: 'Asia/Tokyo',
    abbreviation: 'JST',
    color: '#06B6D4', // Cyan
    offset: 'UTC+9'
  }
};

export function getTimezoneInfo(timezone: string): TimezoneInfo {
  return TIMEZONE_MAP[timezone] || {
    timezone,
    abbreviation: 'UNK',
    color: '#6B7280', // Gray for unknown
    offset: 'UTC+?'
  };
}

export function getEmployeeLocalTime(timezone: string): string {
  const now = new Date();
  return formatInTimeZone(now, timezone, 'h:mm a');
}

export function getEmployeeDate(timezone: string): string {
  const now = new Date();
  return formatInTimeZone(now, timezone, 'MMM d');
}

export function getEmployeeDayOfWeek(timezone: string): string {
  const now = new Date();
  return formatInTimeZone(now, timezone, 'EEE'); // Mon, Tue, Wed, etc.
}

export function getTimeDifference(employeeTimezone: string, viewerTimezone?: string): string {
  const now = new Date();
  const viewerTz = viewerTimezone || Intl.DateTimeFormat().resolvedOptions().timeZone;

  // Get current time in both timezones
  const employeeTime = new Date(formatInTimeZone(now, employeeTimezone, "yyyy-MM-dd'T'HH:mm:ss"));
  const viewerTime = new Date(formatInTimeZone(now, viewerTz, "yyyy-MM-dd'T'HH:mm:ss"));

  const hoursDiff = differenceInHours(employeeTime, viewerTime);

  if (hoursDiff === 0) {
    return 'Same time';
  } else if (hoursDiff > 0) {
    return `+${hoursDiff}h`;
  } else {
    return `${hoursDiff}h`;
  }
}

export function isBusinessHours(timezone: string): boolean {
  const now = new Date();
  const localTime = formatInTimeZone(now, timezone, 'H');
  const hour = parseInt(localTime, 10);
  const dayOfWeek = parseInt(formatInTimeZone(now, timezone, 'i'), 10); // ISO format: Mon=1, Fri=5

  // Business hours: 9 AM - 6 PM, Monday-Friday (1-5)
  return dayOfWeek >= 1 && dayOfWeek <= 5 && hour >= 9 && hour < 18;
}

export function getUniqueTimezones(): TimezoneInfo[] {
  const uniqueZones = new Map<string, TimezoneInfo>();

  Object.values(TIMEZONE_MAP).forEach(info => {
    // Group by offset to combine similar timezones
    const key = info.offset;
    if (!uniqueZones.has(key)) {
      uniqueZones.set(key, info);
    }
  });

  return Array.from(uniqueZones.values()).sort((a, b) => {
    // Sort by UTC offset
    const aOffset = parseOffset(a.offset);
    const bOffset = parseOffset(b.offset);
    return aOffset - bOffset;
  });
}

function parseOffset(offset: string): number {
  // Parse offset like "UTC-8/-7" or "UTC+5:30" to get base offset
  const match = offset.match(/UTC([+-]?\d+(?::\d+)?)/);
  if (!match) return 0;

  const [, offsetStr] = match;
  const [hours, minutes = '0'] = offsetStr.split(':');
  return parseInt(hours) + (parseInt(minutes) / 60) * Math.sign(parseInt(hours));
}