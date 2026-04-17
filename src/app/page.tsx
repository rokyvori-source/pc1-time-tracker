'use client';

import { useState } from 'react';
import ProjectList from './components/ProjectList';

const menuItems = [
  { id: 'overview', label: 'Project Overview', icon: '📋' },
  { id: 'insert',   label: 'Insert Hours',     icon: '⏱️' },
  { id: 'workers',  label: 'Worker Overview',  icon: '👷' },
  { id: 'database', label: 'Data Base',        icon: '🗄️' },
];

export default function MainApp() {
  const [activePage, setActivePage] = useState<'overview' | 'insert' | 'workers' | 'database'>('overview');

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar navigacija */}
      <div className="w-72 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold flex items-center gap-3">
            ⏱️ Time Tracker
          </h1>
        </div>

        <div className="p-4 flex-1">
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left font-medium transition-all ${
                  activePage === item.id 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Glavna vsebina */}
      <div className="flex-1 overflow-auto p-8">
        {activePage === 'overview' && <ProjectList />}
        
        {activePage === 'insert' && (
          <div className="text-center py-20">
            <h2 className="text-3xl font-semibold mb-4">Insert Hours</h2>
            <p className="text-gray-500">Vnos ur bo tukaj (priprava v teku)</p>
          </div>
        )}

        {activePage === 'workers' && (
          <div className="text-center py-20">
            <h2 className="text-3xl font-semibold mb-4">Worker Overview</h2>
            <p className="text-gray-500">Pregled ur po delavcih (priprava v teku)</p>
          </div>
        )}

        {activePage === 'database' && (
          <div className="text-center py-20">
            <h2 className="text-3xl font-semibold mb-4">Data Base</h2>
            <p className="text-gray-500">Upravljanje podatkov (priprava v teku)</p>
          </div>
        )}
      </div>
    </div>
  );
}