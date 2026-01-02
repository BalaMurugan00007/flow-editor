import React, { useEffect, useState } from 'react';
import { LineChart, UserCheck, Files, ArrowUpRight } from 'lucide-react';
import { Button } from './ui/Button';

interface Activity {
  action: string;
  form: string;
  timestamp: string;
}

const Dashboard: React.FC = () => {
  const [formCount, setFormCount] = useState<number>(0);
  const [recentActivity, setRecentActivity] = useState<Activity[]>([]);

  useEffect(() => {
    // Fetch total forms
    fetch('http://localhost:5000/questions')
      .then(res => res.json())
      .then(data => setFormCount(data.length))
      .catch(console.error);

    // Fetch recent activity
    fetch('http://localhost:5000/activity')
      .then(res => res.json())
      .then(data => setRecentActivity(data))
      .catch(console.error);
  }, []);

  const stats = [
    { label: 'Total Forms', value: formCount.toString(), icon: Files },
    { label: 'Active Users', value: '1,234', icon: UserCheck },
    { label: 'Responses', value: '5,678', icon: LineChart },
    { label: 'Conversion Rate', value: '87%', icon: ArrowUpRight },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Dashboard</h1>
        <p className="text-neutral-600">Welcome back! Here's an overview of your form building activity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-neutral-900">{stat.value}</p>
                </div>
                <div className="bg-neutral-100 p-3 rounded-lg">
                  <Icon className="text-neutral-500" size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Recent Activity</h3>
          <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-neutral-100 last:border-b-0">
                <div>
                  <p className="font-medium text-neutral-900">{activity.action}</p>
                  <p className="text-sm text-neutral-600">{activity.form}</p>
                </div>
                <span className="text-sm text-neutral-400 whitespace-nowrap">
                  {new Date(activity.timestamp).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button className="w-full" variant="primary">
              Create New Form
            </Button>
            <Button className="w-full" variant="secondary">
              View Analytics
            </Button>
            <Button className="w-full" variant="secondary">
              Manage Templates
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;