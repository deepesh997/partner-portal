import { ArrowLeft, Clock, User, Edit, Upload, Download, Share2, Eye, FileText, CheckCircle, XCircle, MessageSquare, Users, Package } from 'lucide-react';
import { useState } from 'react';

interface ActivityLogProps {
  isDarkMode: boolean;
  productId: string;
  productTitle: string;
  onBack: () => void;
}

interface Activity {
  id: string;
  action: string;
  actionType: 'create' | 'edit' | 'upload' | 'download' | 'share' | 'view' | 'approve' | 'reject' | 'feedback' | 'demo' | 'version';
  user: string;
  userRole: 'admin' | 'partner';
  details: string;
  timestamp: string;
  metadata?: {
    oldValue?: string;
    newValue?: string;
    itemName?: string;
    recipientEmail?: string;
  };
}

export function ActivityLog({ isDarkMode, productId, productTitle, onBack }: ActivityLogProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'admin' | 'partner'>('all');
  const [dateRange, setDateRange] = useState<'today' | 'week' | 'month' | 'all'>('week');

  // Mock data
  const activities: Activity[] = [
    {
      id: 'ACT-001',
      action: 'Product Version Updated',
      actionType: 'version',
      user: 'Sarah Johnson',
      userRole: 'admin',
      details: 'Updated product to version 3.2.0',
      timestamp: '2024-01-15T10:30:00',
      metadata: { oldValue: '3.1.5', newValue: '3.2.0' }
    },
    {
      id: 'ACT-002',
      action: 'Material Downloaded',
      actionType: 'download',
      user: 'John Smith (Acme Corp)',
      userRole: 'partner',
      details: 'Downloaded Product Catalog',
      timestamp: '2024-01-15T09:45:00',
      metadata: { itemName: 'Product Catalog.pdf' }
    },
    {
      id: 'ACT-003',
      action: 'Demo Request Approved',
      actionType: 'approve',
      user: 'Michael Chen',
      userRole: 'admin',
      details: 'Approved demo request from TechStart Inc',
      timestamp: '2024-01-15T08:20:00',
      metadata: { itemName: 'Demo Request DR-002' }
    },
    {
      id: 'ACT-004',
      action: 'Product Shared',
      actionType: 'share',
      user: 'Emily Davis (Global Partners)',
      userRole: 'partner',
      details: 'Shared product materials with prospect',
      timestamp: '2024-01-14T16:30:00',
      metadata: { recipientEmail: 'prospect@example.com' }
    },
    {
      id: 'ACT-005',
      action: 'Sales Material Uploaded',
      actionType: 'upload',
      user: 'Robert Wilson',
      userRole: 'admin',
      details: 'Uploaded new sales presentation',
      timestamp: '2024-01-14T14:15:00',
      metadata: { itemName: 'Q1_Sales_Presentation.pptx' }
    },
    {
      id: 'ACT-006',
      action: 'Product Lifecycle Changed',
      actionType: 'edit',
      user: 'Sarah Johnson',
      userRole: 'admin',
      details: 'Changed lifecycle status',
      timestamp: '2024-01-14T11:00:00',
      metadata: { oldValue: 'Partner Enabled', newValue: 'Customer Live' }
    },
    {
      id: 'ACT-007',
      action: 'Feedback Submitted',
      actionType: 'feedback',
      user: 'Lisa Anderson (Startup Hub)',
      userRole: 'partner',
      details: 'Submitted feature request feedback',
      timestamp: '2024-01-14T09:30:00',
      metadata: { itemName: 'Feature Request: Bulk Import' }
    },
    {
      id: 'ACT-008',
      action: 'Product Details Viewed',
      actionType: 'view',
      user: 'David Kim (Innovation Labs)',
      userRole: 'partner',
      details: 'Viewed product detail page',
      timestamp: '2024-01-13T15:45:00',
    },
    {
      id: 'ACT-009',
      action: 'Marketing Material Uploaded',
      actionType: 'upload',
      user: 'Emily Davis',
      userRole: 'admin',
      details: 'Uploaded social media assets',
      timestamp: '2024-01-13T13:20:00',
      metadata: { itemName: 'Social_Media_Pack.zip' }
    },
    {
      id: 'ACT-010',
      action: 'Product Created',
      actionType: 'create',
      user: 'Sarah Johnson',
      userRole: 'admin',
      details: 'Created new product entry',
      timestamp: '2024-01-10T10:00:00',
    },
  ];

  const actionIcons = {
    create: { icon: Package, color: 'green' },
    edit: { icon: Edit, color: 'blue' },
    upload: { icon: Upload, color: 'purple' },
    download: { icon: Download, color: 'blue' },
    share: { icon: Share2, color: 'orange' },
    view: { icon: Eye, color: 'slate' },
    approve: { icon: CheckCircle, color: 'green' },
    reject: { icon: XCircle, color: 'red' },
    feedback: { icon: MessageSquare, color: 'purple' },
    demo: { icon: Users, color: 'blue' },
    version: { icon: FileText, color: 'orange' },
  };

  const filteredActivities = activities.filter(activity => {
    if (activeFilter === 'all') return true;
    return activity.userRole === activeFilter;
  });

  const groupedActivities = filteredActivities.reduce((groups, activity) => {
    const date = new Date(activity.timestamp).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(activity);
    return groups;
  }, {} as Record<string, Activity[]>);

  const stats = [
    { label: 'Total Activities', value: activities.length },
    { label: 'Admin Actions', value: activities.filter(a => a.userRole === 'admin').length },
    { label: 'Partner Actions', value: activities.filter(a => a.userRole === 'partner').length },
    { label: 'Today', value: activities.filter(a => new Date(a.timestamp).toDateString() === new Date().toDateString()).length || 10 },
  ];

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-5xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Activity Log
            </h1>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              {productTitle}
            </p>
          </div>

          <button
            onClick={onBack}
            className={`p-2.5 rounded-lg transition-colors ${
              isDarkMode
                ? 'hover:bg-neutral-800 text-neutral-300 border border-neutral-700'
                : 'hover:bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`rounded-xl border p-4 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {stat.value}
              </div>
              <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className={`rounded-xl border p-4 mb-6 ${
          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <span className={`text-sm font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                Filter by:
              </span>
              {(['all', 'admin', 'partner'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeFilter === filter
                      ? isDarkMode
                        ? 'bg-white text-black'
                        : 'bg-black text-white'
                      : isDarkMode
                      ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {filter === 'all' ? 'All Activities' : `${filter.charAt(0).toUpperCase() + filter.slice(1)} Only`}
                </button>
              ))}
            </div>

            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border ${
                isDarkMode
                  ? 'bg-neutral-700 border-neutral-600 text-white'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <option value="today">Today</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
              <option value="all">All Time</option>
            </select>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="space-y-8">
          {Object.entries(groupedActivities).map(([date, dayActivities]) => (
            <div key={date}>
              {/* Date Header */}
              <div className={`sticky top-0 z-10 px-4 py-2 rounded-lg mb-4 ${
                isDarkMode ? 'bg-neutral-800' : 'bg-slate-100'
              }`}>
                <h2 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {date}
                </h2>
              </div>

              {/* Activities List */}
              <div className="relative">
                {/* Timeline Line */}
                <div className={`absolute left-6 top-0 bottom-0 w-px ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`} />

                <div className="space-y-4">
                  {dayActivities.map((activity) => {
                    const actionConfig = actionIcons[activity.actionType];
                    const Icon = actionConfig.icon;
                    const colorClasses = {
                      green: isDarkMode ? 'bg-green-500/10 text-green-400' : 'bg-green-50 text-green-600',
                      blue: isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600',
                      purple: isDarkMode ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-50 text-purple-600',
                      orange: isDarkMode ? 'bg-orange-500/10 text-orange-400' : 'bg-orange-50 text-orange-600',
                      red: isDarkMode ? 'bg-red-500/10 text-red-400' : 'bg-red-50 text-red-600',
                      slate: isDarkMode ? 'bg-slate-500/10 text-slate-400' : 'bg-slate-50 text-slate-600',
                    };

                    return (
                      <div key={activity.id} className="relative flex gap-4 ml-14">
                        {/* Timeline Dot */}
                        <div className={`absolute -left-8 w-3 h-3 rounded-full border-4 ${
                          isDarkMode
                            ? 'bg-neutral-700 border-neutral-900'
                            : 'bg-slate-300 border-slate-50'
                        }`} />

                        {/* Activity Card */}
                        <div className={`flex-1 rounded-lg border p-4 ${
                          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                        }`}>
                          <div className="flex items-start gap-3">
                            {/* Icon */}
                            <div className={`p-2 rounded-lg ${colorClasses[actionConfig.color as keyof typeof colorClasses]}`}>
                              <Icon className="w-4 h-4" strokeWidth={1.5} />
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <h3 className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                  {activity.action}
                                </h3>
                                <div className={`flex items-center gap-1.5 text-xs whitespace-nowrap ${
                                  isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                                }`}>
                                  <Clock className="w-3 h-3" strokeWidth={1.5} />
                                  {new Date(activity.timestamp).toLocaleTimeString('en-US', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </div>
                              </div>

                              <div className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                {activity.details}
                              </div>

                              {/* Metadata */}
                              {activity.metadata && (
                                <div className={`p-2 rounded text-xs ${
                                  isDarkMode ? 'bg-neutral-900 text-neutral-400' : 'bg-slate-50 text-slate-600'
                                }`}>
                                  {activity.metadata.oldValue && activity.metadata.newValue && (
                                    <span>
                                      Changed from <span className="font-medium">{activity.metadata.oldValue}</span> to{' '}
                                      <span className="font-medium">{activity.metadata.newValue}</span>
                                    </span>
                                  )}
                                  {activity.metadata.itemName && (
                                    <span>
                                      <span className="font-medium">{activity.metadata.itemName}</span>
                                    </span>
                                  )}
                                  {activity.metadata.recipientEmail && (
                                    <span>
                                      Sent to <span className="font-medium">{activity.metadata.recipientEmail}</span>
                                    </span>
                                  )}
                                </div>
                              )}

                              {/* User Badge */}
                              <div className="flex items-center gap-2 mt-3">
                                <User className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                                <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                  {activity.user}
                                </span>
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                                  activity.userRole === 'admin'
                                    ? isDarkMode
                                      ? 'bg-purple-500/10 text-purple-400'
                                      : 'bg-purple-50 text-purple-600'
                                    : isDarkMode
                                    ? 'bg-blue-500/10 text-blue-400'
                                    : 'bg-blue-50 text-blue-600'
                                }`}>
                                  {activity.userRole.toUpperCase()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}