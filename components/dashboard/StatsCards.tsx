'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Briefcase, Calendar, TrendingUp } from 'lucide-react';

const stats = [
  {
    title: 'Total Candidates',
    value: '2,543',
    change: '+12.5%',
    icon: Users,
    trend: 'up',
    color: 'cyan'
  },
  {
    title: 'Active Jobs',
    value: '145',
    change: '+5.2%',
    icon: Briefcase,
    trend: 'up',
    color: 'purple'
  },
  {
    title: 'Interviews Today',
    value: '23',
    change: '-2.1%',
    icon: Calendar,
    trend: 'down',
    color: 'pink'
  },
  {
    title: 'Conversion Rate',
    value: '68%',
    change: '+8.3%',
    icon: TrendingUp,
    trend: 'up',
    color: 'emerald'
  }
];

const StatsCards = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 hover:shadow-lg transition-shadow duration-300"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`p-2 rounded-lg bg-${stat.color}-100`}>
              <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
            </div>
            <span className={`text-sm font-medium ${
              stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
            }`}>
              {stat.change}
            </span>
          </div>
          <h3 className="text-xl font-bold text-gray-900">{stat.value}</h3>
          <p className="text-gray-500 text-sm">{stat.title}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;
