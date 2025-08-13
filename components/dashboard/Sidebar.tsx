'use client';

import React from 'react';
import { 
  Home, 
  Users, 
  Briefcase, 
  Calendar, 
  MessageSquare, 
  Settings, 
  HelpCircle,
  LogOut
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

const menuItems = [
  { icon: Home, text: 'Dashboard', href: '/dashboard' },
  { icon: Users, text: 'Candidates', href: '/dashboard/candidates' },
  { icon: Briefcase, text: 'Jobs', href: '/dashboard/jobs' },
  { icon: Calendar, text: 'Interviews', href: '/dashboard/interviews' },
  { icon: MessageSquare, text: 'Messages', href: '/dashboard/messages' },
];

const bottomMenuItems = [
  { icon: Settings, text: 'Settings', href: '/dashboard/settings' },
  { icon: HelpCircle, text: 'Help Center', href: '/dashboard/help' },
  { icon: LogOut, text: 'Logout', href: '#', onClick: true },
];

const Sidebar = () => {
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    logout();
    router.push('/signin');
  };

  return (
    <aside className="fixed top-0 left-0 z-40 w-64 h-screen pt-14 bg-white border-r border-gray-200 transition-transform">
      <div className="h-full px-3 pb-4 overflow-y-auto bg-white">
        <div className="space-y-2 py-4">
          {menuItems.map((item) => (
            <motion.a
              key={item.text}
              href={item.href}
              className="flex items-center p-2 text-base font-normal text-gray-900 rounded-lg hover:bg-gray-100 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <item.icon className="w-6 h-6 text-gray-500 transition duration-75 group-hover:text-gray-900" />
              <span className="ml-3">{item.text}</span>
            </motion.a>
          ))}
        </div>

        <div className="pt-4 mt-4 space-y-2 border-t border-gray-200">
          {bottomMenuItems.map((item) => (
            <motion.a
              key={item.text}
              href={item.href}
              onClick={item.onClick ? handleLogout : undefined}
              className="flex items-center p-2 text-base font-normal text-gray-900 rounded-lg hover:bg-gray-100 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <item.icon className="w-6 h-6 text-gray-500 transition duration-75 group-hover:text-gray-900" />
              <span className="ml-3">{item.text}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
