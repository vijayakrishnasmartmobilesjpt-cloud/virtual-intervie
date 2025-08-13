"use client";

import React from 'react';
import { X, Home, Users, Calendar, FileText, BarChart3, Settings } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  { name: "Dashboard", icon: Home, active: true },
  { name: "Candidates", icon: Users, active: false },
  { name: "Interviews", icon: Calendar, active: false },
  { name: "ATS Reports", icon: FileText, active: false },
  { name: "Analytics", icon: BarChart3, active: false },
  { name: "Settings", icon: Settings, active: false }
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <div className={`${isOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform lg:translate-x-0 lg:static lg:inset-0 transition-transform duration-300 ease-in-out`}>
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 lg:hidden">
        <span className="text-xl font-semibold text-gray-900">Menu</span>
        <button
          onClick={onClose}
          className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <nav className="mt-16 lg:mt-5 px-2">
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href="#"
                className={`${
                  item.active
                    ? 'bg-blue-50 border-r-4 border-blue-500 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                } group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-200`}
              >
                <Icon className={`${item.active ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'} mr-3 flex-shrink-0 h-6 w-6 transition-colors duration-200`} />
                {item.name}
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}