"use client";

import React from 'react';
import { Users, Eye, Calendar, User, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface StatsData {
  total: number;
  shortlisted: number;
  interviewed: number;
  hired: number;
}

interface StatsCardsProps {
  stats: StatsData;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const statsConfig = [
    {
      title: "Total Candidates",
      value: stats.total.toLocaleString(),
      icon: Users,
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      trend: "up"
    },
    {
      title: "Shortlisted",
      value: stats.shortlisted,
      icon: Eye,
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
      trend: "up"
    },
    {
      title: "Interviews Scheduled",
      value: stats.interviewed,
      icon: Calendar,
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      trend: "down"
    },
    {
      title: "Hired",
      value: stats.hired,
      icon: User,
      bgColor: "bg-yellow-100",
      iconColor: "text-yellow-600",
      trend: "up"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statsConfig.map((stat, index) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;
        const trendColor = stat.trend === "up" ? "text-green-500" : "text-red-500";

        return (
          <Card key={index} className="hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`w-8 h-8 ${stat.bgColor} rounded-full flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${stat.iconColor}`} />
                  </div>
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium text-gray-500 truncate">{stat.title}</p>
                  <div className="flex items-center">
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <TrendIcon className={`ml-2 w-4 h-4 ${trendColor}`} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}