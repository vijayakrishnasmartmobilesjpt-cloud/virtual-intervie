'use client';

import React from 'react';
import { Bell, Search, Settings, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200 fixed z-30 w-full">
      <div className="px-3 py-3 lg:px-5 lg:pl-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-start">
            <button 
              id="toggleSidebarMobile" 
              aria-expanded="true" 
              aria-controls="sidebar" 
              className="lg:hidden mr-2 text-gray-600 hover:text-gray-900 cursor-pointer p-2 hover:bg-gray-100 focus:bg-gray-100 focus:ring-2 focus:ring-gray-100 rounded"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path>
              </svg>
            </button>
            <div className="text-xl font-bold flex items-center lg:ml-2.5">
              <span className="self-center whitespace-nowrap">AI Recruit Dashboard</span>
            </div>
            <form action="#" method="GET" className="hidden lg:block lg:pl-8">
              <label htmlFor="topbar-search" className="sr-only">Search</label>
              <div className="mt-1 relative lg:w-96">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="w-5 h-5 text-gray-500" />
                </div>
                <input 
                  type="text" 
                  name="search" 
                  id="topbar-search" 
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-cyan-600 focus:border-cyan-600 block w-full pl-10 p-2.5" 
                  placeholder="Search candidates, jobs..."
                />
              </div>
            </form>
          </div>
          <div className="flex items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100"
            >
              <Bell className="w-6 h-6" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 ml-2"
            >
              <Settings className="w-6 h-6" />
            </motion.button>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center ml-2 bg-gray-100 p-2 rounded-lg cursor-pointer hover:bg-gray-200"
            >
              <User className="h-6 w-6 text-gray-600" />
              <span className="text-sm text-gray-700 ml-2 hidden md:inline-block">John Doe</span>
            </motion.div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
