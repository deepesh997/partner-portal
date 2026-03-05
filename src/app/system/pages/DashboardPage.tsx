import React from 'react';
import { PageContainer } from '@/app/system/components/PageContainer';
import { PageHeader } from '@/app/system/components/PageHeader';
import { useCurrentUser } from '@/app/system/auth/hooks/useCurrentUser';
import { Package, Users, Target, Briefcase } from 'lucide-react';

export function DashboardPage() {
  const user = useCurrentUser();

  const stats = [
    { label: 'Products', value: '24', icon: Package, color: 'bg-blue-500' },
    { label: 'Partners', value: '156', icon: Users, color: 'bg-green-500' },
    { label: 'Leads', value: '89', icon: Target, color: 'bg-orange-500' },
    { label: 'Projects', value: '12', icon: Briefcase, color: 'bg-purple-500' },
  ];

  return (
    <PageContainer>
      <PageHeader
        title={`Welcome back, ${user?.firstName || 'User'}!`}
        description="Here's what's happening with your portal today."
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white dark:bg-neutral-800 rounded-xl border border-slate-200 dark:border-neutral-700 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-2xl font-semibold text-slate-900 dark:text-white mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-slate-600 dark:text-neutral-400">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* User Info Card */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-slate-200 dark:border-neutral-700 p-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Your Account
        </h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600 dark:text-neutral-400">Email:</span>
            <span className="text-slate-900 dark:text-white">{user?.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600 dark:text-neutral-400">User Type:</span>
            <span className="text-slate-900 dark:text-white capitalize">
              {user?.userType.replace('_', ' ')}
            </span>
          </div>
          {user?.companyName && (
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-neutral-400">Company:</span>
              <span className="text-slate-900 dark:text-white">{user.companyName}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-slate-600 dark:text-neutral-400">Roles:</span>
            <span className="text-slate-900 dark:text-white">
              {user?.roles.map(r => r.name).join(', ')}
            </span>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
