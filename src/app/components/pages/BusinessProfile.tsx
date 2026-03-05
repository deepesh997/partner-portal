import { useState } from 'react';
import { Building2, Mail, Phone, MapPin, Globe, Calendar, FileText, Award, TrendingUp, Users, Package, DollarSign, Clock, Edit, Save, X, Download, ExternalLink, Bell, BellOff, Shield, Key, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';

interface BusinessProfileProps {
  isDarkMode: boolean;
}

export function BusinessProfile({ isDarkMode }: BusinessProfileProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'agreement' | 'tier' | 'team' | 'settings'>('overview');
  const [isEditingCompany, setIsEditingCompany] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [productUpdates, setProductUpdates] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  // Mock data
  const businessData = {
    companyName: 'TechCorp Solutions Inc.',
    businessType: 'Technology Partner',
    partnerSince: '2022-03-15',
    partnerId: 'PRTN-2024-001',
    tier: 'Platinum',
    status: 'Active',
    primaryContact: {
      name: 'John Anderson',
      email: 'john.anderson@techcorp.com',
      phone: '+1 (555) 123-4567',
      role: 'Partnership Manager'
    },
    companyInfo: {
      address: '123 Business Avenue, Suite 400',
      city: 'San Francisco, CA 94105',
      country: 'United States',
      website: 'www.techcorp-solutions.com',
      taxId: '12-3456789',
      employees: '50-200'
    },
    metrics: {
      totalDeals: 47,
      activeProducts: 12,
      revenue: '$2.4M',
      satisfaction: '98%'
    }
  };

  const agreementData = {
    agreementNumber: 'AGR-2022-0315',
    signedDate: '2022-03-15',
    effectiveDate: '2022-04-01',
    expiryDate: '2025-03-31',
    status: 'Active',
    type: 'Master Partnership Agreement',
    terms: [
      'Revenue sharing at 30% commission',
      'Quarterly performance reviews',
      'Minimum $100K annual commitment',
      'Access to all product tiers',
      'Dedicated account manager',
      'Priority support access'
    ],
    documents: [
      { name: 'Master Partnership Agreement', date: '2022-03-15', size: '2.4 MB' },
      { name: 'Amendment #1 - Tier Upgrade', date: '2023-06-20', size: '856 KB' },
      { name: 'NDA Document', date: '2022-03-15', size: '1.2 MB' }
    ]
  };

  const tierBenefits = {
    current: 'Platinum',
    benefits: [
      { feature: 'Product Access', value: 'All Products + Early Access' },
      { feature: 'Commission Rate', value: '30%' },
      { feature: 'Account Manager', value: 'Dedicated' },
      { feature: 'Support Priority', value: 'Priority 24/7' },
      { feature: 'Training Credits', value: '$10,000/year' },
      { feature: 'Marketing Co-op', value: '$25,000/year' },
      { feature: 'Deal Registration', value: 'Unlimited' },
      { feature: 'API Access', value: 'Full Access' }
    ],
    nextTier: 'Diamond',
    requirements: [
      { metric: 'Annual Revenue', current: '$2.4M', required: '$5M', progress: 48 },
      { metric: 'Active Products', current: '12', required: '20', progress: 60 },
      { metric: 'Customer Satisfaction', current: '98%', required: '95%', progress: 100 },
      { metric: 'Certified Staff', current: '8', required: '15', progress: 53 }
    ]
  };

  const teamMembers = [
    { id: 1, name: 'John Anderson', email: 'john.anderson@techcorp.com', role: 'Partnership Manager', status: 'Active', lastActive: '2 hours ago' },
    { id: 2, name: 'Sarah Miller', email: 'sarah.miller@techcorp.com', role: 'Sales Director', status: 'Active', lastActive: '1 day ago' },
    { id: 3, name: 'Michael Chen', email: 'michael.chen@techcorp.com', role: 'Technical Lead', status: 'Active', lastActive: '3 hours ago' },
    { id: 4, name: 'Emily Davis', email: 'emily.davis@techcorp.com', role: 'Account Executive', status: 'Active', lastActive: '5 hours ago' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Building2 },
    { id: 'agreement', label: 'Agreement', icon: FileText },
    { id: 'tier', label: 'Partnership Tier', icon: Award },
    { id: 'team', label: 'Team Members', icon: Users },
    { id: 'settings', label: 'Settings', icon: Shield }
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className={`rounded-xl border p-6 mb-6 ${
          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-4">
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
              }`}>
                <Building2 className={`w-8 h-8 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
              </div>
              <div>
                <h1 className={`text-2xl font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {businessData.companyName}
                </h1>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${
                    isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                  }`}>
                    <Award className="w-3 h-3 text-purple-600" strokeWidth={2} />
                    {businessData.tier} Partner
                  </span>
                  <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${
                    isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                  }`}>
                    <CheckCircle className="w-3 h-3 text-green-600" strokeWidth={2} />
                    {businessData.status}
                  </span>
                  <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Partner ID: {businessData.partnerId}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode
                  ? 'bg-white text-black hover:bg-neutral-200'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}>
                <Download className="w-4 h-4" strokeWidth={1.5} />
                Export Profile
              </button>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-4 gap-4">
            <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'}`}>
              <div className="flex items-center gap-2 mb-2">
                <Package className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Total Deals</span>
              </div>
              <p className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {businessData.metrics.totalDeals}
              </p>
            </div>
            <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'}`}>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Active Products</span>
              </div>
              <p className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {businessData.metrics.activeProducts}
              </p>
            </div>
            <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'}`}>
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Total Revenue</span>
              </div>
              <p className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {businessData.metrics.revenue}
              </p>
            </div>
            <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'}`}>
              <div className="flex items-center gap-2 mb-2">
                <Award className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Satisfaction</span>
              </div>
              <p className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {businessData.metrics.satisfaction}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className={`flex gap-2 mb-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors relative ${
                  activeTab === tab.id
                    ? isDarkMode
                      ? 'text-white'
                      : 'text-slate-900'
                    : isDarkMode
                    ? 'text-neutral-500 hover:text-neutral-300'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
                {tab.label}
                {activeTab === tab.id && (
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-2 gap-6">
            {/* Primary Contact */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Primary Contact
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Users className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                  <div>
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {businessData.primaryContact.name}
                    </p>
                    <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      {businessData.primaryContact.role}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    {businessData.primaryContact.email}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    {businessData.primaryContact.phone}
                  </span>
                </div>
              </div>
            </div>

            {/* Company Information */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Company Information
                </h3>
                <button className={`p-2 rounded-lg transition-all ${
                  isDarkMode
                    ? 'hover:bg-neutral-700 text-neutral-400 hover:text-white'
                    : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                }`}>
                  <Edit className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className={`w-4 h-4 mt-0.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                  <div>
                    <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      {businessData.companyInfo.address}
                    </p>
                    <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      {businessData.companyInfo.city}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    {businessData.companyInfo.website}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Partner since {new Date(businessData.partnerSince).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'agreement' && (
          <div className="space-y-6">
            {/* Agreement Details */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Agreement Details
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Agreement Number</p>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {agreementData.agreementNumber}
                  </p>
                </div>
                <div>
                  <p className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Agreement Type</p>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {agreementData.type}
                  </p>
                </div>
                <div>
                  <p className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Signed Date</p>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {new Date(agreementData.signedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
                <div>
                  <p className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Expiry Date</p>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {new Date(agreementData.expiryDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
              </div>

              <div className={`mt-6 pt-6 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                <h4 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Key Terms
                </h4>
                <ul className="space-y-2">
                  {agreementData.terms.map((term, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-0.5 text-green-600" strokeWidth={2} />
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        {term}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Documents */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Agreement Documents
              </h3>
              <div className="space-y-3">
                {agreementData.documents.map((doc, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 rounded-lg ${
                    isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                  }`}>
                    <div className="flex items-center gap-3">
                      <FileText className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                      <div>
                        <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {doc.name}
                        </p>
                        <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {doc.date} • {doc.size}
                        </p>
                      </div>
                    </div>
                    <button className={`p-2 rounded-lg transition-all ${
                      isDarkMode
                        ? 'hover:bg-neutral-600 text-neutral-400 hover:text-white'
                        : 'hover:bg-slate-200 text-slate-600 hover:text-slate-900'
                    }`}>
                      <Download className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tier' && (
          <div className="space-y-6">
            {/* Current Tier Benefits */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {tierBenefits.current} Tier Benefits
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {tierBenefits.benefits.map((benefit, index) => (
                  <div key={index} className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'}`}>
                    <p className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      {benefit.feature}
                    </p>
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {benefit.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Tier Progress */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Progress to {tierBenefits.nextTier} Tier
                </h3>
                <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${
                  isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                }`}>
                  <TrendingUp className="w-3 h-3 text-blue-600" strokeWidth={2} />
                  In Progress
                </span>
              </div>
              <div className="space-y-4">
                {tierBenefits.requirements.map((req, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {req.metric}
                      </span>
                      <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        {req.current} / {req.required}
                      </span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
                        style={{ width: `${req.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className={`rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className="p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}">
              <div className="flex items-center justify-between">
                <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Team Members
                </h3>
                <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {teamMembers.length} members
                </span>
              </div>
            </div>
            <div className="divide-y ${isDarkMode ? 'divide-neutral-700' : 'divide-slate-200'}">
              {teamMembers.map((member) => (
                <div key={member.id} className={`p-6 hover:bg-opacity-50 transition-colors ${
                  isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                      }`}>
                        <Users className={`w-6 h-6 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {member.name}
                        </p>
                        <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {member.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {member.role}
                        </p>
                        <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          Active {member.lastActive}
                        </p>
                      </div>
                      <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${
                        isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                      }`}>
                        <CheckCircle className="w-3 h-3 text-green-600" strokeWidth={2} />
                        {member.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            {/* Notification Settings */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Notification Preferences
              </h3>
              <div className="space-y-4">
                <div className={`flex items-center justify-between p-4 rounded-lg ${
                  isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                }`}>
                  <div className="flex items-center gap-3">
                    {notificationsEnabled ? (
                      <Bell className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                    ) : (
                      <BellOff className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                    )}
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Push Notifications
                      </p>
                      <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Receive notifications in the portal
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      notificationsEnabled 
                        ? 'bg-blue-600' 
                        : isDarkMode ? 'bg-neutral-600' : 'bg-slate-300'
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                      notificationsEnabled ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className={`flex items-center justify-between p-4 rounded-lg ${
                  isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                }`}>
                  <div className="flex items-center gap-3">
                    <Mail className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Email Notifications
                      </p>
                      <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Receive email updates
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setEmailNotifications(!emailNotifications)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      emailNotifications 
                        ? 'bg-blue-600' 
                        : isDarkMode ? 'bg-neutral-600' : 'bg-slate-300'
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                      emailNotifications ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className={`flex items-center justify-between p-4 rounded-lg ${
                  isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                }`}>
                  <div className="flex items-center gap-3">
                    <Package className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Product Updates
                      </p>
                      <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        New features and releases
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setProductUpdates(!productUpdates)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      productUpdates 
                        ? 'bg-blue-600' 
                        : isDarkMode ? 'bg-neutral-600' : 'bg-slate-300'
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                      productUpdates ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className={`flex items-center justify-between p-4 rounded-lg ${
                  isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                }`}>
                  <div className="flex items-center gap-3">
                    <TrendingUp className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Marketing Emails
                      </p>
                      <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Tips, best practices, and offers
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setMarketingEmails(!marketingEmails)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      marketingEmails 
                        ? 'bg-blue-600' 
                        : isDarkMode ? 'bg-neutral-600' : 'bg-slate-300'
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                      marketingEmails ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Security & Access
              </h3>
              <div className="space-y-3">
                <button className={`w-full flex items-center justify-between p-4 rounded-lg transition-colors ${
                  isDarkMode 
                    ? 'bg-neutral-700 hover:bg-neutral-600' 
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <Key className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Change Password
                    </span>
                  </div>
                  <ExternalLink className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                </button>
                <button className={`w-full flex items-center justify-between p-4 rounded-lg transition-colors ${
                  isDarkMode 
                    ? 'bg-neutral-700 hover:bg-neutral-600' 
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <Shield className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Two-Factor Authentication
                    </span>
                  </div>
                  <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${
                    isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                  }`}>
                    <CheckCircle className="w-3 h-3 text-green-600" strokeWidth={2} />
                    Enabled
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
