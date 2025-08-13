'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MoreVertical, Star } from 'lucide-react';

const candidates = [
  {
    name: 'John Smith',
    role: 'Senior Frontend Developer',
    status: 'Interview Scheduled',
    rating: 4.5,
    date: '2025-08-15',
    avatar: 'https://ui-avatars.com/api/?name=John+Smith'
  },
  {
    name: 'Sarah Johnson',
    role: 'UX Designer',
    status: 'Assessment',
    rating: 4.8,
    date: '2025-08-14',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson'
  },
  {
    name: 'Michael Brown',
    role: 'Backend Engineer',
    status: 'New Application',
    rating: 4.2,
    date: '2025-08-13',
    avatar: 'https://ui-avatars.com/api/?name=Michael+Brown'
  },
  {
    name: 'Emily Davis',
    role: 'Product Manager',
    status: 'Shortlisted',
    rating: 4.7,
    date: '2025-08-12',
    avatar: 'https://ui-avatars.com/api/?name=Emily+Davis'
  },
  {
    name: 'David Wilson',
    role: 'DevOps Engineer',
    status: 'Technical Interview',
    rating: 4.4,
    date: '2025-08-11',
    avatar: 'https://ui-avatars.com/api/?name=David+Wilson'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Interview Scheduled':
      return 'bg-blue-100 text-blue-800';
    case 'Assessment':
      return 'bg-purple-100 text-purple-800';
    case 'New Application':
      return 'bg-green-100 text-green-800';
    case 'Shortlisted':
      return 'bg-yellow-100 text-yellow-800';
    case 'Technical Interview':
      return 'bg-cyan-100 text-cyan-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const CandidatesTable = () => {
  return (
    <div className="bg-white shadow-sm rounded-lg border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Recent Candidates</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Candidate
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rating
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {candidates.map((candidate, index) => (
              <motion.tr 
                key={candidate.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="hover:bg-gray-50"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <img className="h-10 w-10 rounded-full" src={candidate.avatar} alt="" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{candidate.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{candidate.role}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(candidate.status)}`}>
                    {candidate.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <span className="text-sm text-gray-900">{candidate.rating}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {candidate.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-gray-400 hover:text-gray-900">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CandidatesTable;
