// Mock data for the dashboard
export const candidateStats = {
  total: 1247,
  shortlisted: 156,
  interviewed: 89,
  hired: 23
};

export const recentCandidates = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "Senior Frontend Developer",
    atsScore: 94,
    status: "shortlisted",
    appliedDate: "2025-01-10",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "Product Manager",
    atsScore: 87,
    status: "interview-scheduled",
    appliedDate: "2025-01-09",
    avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    position: "UX Designer",
    atsScore: 91,
    status: "under-review",
    appliedDate: "2025-01-08",
    avatar: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 4,
    name: "David Kim",
    position: "Data Scientist",
    atsScore: 96,
    status: "hired",
    appliedDate: "2025-01-07",
    avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 5,
    name: "Lisa Wang",
    position: "Backend Developer",
    atsScore: 89,
    status: "shortlisted",
    appliedDate: "2025-01-06",
    avatar: "https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?w=100&h=100&fit=crop&crop=face"
  }
];

export const upcomingInterviews = [
  {
    id: 1,
    candidateName: "Michael Chen",
    role: "Product Manager",
    date: "2025-01-15",
    time: "10:00 AM",
    type: "Technical Interview",
    interviewer: "Alex Thompson"
  },
  {
    id: 2,
    candidateName: "Sarah Johnson",
    role: "Senior Frontend Developer",
    date: "2025-01-15",
    time: "2:30 PM",
    type: "Final Round",
    interviewer: "Maria Garcia"
  },
  {
    id: 3,
    candidateName: "James Wilson",
    role: "DevOps Engineer",
    date: "2025-01-16",
    time: "11:00 AM",
    type: "HR Interview",
    interviewer: "Jennifer Lee"
  },
  {
    id: 4,
    candidateName: "Ana Martinez",
    role: "Marketing Manager",
    date: "2025-01-16",
    time: "3:00 PM",
    type: "Panel Interview",
    interviewer: "Multiple"
  }
];

export const atsScoreDistribution = [
  { range: "90-100", count: 45, color: "bg-green-500" },
  { range: "80-89", count: 89, color: "bg-blue-500" },
  { range: "70-79", count: 156, color: "bg-yellow-500" },
  { range: "60-69", count: 234, color: "bg-orange-500" },
  { range: "Below 60", count: 123, color: "bg-red-500" }
];