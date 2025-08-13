"use client";

import React from 'react';
import { Video } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Interview {
  id: number;
  candidateName: string;
  role: string;
  date: string;
  time: string;
  type: string;
  interviewer: string;
}

interface UpcomingInterviewsProps {
  interviews: Interview[];
}

export default function UpcomingInterviews({ interviews }: UpcomingInterviewsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Interviews</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {interviews.map((interview) => (
            <div key={interview.id} className="border-l-4 border-blue-500 pl-4 py-2 hover:bg-gray-50 rounded-r transition-colors duration-200">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-gray-900">{interview.candidateName}</p>
                <Badge variant="outline" className="text-xs">{interview.type}</Badge>
              </div>
              <p className="text-sm text-gray-600 mb-2">{interview.role}</p>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  <p>{interview.date} at {interview.time}</p>
                  <p>with {interview.interviewer}</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 transition-colors duration-200">
                  <Video className="w-4 h-4 mr-1" />
                  Join
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}