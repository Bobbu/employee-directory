'use client';

import dynamic from 'next/dynamic';
import { Employee } from '@/lib/types';
import { MapPin, Loader2 } from 'lucide-react';

interface EmployeeMapProps {
  employees: Employee[];
}

const DynamicMap = dynamic<EmployeeMapProps>(
  () => import('@/components/LeafletMap'),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center h-full bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Loading Map</h3>
          </div>
          <p className="text-gray-600 text-center">
            Preparing interactive map with employee locations...
          </p>
        </div>
      </div>
    ),
  }
);

export default function EmployeeMap({ employees }: EmployeeMapProps) {
  return <DynamicMap employees={employees} />;
}