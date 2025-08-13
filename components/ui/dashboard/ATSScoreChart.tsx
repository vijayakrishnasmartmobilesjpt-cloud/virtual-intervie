"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ScoreDistribution {
  range: string;
  count: number;
  color: string;
}

interface ATSScoreChartProps {
  distribution: ScoreDistribution[];
}

export default function ATSScoreChart({ distribution }: ATSScoreChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>ATS Score Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {distribution.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full ${item.color} mr-3`}></div>
                <span className="text-sm font-medium text-gray-600">{item.range}</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">{item.count}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}