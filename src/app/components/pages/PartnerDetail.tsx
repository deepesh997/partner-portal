import { useState } from 'react';
import { Building2, ArrowLeft, Shield, FileText, Users, Briefcase, Package, TrendingUp, Target, DollarSign, Calendar, MapPin, Mail, Phone, Globe, Clock, CheckCircle, AlertCircle, ChevronRight, BarChart3, Activity } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface PartnerDetailProps {
  isDarkMode: boolean;
  partnerId: string;
  onBack: () => void;
}

export function PartnerDetail({ isDarkMode, partnerId, onBack }: PartnerDetailProps) {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'business' | 'team' | 'projects' | 'leads' | 'agreements'>('overview');

  // Mock partner data - in real app, fetch based on partnerId
  const partner = {
    id: partnerId,
    companyName: 'Acme Corporation',
    contactPerson: 'John Smith',
    email: 'john.smith@acme.com',
    phone: '+1 (555) 123-4567',
    website: 'www.acmecorp.com',
    country: 'United States',
    region: 'North America',
    tier: 'Platinum',
    status: 'active',
    joinedDate: '2023-06-15',
    contractStart: '2023-06-15',
    contractEnd: '2025-06-15',
    revenue: 650000,
    deals: 68,
    activePartners: 15,
    products: ['CRM Pro', 'Sales Pipeline', 'Marketing Suite', 'Analytics Dashboard', 'API Access'],
    teamMembers: [
      { id: '1', name: 'John Smith', role: 'Partner Lead', email: 'john.smith@acme.com', status: 'active' },
      { id: '2', name: 'Sarah Williams', role: 'Sales Manager', email: 'sarah.w@acme.com', status: 'active' },
      { id: '3', name: 'Mike Johnson', role: 'Technical Lead', email: 'mike.j@acme.com', status: 'active' },
      { id: '4', name: 'Emily Davis', role: 'Account Manager', email: 'emily.d@acme.com', status: 'active' },
    ],
    leads: [
      { id: 'L-001', company: 'TechStart Inc', value: 45000, stage: 'Proposal', probability: 65, owner: 'John Smith', lastActivity: '2 hours ago' },
      { id: 'L-002', company: 'Digital Solutions', value: 32000, stage: 'Negotiation', probability: 80, owner: 'Sarah Williams', lastActivity: '5 hours ago' },
      { id: 'L-003', company: 'CloudFirst Ltd', value: 58000, stage: 'Discovery', probability: 40, owner: 'Mike Johnson', lastActivity: '1 day ago' },
    ],
    recentDeals: [
      { id: 'D-001', company: 'Innovation Labs', value: 52000, closedDate: '2024-01-10', product: 'CRM Pro' },
      { id: 'D-002', company: 'Future Systems', value: 38000, closedDate: '2024-01-05', product: 'Sales Pipeline' },
      { id: 'D-003', company: 'Digital Dynamics', value: 41000, closedDate: '2023-12-28', product: 'Marketing Suite' },
    ],
    projects: [
      { id: 'PR-001', name: 'Enterprise Migration', client: 'GlobalTech', status: 'In Progress', completion: 65, team: 4 },
      { id: 'PR-002', name: 'CRM Implementation', client: 'DataCorp', status: 'Planning', completion: 20, team: 3 },
      { id: 'PR-003', name: 'System Integration', client: 'TechVision', status: 'Completed', completion: 100, team: 5 },
    ]
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Platinum': return 'bg-slate-400';
      case 'Gold': return 'bg-yellow-500';
      case 'Silver': return 'bg-slate-300';
      default: return 'bg-blue-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600';
      case 'inactive': return 'text-slate-500';
      default: return 'text-slate-600';
    }
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Discovery': return 'bg-blue-500/10 text-blue-600 border-blue-200';
      case 'Proposal': return 'bg-purple-500/10 text-purple-600 border-purple-200';
      case 'Negotiation': return 'bg-orange-500/10 text-orange-600 border-orange-200';
      case 'Closed Won': return 'bg-green-500/10 text-green-600 border-green-200';
      default: return 'bg-slate-500/10 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={onBack}
            className={`flex items-center gap-2 mb-4 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              isDarkMode
                ? 'bg-neutral-800 text-neutral-300 hover:text-white'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back to Partners
          </button>

          <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'}`}>
                  <Building2 className={`w-8 h-8 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {partner.companyName}
                    </h1>
                    <div className={`px-2.5 py-0.5 rounded-full border text-xs ${
                      isDarkMode ? 'border-neutral-600 bg-neutral-800' : 'border-slate-300 bg-white'
                    }`}>
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${getTierColor(partner.tier)}`} />
                        <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                          {partner.tier} Partner
                        </span>
                      </div>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      partner.status === 'active'
                        ? 'bg-green-500/10 text-green-600'
                        : 'bg-slate-500/10 text-slate-600'
                    }`}>
                      <CheckCircle className="w-3 h-3" strokeWidth={2} />
                      Active
                    </span>
                  </div>
                  <div className={`flex items-center gap-4 text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                      {partner.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
                      {partner.phone}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                      {partner.country}
                    </span>
                    <span className="flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
                      {partner.website}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-4 gap-4 mt-6">
              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  Total Revenue
                </div>
                <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  ${(partner.revenue / 1000).toFixed(0)}K
                </div>
                <div className={`text-xs mt-1 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
                  +12% this quarter
                </div>
              </div>

              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  Deals Closed
                </div>
                <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {partner.deals}
                </div>
                <div className={`text-xs mt-1 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                  +8% vs last quarter
                </div>
              </div>

              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  Active Partners
                </div>
                <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {partner.activePartners}
                </div>
                <div className={`text-xs mt-1 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                  +3 this quarter
                </div>
              </div>

              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  Member Since
                </div>
                <div className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {new Date(partner.joinedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </div>
                <div className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  {Math.floor((Date.now() - new Date(partner.joinedDate).getTime()) / (1000 * 60 * 60 * 24 * 30))} months
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className={`border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSelectedTab('overview')}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'overview'
                    ? isDarkMode
                      ? 'border-white text-white'
                      : 'border-black text-black'
                    : isDarkMode
                    ? 'border-transparent text-neutral-400 hover:text-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Activity className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Overview
              </button>
              <button
                onClick={() => setSelectedTab('business')}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'business'
                    ? isDarkMode
                      ? 'border-white text-white'
                      : 'border-black text-black'
                    : isDarkMode
                    ? 'border-transparent text-neutral-400 hover:text-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Briefcase className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Business Info
              </button>
              <button
                onClick={() => setSelectedTab('team')}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'team'
                    ? isDarkMode
                      ? 'border-white text-white'
                      : 'border-black text-black'
                    : isDarkMode
                    ? 'border-transparent text-neutral-400 hover:text-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Users className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Team
              </button>
              <button
                onClick={() => setSelectedTab('projects')}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'projects'
                    ? isDarkMode
                      ? 'border-white text-white'
                      : 'border-black text-black'
                    : isDarkMode
                    ? 'border-transparent text-neutral-400 hover:text-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Package className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Projects
              </button>
              <button
                onClick={() => setSelectedTab('leads')}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'leads'
                    ? isDarkMode
                      ? 'border-white text-white'
                      : 'border-black text-black'
                    : isDarkMode
                    ? 'border-transparent text-neutral-400 hover:text-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Target className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Leads & Pipeline
              </button>
              <button
                onClick={() => setSelectedTab('agreements')}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'agreements'
                    ? isDarkMode
                      ? 'border-white text-white'
                      : 'border-black text-black'
                    : isDarkMode
                    ? 'border-transparent text-neutral-400 hover:text-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Agreements
              </button>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Overview Tab */}
          {selectedTab === 'overview' && (
            <>
              {/* Revenue Chart */}
              <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Revenue Trend (Last 6 Months)
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart
                    data={[
                      { month: 'Jul', revenue: Math.floor(partner.revenue * 0.65 / 1000) },
                      { month: 'Aug', revenue: Math.floor(partner.revenue * 0.72 / 1000) },
                      { month: 'Sep', revenue: Math.floor(partner.revenue * 0.78 / 1000) },
                      { month: 'Oct', revenue: Math.floor(partner.revenue * 0.85 / 1000) },
                      { month: 'Nov', revenue: Math.floor(partner.revenue * 0.92 / 1000) },
                      { month: 'Dec', revenue: Math.floor(partner.revenue / 1000) },
                    ]}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid 
                      strokeDasharray="3 3" 
                      stroke={isDarkMode ? '#404040' : '#e2e8f0'}
                      vertical={false}
                    />
                    <XAxis 
                      dataKey="month" 
                      stroke={isDarkMode ? '#a3a3a3' : '#64748b'}
                      tick={{ fill: isDarkMode ? '#a3a3a3' : '#64748b', fontSize: 12 }}
                      axisLine={{ stroke: isDarkMode ? '#404040' : '#e2e8f0' }}
                    />
                    <YAxis 
                      stroke={isDarkMode ? '#a3a3a3' : '#64748b'}
                      tick={{ fill: isDarkMode ? '#a3a3a3' : '#64748b', fontSize: 12 }}
                      axisLine={{ stroke: isDarkMode ? '#404040' : '#e2e8f0' }}
                      tickFormatter={(value) => `$${value}K`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: isDarkMode ? '#262626' : '#ffffff',
                        border: `1px solid ${isDarkMode ? '#404040' : '#e2e8f0'}`,
                        borderRadius: '8px',
                        color: isDarkMode ? '#ffffff' : '#0f172a'
                      }}
                      formatter={(value: number) => [`$${value}K`, 'Revenue']}
                      labelStyle={{ color: isDarkMode ? '#a3a3a3' : '#64748b' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      fill="url(#colorRevenue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Recent Deals */}
              <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Recent Closed Deals
                </h3>
                <div className="space-y-3">
                  {partner.recentDeals.map((deal) => (
                    <div
                      key={deal.id}
                      className={`p-4 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {deal.company}
                          </div>
                          <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            {deal.product} • Closed {new Date(deal.closedDate).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-lg font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
                            ${(deal.value / 1000).toFixed(0)}K
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Business Info Tab */}
          {selectedTab === 'business' && (
            <>
              <div className="grid grid-cols-2 gap-6">
                {/* Company Details */}
                <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Company Details
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Primary Contact
                      </div>
                      <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {partner.contactPerson}
                      </div>
                    </div>
                    <div>
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Region
                      </div>
                      <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {partner.region}
                      </div>
                    </div>
                    <div>
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Website
                      </div>
                      <div className={`text-sm font-medium text-blue-500`}>
                        {partner.website}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contract Information */}
                <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Contract Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Contract Start
                      </div>
                      <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {new Date(partner.contractStart).toLocaleDateString()}
                      </div>
                    </div>
                    <div>
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Contract End
                      </div>
                      <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {new Date(partner.contractEnd).toLocaleDateString()}
                      </div>
                    </div>
                    <div>
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Partnership Tier
                      </div>
                      <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {partner.tier}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Products & Services */}
              <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Products & Services Access
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {partner.products.map((product) => (
                    <div
                      key={product}
                      className={`p-3 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}
                    >
                      <div className="flex items-center gap-2">
                        <Package className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                        <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {product}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Team Tab */}
          {selectedTab === 'team' && (
            <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
              <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Team Members
              </h3>
              <div className="space-y-3">
                {partner.teamMembers.map((member) => (
                  <div
                    key={member.id}
                    className={`p-4 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {member.name}
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {member.role} • {member.email}
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        member.status === 'active'
                          ? 'bg-green-500/10 text-green-600'
                          : 'bg-slate-500/10 text-slate-600'
                      }`}>
                        {member.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects Tab */}
          {selectedTab === 'projects' && (
            <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
              <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Active Projects
              </h3>
              <div className="space-y-4">
                {partner.projects.map((project) => (
                  <div
                    key={project.id}
                    className={`p-4 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {project.name}
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          Client: {project.client} • Team: {project.team} members
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        project.status === 'Completed'
                          ? 'bg-green-500/10 text-green-600'
                          : project.status === 'In Progress'
                          ? 'bg-blue-500/10 text-blue-600'
                          : 'bg-orange-500/10 text-orange-600'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Completion
                        </span>
                        <span className={`text-xs font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {project.completion}%
                        </span>
                      </div>
                      <div className={`w-full h-2 rounded-full ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-200'}`}>
                        <div
                          className={`h-full rounded-full ${
                            project.completion === 100 ? 'bg-green-500' : 'bg-blue-500'
                          }`}
                          style={{ width: `${project.completion}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Leads & Pipeline Tab */}
          {selectedTab === 'leads' && (
            <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
              <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Active Leads & Pipeline
              </h3>
              <div className="space-y-3">
                {partner.leads.map((lead) => (
                  <div
                    key={lead.id}
                    className={`p-4 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {lead.company}
                        </div>
                        <div className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          Owner: {lead.owner} • Last activity: {lead.lastActivity}
                        </div>
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium border ${getStageColor(lead.stage)}`}>
                          {lead.stage}
                        </span>
                      </div>
                      <div className="text-right ml-4">
                        <div className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          ${(lead.value / 1000).toFixed(0)}K
                        </div>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          {lead.probability}% probability
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className={`w-full h-1.5 rounded-full ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-200'}`}>
                        <div
                          className="h-full rounded-full bg-blue-500"
                          style={{ width: `${lead.probability}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Agreements Tab */}
          {selectedTab === 'agreements' && (
            <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
              <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Partnership Agreements
              </h3>
              <div className="space-y-3">
                <div className={`p-4 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                      <div>
                        <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          Master Partnership Agreement
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          Effective: {new Date(partner.contractStart).toLocaleDateString()} - {new Date(partner.contractEnd).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-600">
                      Active
                    </span>
                  </div>
                </div>
                
                <div className={`p-4 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Shield className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                      <div>
                        <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          Data Processing Agreement
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          Signed: {new Date(partner.joinedDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-600">
                      Signed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
