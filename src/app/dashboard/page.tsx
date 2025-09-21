'use client';

import { useEffect, useState } from 'react';
import DashboardCard from '@/components/DashboardCard';

interface DashboardData {
  totalUsers: number;
  activeProjects: number;
  completedTasks: number;
  revenue: string;
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData>({
    totalUsers: 0,
    activeProjects: 0,
    completedTasks: 0,
    revenue: '$0'
  });

  useEffect(() => {
    // Simulating API call
    const dashboardData = {
      totalUsers: 1234,
      activeProjects: 56,
      completedTasks: 892,
      revenue: '$45,678'
    };
    setData(dashboardData);
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard
          title="Total Users"
          value={data.totalUsers}
          description="Registered users in the platform"
        />
        <DashboardCard
          title="Active Projects"
          value={data.activeProjects}
          description="Currently ongoing projects"
        />
        <DashboardCard
          title="Completed Tasks"
          value={data.completedTasks}
          description="Tasks completed this month"
        />
        <DashboardCard
          title="Revenue"
          value={data.revenue}
          description="Total revenue this month"
        />
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="flex items-center justify-between py-2 border-b last:border-0">
              <div>
                <p className="font-medium text-gray-800">Activity {item}</p>
                <p className="text-sm text-gray-600">Description of activity {item}</p>
              </div>
              <span className="text-sm text-gray-500">{item} hour ago</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}