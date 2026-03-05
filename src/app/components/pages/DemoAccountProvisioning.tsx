import { useState } from 'react';
import { ArrowLeft, Plus, Play, Clock, Calendar, CheckCircle, AlertCircle, X, Users, Key, Trash2, RotateCcw, ExternalLink } from 'lucide-react';
import { DatePicker } from '../DatePicker';

interface DemoAccountProvisioningProps {
  isDarkMode: boolean;
  productId: string;
  productTitle: string;
  onBack: () => void;
  userRole?: 'admin' | 'partner';
}

interface DemoAccount {
  id: string;
  accountName: string;
  partner: string;
  requestedBy: string;
  purpose: string;
  status: 'active' | 'expired' | 'pending' | 'revoked';
  expiryDate: string;
  createdDate: string;
  accessUrl: string;
  username: string;
  daysRemaining: number;
  usage: {
    lastAccessed: string;
    totalLogins: number;
  };
}

export function DemoAccountProvisioning({ isDarkMode, productId, productTitle, onBack, userRole = 'admin' }: DemoAccountProvisioningProps) {
  const [showNewDemoForm, setShowNewDemoForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'expired' | 'pending' | 'revoked'>('all');
  
  // New Demo Form State
  const [newDemoPartner, setNewDemoPartner] = useState('');
  const [newDemoPurpose, setNewDemoPurpose] = useState('');
  const [newDemoExpiryDate, setNewDemoExpiryDate] = useState('');
  const [newDemoNotes, setNewDemoNotes] = useState('');

  // Mock demo accounts data
  const allDemoAccounts: DemoAccount[] = [
    {
      id: 'demo-001',
      accountName: 'Enterprise Demo',
      partner: 'Acme Corporation',
      requestedBy: 'John Smith',
      purpose: 'Sales presentation to Fortune 500 client',
      status: 'active',
      expiryDate: '2024-02-15',
      createdDate: '2024-01-05',
      accessUrl: 'https://demo.product.com/acme-001',
      username: 'demo_acme_001',
      daysRemaining: 16,
      usage: {
        lastAccessed: '2024-01-29T14:30:00',
        totalLogins: 23
      }
    },
    {
      id: 'demo-002',
      accountName: 'Partner Training Demo',
      partner: 'Global Partners Ltd',
      requestedBy: 'Emma Wilson',
      purpose: 'Internal team training and onboarding',
      status: 'active',
      expiryDate: '2024-02-28',
      createdDate: '2024-01-10',
      accessUrl: 'https://demo.product.com/global-002',
      username: 'demo_global_002',
      daysRemaining: 29,
      usage: {
        lastAccessed: '2024-01-29T09:15:00',
        totalLogins: 47
      }
    },
    {
      id: 'demo-003',
      accountName: 'Trial Demo',
      partner: 'TechStart Inc',
      requestedBy: 'Michael Brown',
      purpose: 'POC for mid-market prospect',
      status: 'expired',
      expiryDate: '2024-01-25',
      createdDate: '2023-12-25',
      accessUrl: 'https://demo.product.com/tech-003',
      username: 'demo_tech_003',
      daysRemaining: -5,
      usage: {
        lastAccessed: '2024-01-24T16:45:00',
        totalLogins: 18
      }
    },
    {
      id: 'demo-004',
      accountName: 'Evaluation Demo',
      partner: 'Innovation Labs',
      requestedBy: 'David Park',
      purpose: 'Technical evaluation for enterprise deal',
      status: 'pending',
      expiryDate: '2024-03-15',
      createdDate: '2024-01-28',
      accessUrl: '',
      username: '',
      daysRemaining: 45,
      usage: {
        lastAccessed: '',
        totalLogins: 0
      }
    },
    {
      id: 'demo-005',
      accountName: 'Workshop Demo',
      partner: 'Enterprise Solutions Co',
      requestedBy: 'Lisa Chen',
      purpose: 'Customer workshop and hands-on session',
      status: 'active',
      expiryDate: '2024-02-05',
      createdDate: '2024-01-12',
      accessUrl: 'https://demo.product.com/ent-005',
      username: 'demo_ent_005',
      daysRemaining: 6,
      usage: {
        lastAccessed: '2024-01-28T11:20:00',
        totalLogins: 34
      }
    },
    {
      id: 'demo-006',
      accountName: 'Revoked Access',
      partner: 'CloudTech Partners',
      requestedBy: 'Sophie Turner',
      purpose: 'Customer demo (deal lost)',
      status: 'revoked',
      expiryDate: '2024-02-20',
      createdDate: '2024-01-08',
      accessUrl: '',
      username: 'demo_cloud_006',
      daysRemaining: 21,
      usage: {
        lastAccessed: '2024-01-15T10:30:00',
        totalLogins: 8
      }
    },
  ];

  const filteredAccounts = filterStatus === 'all' 
    ? allDemoAccounts 
    : allDemoAccounts.filter(a => a.status === filterStatus);

  const accountStats = {
    total: allDemoAccounts.length,
    active: allDemoAccounts.filter(a => a.status === 'active').length,
    expired: allDemoAccounts.filter(a => a.status === 'expired').length,
    pending: allDemoAccounts.filter(a => a.status === 'pending').length,
    expiringSoon: allDemoAccounts.filter(a => a.status === 'active' && a.daysRemaining <= 7).length,
  };

  const handleCreateDemo = () => {
    console.log('Creating demo account:', {
      partner: newDemoPartner,
      purpose: newDemoPurpose,
      expiryDate: newDemoExpiryDate,
      notes: newDemoNotes
    });
    setShowNewDemoForm(false);
    // Reset form
    setNewDemoPartner('');
    setNewDemoPurpose('');
    setNewDemoExpiryDate('');
    setNewDemoNotes('');
  };

  const handleExtendExpiry = (accountId: string) => {
    console.log('Extending expiry for:', accountId);
  };

  const handleRevokeAccess = (accountId: string) => {
    console.log('Revoking access for:', accountId);
  };

  const getStatusBadge = (status: DemoAccount['status']) => {
    switch (status) {
      case 'active':
        return { label: 'Active', color: 'green', icon: CheckCircle };
      case 'expired':
        return { label: 'Expired', color: 'red', icon: AlertCircle };
      case 'pending':
        return { label: 'Pending', color: 'orange', icon: Clock };
      case 'revoked':
        return { label: 'Revoked', color: 'gray', icon: X };
    }
  };

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Demo Account Provisioning
            </h1>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              {productTitle} • Manage time-bound demo accounts
            </p>
          </div>

          <div className="flex items-center gap-2">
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

            {userRole === 'admin' && (
              <button
                onClick={() => setShowNewDemoForm(true)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
                Create Demo Account
              </button>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className={`p-4 rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {accountStats.total}
            </div>
            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Total Accounts
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className="text-2xl font-semibold mb-1 text-green-500">
              {accountStats.active}
            </div>
            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Active
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className="text-2xl font-semibold mb-1 text-orange-500">
              {accountStats.expiringSoon}
            </div>
            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Expiring Soon
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className="text-2xl font-semibold mb-1 text-red-500">
              {accountStats.expired}
            </div>
            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Expired
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className="text-2xl font-semibold mb-1 text-blue-500">
              {accountStats.pending}
            </div>
            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Pending
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-6">
          <span className={`text-sm font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
            Filter:
          </span>
          {['all', 'active', 'expired', 'pending', 'revoked'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status as any)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                filterStatus === status
                  ? isDarkMode
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                  : isDarkMode
                  ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-neutral-700'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Demo Accounts List */}
        <div className="space-y-4">
          {filteredAccounts.map((account) => {
            const statusBadge = getStatusBadge(account.status);
            const StatusIcon = statusBadge.icon;
            const isExpiringSoon = account.status === 'active' && account.daysRemaining <= 7;

            return (
              <div
                key={account.id}
                className={`p-6 rounded-xl border ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {account.accountName}
                      </h3>
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                        <StatusIcon className={`w-3 h-3 ${
                          statusBadge.color === 'green' ? 'text-green-500' :
                          statusBadge.color === 'red' ? 'text-red-500' :
                          statusBadge.color === 'orange' ? 'text-orange-500' :
                          'text-gray-500'
                        }`} strokeWidth={2} />
                        {statusBadge.label}
                      </div>
                      {isExpiringSoon && (
                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                          <Clock className="w-3 h-3 text-orange-500" strokeWidth={2} />
                          Expiring Soon
                        </div>
                      )}
                    </div>
                    <div className={`flex items-center gap-4 text-sm mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {account.partner}
                      </div>
                      <span>•</span>
                      <span>Requested by {account.requestedBy}</span>
                    </div>
                    <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      <strong>Purpose:</strong> {account.purpose}
                    </p>
                  </div>
                </div>

                {/* Account Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                    <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      Created
                    </div>
                    <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {new Date(account.createdDate).toLocaleDateString()}
                    </div>
                  </div>

                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                    <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      Expires
                    </div>
                    <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {new Date(account.expiryDate).toLocaleDateString()}
                    </div>
                  </div>

                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                    <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      Last Accessed
                    </div>
                    <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {account.usage.lastAccessed ? new Date(account.usage.lastAccessed).toLocaleDateString() : 'Never'}
                    </div>
                  </div>

                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                    <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      Total Logins
                    </div>
                    <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {account.usage.totalLogins}
                    </div>
                  </div>
                </div>

                {/* Credentials (Active accounts only) */}
                {account.status === 'active' && (
                  <div className={`p-4 rounded-lg mb-4 ${isDarkMode ? 'bg-neutral-900 border border-neutral-700' : 'bg-slate-50 border border-slate-200'}`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Access URL
                        </div>
                        <div className={`flex items-center gap-2 text-sm font-mono ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                          {account.accessUrl}
                          <button className="p-1 rounded hover:bg-blue-500/10">
                            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                      <div>
                        <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Username
                        </div>
                        <div className={`text-sm font-mono ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {account.username}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {account.status === 'active' && (
                    <>
                      <button
                        onClick={() => handleExtendExpiry(account.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-neutral-900 text-neutral-300 hover:bg-neutral-700 border border-neutral-700'
                            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                        }`}
                      >
                        <Calendar className="w-4 h-4" strokeWidth={1.5} />
                        Extend Expiry
                      </button>
                      <button
                        onClick={() => handleRevokeAccess(account.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20'
                            : 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                        }`}
                      >
                        <X className="w-4 h-4" strokeWidth={1.5} />
                        Revoke Access
                      </button>
                    </>
                  )}
                  {account.status === 'expired' && (
                    <button
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isDarkMode
                          ? 'bg-white text-black hover:bg-neutral-200'
                          : 'bg-black text-white hover:bg-gray-800'
                      }`}
                    >
                      <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
                      Renew Account
                    </button>
                  )}
                  {account.status === 'pending' && userRole === 'admin' && (
                    <>
                      <button
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-white text-black hover:bg-neutral-200'
                            : 'bg-black text-white hover:bg-gray-800'
                        }`}
                      >
                        <CheckCircle className="w-4 h-4" strokeWidth={1.5} />
                        Approve & Provision
                      </button>
                      <button
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-neutral-900 text-neutral-300 hover:bg-neutral-700 border border-neutral-700'
                            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                        }`}
                      >
                        <X className="w-4 h-4" strokeWidth={1.5} />
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Create New Demo Account Modal */}
      {showNewDemoForm && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowNewDemoForm(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Create New Demo Account
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Provision a time-bound demo environment
                </p>
              </div>
              <button
                onClick={() => setShowNewDemoForm(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-700 text-neutral-300'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Partner Selection */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Partner / Customer *
                </label>
                <input
                  type="text"
                  value={newDemoPartner}
                  onChange={(e) => setNewDemoPartner(e.target.value)}
                  placeholder="Enter partner or customer name"
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              {/* Purpose */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Purpose / Use Case *
                </label>
                <textarea
                  value={newDemoPurpose}
                  onChange={(e) => setNewDemoPurpose(e.target.value)}
                  placeholder="Describe the purpose for this demo account..."
                  rows={3}
                  className={`w-full px-3 py-2 rounded-lg border text-sm resize-none ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              {/* Expiry Date */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Expiry Date *
                </label>
                <DatePicker
                  isDarkMode={isDarkMode}
                  value={newDemoExpiryDate}
                  onChange={setNewDemoExpiryDate}
                  placeholder="Select expiry date"
                />
              </div>

              {/* Notes */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Additional Notes
                </label>
                <textarea
                  value={newDemoNotes}
                  onChange={(e) => setNewDemoNotes(e.target.value)}
                  placeholder="Any additional information..."
                  rows={2}
                  className={`w-full px-3 py-2 rounded-lg border text-sm resize-none ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => setShowNewDemoForm(false)}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateDemo}
                  disabled={!newDemoPartner || !newDemoPurpose || !newDemoExpiryDate}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    !newDemoPartner || !newDemoPurpose || !newDemoExpiryDate
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  Create Demo Account
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}