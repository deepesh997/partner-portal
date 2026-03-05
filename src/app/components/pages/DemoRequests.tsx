import { ArrowLeft, CheckCircle, XCircle, Clock, Calendar, User, Mail, Building, Target, FileSearch } from 'lucide-react';
import { useState } from 'react';

interface DemoRequestsProps {
  isDarkMode: boolean;
  productId: string;
  productTitle: string;
  onBack: () => void;
}

interface DemoRequest {
  id: string;
  partnerName: string;
  contactPerson: string;
  email: string;
  purpose: 'understanding' | 'training' | 'customer_demo' | 'evaluation';
  audience: string;
  requestDate: string;
  preferredDate: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  notes: string;
}

export function DemoRequests({ isDarkMode, productId, productTitle, onBack }: DemoRequestsProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'approved' | 'rejected' | 'completed'>('all');

  // Mock data
  const requests: DemoRequest[] = [
    {
      id: 'DR-001',
      partnerName: 'Acme Corporation',
      contactPerson: 'John Smith',
      email: 'john.smith@acme.com',
      purpose: 'customer_demo',
      audience: 'Potential customer - Enterprise client',
      requestDate: '2024-01-15',
      preferredDate: '2024-01-20',
      status: 'pending',
      notes: 'Need demo environment for a major enterprise prospect. They are interested in seeing the full feature set.'
    },
    {
      id: 'DR-002',
      partnerName: 'TechStart Inc',
      contactPerson: 'Sarah Johnson',
      email: 'sarah.j@techstart.com',
      purpose: 'training',
      audience: 'Internal sales team (5 people)',
      requestDate: '2024-01-14',
      preferredDate: '2024-01-18',
      status: 'approved',
      notes: 'Training session for new sales team members.'
    },
    {
      id: 'DR-003',
      partnerName: 'Global Partners Ltd',
      contactPerson: 'Michael Chen',
      email: 'm.chen@globalpartners.com',
      purpose: 'understanding',
      audience: 'Product team',
      requestDate: '2024-01-13',
      preferredDate: '2024-01-17',
      status: 'completed',
      notes: 'Product team wants to explore features before pitching to clients.'
    },
    {
      id: 'DR-004',
      partnerName: 'Innovation Labs',
      contactPerson: 'Emily Davis',
      email: 'emily.d@innovationlabs.com',
      purpose: 'evaluation',
      audience: 'Technical team',
      requestDate: '2024-01-12',
      preferredDate: '2024-01-16',
      status: 'rejected',
      notes: 'Evaluation for internal use. (Rejected: Not aligned with partner tier)'
    },
    {
      id: 'DR-005',
      partnerName: 'Enterprise Solutions Co',
      contactPerson: 'Robert Wilson',
      email: 'r.wilson@esolutions.com',
      purpose: 'customer_demo',
      audience: 'Government agency prospect',
      requestDate: '2024-01-11',
      preferredDate: '2024-01-19',
      status: 'approved',
      notes: 'High-priority government sector opportunity. Need compliance features demonstrated.'
    },
  ];

  const purposeLabels = {
    understanding: 'Product Understanding',
    training: 'Training Session',
    customer_demo: 'Customer Demo',
    evaluation: 'Evaluation'
  };

  const statusBadges = {
    pending: { label: 'Pending', color: 'orange', icon: Clock },
    approved: { label: 'Approved', color: 'green', icon: CheckCircle },
    rejected: { label: 'Rejected', color: 'red', icon: XCircle },
    completed: { label: 'Completed', color: 'blue', icon: CheckCircle },
    evaluation: { label: 'Evaluation', color: 'purple', icon: FileSearch }
  };

  const filteredRequests = activeFilter === 'all' 
    ? requests 
    : requests.filter(req => req.status === activeFilter);

  const stats = [
    { label: 'Total Requests', value: requests.length, color: 'blue' },
    { label: 'Pending', value: requests.filter(r => r.status === 'pending').length, color: 'orange' },
    { label: 'Approved', value: requests.filter(r => r.status === 'approved').length, color: 'green' },
    { label: 'Completed', value: requests.filter(r => r.status === 'completed').length, color: 'purple' },
  ];

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Demo Requests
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
          <div className="flex items-center gap-2 overflow-x-auto">
            {(['all', 'pending', 'approved', 'rejected', 'completed'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  activeFilter === filter
                    ? isDarkMode
                      ? 'bg-white text-black'
                      : 'bg-black text-white'
                    : isDarkMode
                    ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {filter === 'all' ? 'All Requests' : statusBadges[filter].label}
                {filter === 'all' && ` (${requests.length})`}
                {filter !== 'all' && ` (${requests.filter(r => r.status === filter).length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Requests List */}
        <div className="space-y-4">
          {filteredRequests.length === 0 ? (
            <div className={`rounded-xl border p-12 text-center ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                No {activeFilter !== 'all' ? statusBadges[activeFilter].label.toLowerCase() : ''} demo requests found
              </p>
            </div>
          ) : (
            filteredRequests.map((request) => {
              const statusBadge = statusBadges[request.status];
              const StatusIcon = statusBadge.icon;

              return (
                <div
                  key={request.id}
                  className={`rounded-xl border p-6 ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {request.partnerName}
                        </h3>
                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                          <StatusIcon className={`w-3 h-3 ${
                            statusBadge.color === 'orange' ? 'text-orange-500' :
                            statusBadge.color === 'green' ? 'text-green-500' :
                            statusBadge.color === 'red' ? 'text-red-500' :
                            'text-blue-500'
                          }`} strokeWidth={2} />
                          {statusBadge.label}
                        </div>
                      </div>
                      <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Request ID: {request.id}
                      </div>
                    </div>
                    {request.status === 'pending' && (
                      <div className="flex items-center gap-2">
                        <button
                          className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-green-500/10 text-green-600 hover:bg-green-500/20"
                        >
                          Approve
                        </button>
                        <button
                          className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-red-500/10 text-red-600 hover:bg-red-500/20"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-start gap-3">
                      <User className={`w-4 h-4 mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                      <div>
                        <div className={`text-xs font-medium mb-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Contact Person
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {request.contactPerson}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className={`w-4 h-4 mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                      <div>
                        <div className={`text-xs font-medium mb-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Email
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {request.email}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Target className={`w-4 h-4 mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                      <div>
                        <div className={`text-xs font-medium mb-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Purpose
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {purposeLabels[request.purpose]}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Building className={`w-4 h-4 mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                      <div>
                        <div className={`text-xs font-medium mb-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Audience
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {request.audience}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Calendar className={`w-4 h-4 mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                      <div>
                        <div className={`text-xs font-medium mb-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Request Date
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {new Date(request.requestDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Calendar className={`w-4 h-4 mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                      <div>
                        <div className={`text-xs font-medium mb-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Preferred Date
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {new Date(request.preferredDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  {request.notes && (
                    <div className={`p-3 rounded-lg ${
                      isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                    }`}>
                      <div className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Notes
                      </div>
                      <div className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        {request.notes}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}