"use client";

import React from 'react';
import { Eye, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Candidate {
  id: number;
  name: string;
  position: string;
  atsScore: number;
  status: string;
  appliedDate: string;
  avatar: string;
}

interface CandidatesTableProps {
  candidates: Candidate[];
}

export default function CandidatesTable({ candidates }: CandidatesTableProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "hired": return "bg-green-100 text-green-800";
      case "shortlisted": return "bg-blue-100 text-blue-800";
      case "interview-scheduled": return "bg-purple-100 text-purple-800";
      case "under-review": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "hired": return "Hired";
      case "shortlisted": return "Shortlisted";
      case "interview-scheduled": return "Interview Scheduled";
      case "under-review": return "Under Review";
      default: return "New";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 80) return 'bg-blue-500';
    if (score >= 70) return 'bg-yellow-500';
    if (score >= 60) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Candidates</CardTitle>
        <Button variant="outline" size="sm" className="transition-colors duration-200">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          {/* Desktop Table */}
          <table className="hidden sm:table w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-2 font-medium text-gray-500">Candidate</th>
                <th className="text-left py-3 px-2 font-medium text-gray-500">Position</th>
                <th className="text-left py-3 px-2 font-medium text-gray-500">ATS Score</th>
                <th className="text-left py-3 px-2 font-medium text-gray-500">Status</th>
                <th className="text-left py-3 px-2 font-medium text-gray-500">Action</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((candidate) => (
                <tr key={candidate.id} className="border-b hover:bg-gray-50 transition-colors duration-150">
                  <td className="py-4 px-2">
                    <div className="flex items-center">
                      <img className="w-10 h-10 rounded-full" src={candidate.avatar} alt={candidate.name} />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">{candidate.name}</p>
                        <p className="text-sm text-gray-500">Applied {candidate.appliedDate}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-sm text-gray-900">{candidate.position}</td>
                  <td className="py-4 px-2">
                    <div className="flex items-center">
                      <div className="text-sm font-semibold text-gray-900">{candidate.atsScore}%</div>
                      <div className="ml-2 w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getScoreColor(candidate.atsScore)}`}
                          style={{ width: `${candidate.atsScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <Badge className={`${getStatusColor(candidate.status)} border-0`}>
                      {getStatusText(candidate.status)}
                    </Badge>
                  </td>
                  <td className="py-4 px-2">
                    <Button variant="outline" size="sm" className="hover:bg-blue-50 hover:border-blue-300 transition-colors duration-200">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile Cards */}
          <div className="sm:hidden space-y-4">
            {candidates.map((candidate) => (
              <Card key={candidate.id} className="hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <img className="w-10 h-10 rounded-full" src={candidate.avatar} alt={candidate.name} />
                      <div className="ml-3">
                        <p className="font-medium text-gray-900">{candidate.name}</p>
                        <p className="text-sm text-gray-500">{candidate.position}</p>
                      </div>
                    </div>
                    <Badge className={`${getStatusColor(candidate.status)} border-0`}>
                      {getStatusText(candidate.status)}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-sm font-medium">ATS Score: {candidate.atsScore}%</span>
                      <div className="ml-2 w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getScoreColor(candidate.atsScore)}`}
                          style={{ width: `${candidate.atsScore}%` }}
                        ></div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}