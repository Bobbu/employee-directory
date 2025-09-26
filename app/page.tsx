'use client';

import { useState } from 'react';
import { mockEmployees } from '@/lib/mockData';
import EmployeeList from '@/components/EmployeeList';
import EmployeeMap from '@/components/EmployeeMap';
import { Map, List, Users } from 'lucide-react';

export default function Home() {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Users className="w-8 h-8 text-blue-600 mr-3" />
              <h1 className="text-xl font-semibold text-gray-900">Employee Directory</h1>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <List className="w-4 h-4 mr-2" />
                List View
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'map'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Map className="w-4 h-4 mr-2" />
                Map View
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden" style={{ height: 'calc(100vh - 128px)' }}>
        {viewMode === 'list' ? (
          <div className="overflow-auto h-full">
            <EmployeeList employees={mockEmployees} />
          </div>
        ) : (
          <div className="h-full w-full">
            <EmployeeMap employees={mockEmployees} />
          </div>
        )}
      </main>

      <footer className="bg-white border-t py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            Total Employees: {mockEmployees.length} | Locations: {
              new Set(mockEmployees.map(e => e.location.country)).size
            } countries
          </p>
        </div>
      </footer>
    </div>
  );
}