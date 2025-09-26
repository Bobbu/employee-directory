'use client';

import dynamic from 'next/dynamic';
import { Employee } from '@/lib/types';

interface EmployeeMapProps {
  employees: Employee[];
}

const DynamicMap = dynamic<EmployeeMapProps>(
  () => import('@/components/LeafletMap'),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-500">Loading map...</div>
      </div>
    ),
  }
);

export default function EmployeeMap({ employees }: EmployeeMapProps) {
  return <DynamicMap employees={employees} />;
}