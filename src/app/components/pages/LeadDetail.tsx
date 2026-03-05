import React, { useState } from 'react';
import { 
  ArrowLeft, Edit, Trash2, Send, UserPlus, MoreVertical,
  Phone, Mail, MapPin, Globe, Calendar, Clock, DollarSign,
  Target, TrendingUp, Users, FileText, MessageSquare, Paperclip,
  CheckCircle2, Circle, AlertCircle, Lock, Hash, Building2,
  User, Briefcase, Star, Plus, X, ChevronRight, Eye, History,
  Video, PhoneCall, AtSign, Download, Upload, Link2, Tag,
  Bell, BellOff, Settings, Activity, CheckCheck, Clock3
} from 'lucide-react';

interface LeadDetailProps {
  isDarkMode: boolean;
  onNavigate?: (page: string) => void;
  leadId?: string;
}

export function LeadDetail({ isDarkMode, onNavigate }: LeadDetailProps) {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showAddFollower, setShowAddFollower] = useState(false);
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);

  // Sample lead data (would come from API)
  const leadData = {
    id: 'L001',
    leadNumber: 'NORTHAMERICA/0126/0001',
    name: 'Acme Corporation',
    contactPerson: 'John Smith',
    email: 'john.smith@acme.com',
    phone: '+1 (555) 123-4567',
    title: 'CTO',
    source: 'Website',
    stage: 'qualified',
    priority: 'high',
    value: 45000,
    assignedTo: {
      name: 'Sarah Johnson',
      avatar: 'SJ',
      email: 'sarah.j@rockeye.com'
    },
    region: 'North America',
    country: 'United States',
    countryCode: 'US',
    createdDate: '2024-01-10',
    lockStartDate: '2024-01-10',
    lockPeriodDays: 90,
    lockExtensionDays: 0,
    lastActivity: '2 hours ago',
    tags: ['Enterprise', 'Finance Module'],
    score: 85,
    company: {
      name: 'Acme Corporation',
      industry: 'Technology',
      size: '500-1000',
      website: 'www.acme.com',
      revenue: '$50M - $100M',
      employees: 750,
      address: '123 Tech Street, San Francisco, CA 94105',
      linkedin: 'linkedin.com/company/acme'
    },
    requirementName: 'Enterprise ERP Solution',
    productInterest: 'Financial Management, HR Suite, Supply Chain',
    description: 'Looking for a comprehensive ERP solution to replace their legacy system. Priority on financial management and HR integration. Budget approved for Q2 2026 implementation.',
    nextActivity: {
      type: 'meeting',
      title: 'Product Demo',
      date: '2026-01-20',
      time: '2:00 PM',
      duration: '60 min'
    },
    followers: [
      { id: 1, name: 'Sarah Johnson', avatar: 'SJ', role: 'Lead Owner' },
      { id: 2, name: 'Mike Davis', avatar: 'MD', role: 'Sales Manager' },
      { id: 3, name: 'Lisa Chen', avatar: 'LC', role: 'Solution Architect' }
    ],
    contacts: [
      {
        id: 1,
        name: 'John Smith',
        title: 'CTO',
        email: 'john.smith@acme.com',
        phone: '+1 (555) 123-4567',
        role: 'Decision Maker',
        isPrimary: true
      },
      {
        id: 2,
        name: 'Emily Davis',
        title: 'VP of Finance',
        email: 'emily.davis@acme.com',
        phone: '+1 (555) 123-4568',
        role: 'Influencer',
        isPrimary: false
      },
      {
        id: 3,
        name: 'Robert Wilson',
        title: 'IT Manager',
        email: 'robert.wilson@acme.com',
        phone: '+1 (555) 123-4569',
        role: 'User',
        isPrimary: false
      }
    ],
    customFields: [
      { label: 'Decision Timeline', value: 'Q2 2026' },
      { label: 'Current System', value: 'SAP ERP 6.0' },
      { label: 'Pain Points', value: 'Slow reporting, Poor UX, High maintenance costs' },
      { label: 'Competition', value: 'Oracle NetSuite, Microsoft Dynamics' }
    ]
  };

  // Calculate lead metrics
  const calculateLeadAge = (): number => {
    const created = new Date(leadData.createdDate);
    const today = new Date('2026-01-15');
    const diffTime = Math.abs(today.getTime() - created.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const calculateLockStatus = () => {
    const lockStart = new Date(leadData.lockStartDate);
    const today = new Date('2026-01-15');
    const totalLockDays = leadData.lockPeriodDays + leadData.lockExtensionDays;
    const diffTime = today.getTime() - lockStart.getTime();
    const daysPassed = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const daysRemaining = totalLockDays - daysPassed;
    
    return {
      totalDays: totalLockDays,
      daysRemaining,
      isExpired: daysRemaining < 0,
      hasExtension: leadData.lockExtensionDays > 0
    };
  };

  const getStageConfig = (stage: string) => {
    const configs: any = {
      new: { label: 'New', color: '#3b82f6' },
      contacted: { label: 'Contacted', color: '#a855f7' },
      qualified: { label: 'Qualified', color: '#22c55e' },
      proposal: { label: 'Proposal', color: '#f59e0b' },
      negotiation: { label: 'Negotiation', color: '#ec4899' },
      won: { label: 'Won', color: '#10b981' }
    };
    return configs[stage] || { label: stage, color: '#64748b' };
  };

  const stageConfig = getStageConfig(leadData.stage);
  const leadAge = calculateLeadAge();
  const lockStatus = calculateLockStatus();

  // Stage timeline
  const stageTimeline = [
    { stage: 'New', date: '2024-01-10', user: 'System', completed: true },
    { stage: 'Contacted', date: '2024-01-12', user: 'Sarah Johnson', completed: true },
    { stage: 'Qualified', date: '2024-01-15', user: 'Sarah Johnson', completed: true },
    { stage: 'Proposal', date: null, user: null, completed: false },
    { stage: 'Negotiation', date: null, user: null, completed: false },
    { stage: 'Won', date: null, user: null, completed: false }
  ];

  // Activities data
  const activities = [
    {
      id: 1,
      type: 'meeting',
      title: 'Initial Discovery Call',
      description: 'Discussed requirements and current pain points. John mentioned budget approval in Q2.',
      date: '2024-01-12',
      time: '10:00 AM',
      duration: '45 min',
      attendees: ['John Smith', 'Sarah Johnson'],
      outcome: 'Positive - Moving to qualification',
      mom: 'Key points:\n- Budget: $40-50K approved\n- Timeline: Q2 2026 implementation\n- Main pain points: Reporting, UX, Integration\n- Next steps: Product demo scheduled'
    },
    {
      id: 2,
      type: 'email',
      title: 'Follow-up Email',
      description: 'Sent follow-up email with product overview and case studies',
      date: '2024-01-13',
      time: '2:30 PM',
      from: 'Sarah Johnson',
      to: 'John Smith',
      status: 'Opened'
    },
    {
      id: 3,
      type: 'call',
      title: 'Quick Check-in Call',
      description: 'Confirmed demo date and invited additional stakeholders',
      date: '2024-01-14',
      time: '11:15 AM',
      duration: '15 min',
      outcome: 'Scheduled demo for Jan 20'
    },
    {
      id: 4,
      type: 'task',
      title: 'Prepare Product Demo',
      description: 'Customize demo for Acme focusing on Finance and HR modules',
      date: '2026-01-18',
      time: '9:00 AM',
      assignedTo: 'Lisa Chen',
      status: 'In Progress'
    },
    {
      id: 5,
      type: 'meeting',
      title: 'Product Demo',
      description: 'Comprehensive demo of Finance and HR modules',
      date: '2026-01-20',
      time: '2:00 PM',
      duration: '60 min',
      attendees: ['John Smith', 'Emily Davis', 'Robert Wilson', 'Sarah Johnson', 'Lisa Chen'],
      status: 'Scheduled'
    }
  ];

  // Notes data
  const notes = [
    {
      id: 1,
      author: 'Sarah Johnson',
      avatar: 'SJ',
      date: '2024-01-15',
      time: '3:45 PM',
      content: 'John is very impressed with our platform. He mentioned they had a bad experience with Oracle implementation at their previous company. This is a key differentiator for us.',
      isPinned: true
    },
    {
      id: 2,
      author: 'Mike Davis',
      avatar: 'MD',
      date: '2024-01-14',
      time: '10:20 AM',
      content: 'Acme is a strategic account. @SarahJohnson please ensure we provide white-glove service. I\'ve added Lisa from Solutions team to help with technical questions.',
      isPinned: false
    }
  ];

  // Documents data
  const documents = [
    {
      id: 1,
      name: 'Product Proposal - Acme Corporation.pdf',
      type: 'proposal',
      size: '2.4 MB',
      uploadedBy: 'Sarah Johnson',
      uploadedDate: '2024-01-13',
      category: 'Proposal'
    },
    {
      id: 2,
      name: 'ROI Analysis Spreadsheet.xlsx',
      type: 'spreadsheet',
      size: '856 KB',
      uploadedBy: 'Sarah Johnson',
      uploadedDate: '2024-01-14',
      category: 'Financial'
    },
    {
      id: 3,
      name: 'Customer Success Stories.pdf',
      type: 'document',
      size: '5.1 MB',
      uploadedBy: 'Sarah Johnson',
      uploadedDate: '2024-01-13',
      category: 'Marketing'
    }
  ];

  // Related leads from same company
  const relatedLeads = [
    {
      id: 'L042',
      name: 'Acme Corporation - Supply Chain Module',
      contact: 'Emily Davis',
      stage: 'negotiation',
      value: 25000,
      owner: 'Mike Davis'
    },
    {
      id: 'L028',
      name: 'Acme Corporation - Analytics Platform',
      contact: 'Robert Wilson',
      stage: 'proposal',
      value: 18000,
      owner: 'Lisa Chen'
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Eye },
    { id: 'activities', label: 'Activities', icon: Activity },
    { id: 'communication', label: 'Communication', icon: MessageSquare },
    { id: 'documents', label: 'Documents', icon: Paperclip },
    { id: 'notes', label: 'Notes', icon: FileText },
    { id: 'related', label: 'Related', icon: Link2 }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'meeting': return Video;
      case 'call': return PhoneCall;
      case 'email': return Mail;
      case 'task': return CheckCircle2;
      default: return Circle;
    }
  };

  return (
    <div className={`flex-1 h-full overflow-hidden ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      {/* Header */}
      <div className={`border-b ${isDarkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-[1600px] mx-auto px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            {/* Back Button & Title */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate && onNavigate('leads')}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-800 text-neutral-400'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h1 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {leadData.name}
                  </h1>
                  <div className="flex items-center gap-1.5">
                    <Hash className={`w-4 h-4 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`} strokeWidth={1.5} />
                    <span className={`text-sm font-mono ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      {leadData.leadNumber}
                    </span>
                  </div>
                </div>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {leadData.requirementName}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <Edit className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Edit
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <UserPlus className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Convert to Deal
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowMoreMenu(!showMoreMenu)}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? 'hover:bg-neutral-800 text-neutral-400'
                      : 'hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  <MoreVertical className="w-5 h-5" strokeWidth={1.5} />
                </button>

                {showMoreMenu && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowMoreMenu(false)}
                    />
                    <div className={`absolute right-0 top-full mt-2 w-48 rounded-lg border shadow-lg z-20 ${
                      isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}>
                      <div className="py-1">
                        <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                        }`}>
                          <Send className="w-4 h-4" strokeWidth={1.5} />
                          Send Email
                        </button>
                        <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                        }`}>
                          <Phone className="w-4 h-4" strokeWidth={1.5} />
                          Log Call
                        </button>
                        <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                        }`}>
                          <Calendar className="w-4 h-4" strokeWidth={1.5} />
                          Schedule Meeting
                        </button>
                        <div className={`my-1 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`} />
                        <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isDarkMode ? 'text-red-400 hover:bg-neutral-700' : 'text-red-600 hover:bg-slate-50'
                        }`}>
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          Delete Lead
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 border-b border-transparent">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors relative ${
                    selectedTab === tab.id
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
                  {selectedTab === tab.id && (
                    <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content Area - 2 Column Layout */}
      <div className="h-[calc(100vh-180px)] overflow-auto">
        <div className="max-w-[1600px] mx-auto px-8 py-6">
          <div className="grid grid-cols-12 gap-6">
            {/* LEFT COLUMN - Main Content */}
            <div className="col-span-8">
              {/* Overview Tab */}
              {selectedTab === 'overview' && (
                <div className="space-y-6">
                  {/* Lead Details Card */}
                  <div className={`rounded-xl border ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                      <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Lead Information
                      </h3>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Lead Source
                          </label>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {leadData.source}
                          </p>
                        </div>
                        <div>
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Created Date
                          </label>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {new Date(leadData.createdDate).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </p>
                        </div>
                        <div>
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Product Interest
                          </label>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {leadData.productInterest}
                          </p>
                        </div>
                        <div>
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Expected Value
                          </label>
                          <p className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            ${leadData.value.toLocaleString()}
                          </p>
                        </div>
                        <div className="col-span-2">
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Description
                          </label>
                          <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {leadData.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Company Details Card */}
                  <div className={`rounded-xl border ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                      <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Company Details
                      </h3>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Industry
                          </label>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {leadData.company.industry}
                          </p>
                        </div>
                        <div>
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Company Size
                          </label>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {leadData.company.size} employees
                          </p>
                        </div>
                        <div>
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Revenue
                          </label>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {leadData.company.revenue}
                          </p>
                        </div>
                        <div>
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Website
                          </label>
                          <a 
                            href={`https://${leadData.company.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-sm flex items-center gap-1 hover:underline ${
                              isDarkMode ? 'text-blue-400' : 'text-blue-600'
                            }`}
                          >
                            <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
                            {leadData.company.website}
                          </a>
                        </div>
                        <div className="col-span-2">
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Address
                          </label>
                          <p className={`text-sm flex items-start gap-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            <MapPin className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                            {leadData.company.address}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contacts Card */}
                  <div className={`rounded-xl border ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    <div className={`px-6 py-4 border-b flex items-center justify-between ${
                      isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                    }`}>
                      <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Contacts ({leadData.contacts.length})
                      </h3>
                      <button className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
                        isDarkMode
                          ? 'text-neutral-300 hover:bg-neutral-700'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}>
                        <Plus className="w-4 h-4 inline mr-1" strokeWidth={1.5} />
                        Add Contact
                      </button>
                    </div>
                    <div className="divide-y divide-slate-200 dark:divide-neutral-700">
                      {leadData.contacts.map((contact) => (
                        <div key={contact.id} className="p-6 hover:bg-slate-50 dark:hover:bg-neutral-750 transition-colors">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3 flex-1">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                                isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
                              }`}>
                                {contact.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    {contact.name}
                                  </h4>
                                  {contact.isPrimary && (
                                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                                      isDarkMode 
                                        ? 'bg-blue-500/20 text-blue-400' 
                                        : 'bg-blue-100 text-blue-700'
                                    }`}>
                                      Primary
                                    </span>
                                  )}
                                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                                    isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                                  }`}>
                                    {contact.role}
                                  </span>
                                </div>
                                <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                  {contact.title}
                                </p>
                                <div className="flex items-center gap-4">
                                  <a 
                                    href={`mailto:${contact.email}`}
                                    className={`text-xs flex items-center gap-1.5 hover:underline ${
                                      isDarkMode ? 'text-neutral-400' : 'text-slate-600'
                                    }`}
                                  >
                                    <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                                    {contact.email}
                                  </a>
                                  <a 
                                    href={`tel:${contact.phone}`}
                                    className={`text-xs flex items-center gap-1.5 hover:underline ${
                                      isDarkMode ? 'text-neutral-400' : 'text-slate-600'
                                    }`}
                                  >
                                    <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
                                    {contact.phone}
                                  </a>
                                </div>
                              </div>
                            </div>
                            <button className={`p-1.5 rounded-lg transition-colors ${
                              isDarkMode
                                ? 'hover:bg-neutral-700 text-neutral-400'
                                : 'hover:bg-slate-100 text-slate-500'
                            }`}>
                              <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Custom Fields Card */}
                  <div className={`rounded-xl border ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                      <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Custom Fields
                      </h3>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-6">
                        {leadData.customFields.map((field, index) => (
                          <div key={index}>
                            <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                              isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                            }`}>
                              {field.label}
                            </label>
                            <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                              {field.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Activities Tab */}
              {selectedTab === 'activities' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Activity Timeline
                    </h3>
                    <button
                      onClick={() => setShowAddActivity(true)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isDarkMode
                          ? 'bg-white text-black hover:bg-neutral-200'
                          : 'bg-black text-white hover:bg-gray-800'
                      }`}
                    >
                      <Plus className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                      Add Activity
                    </button>
                  </div>

                  <div className="space-y-3">
                    {activities.map((activity) => {
                      const Icon = getActivityIcon(activity.type);
                      return (
                        <div
                          key={activity.id}
                          className={`rounded-xl border p-5 ${
                            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                              activity.type === 'meeting' ? 'bg-blue-500/10 text-blue-500' :
                              activity.type === 'call' ? 'bg-green-500/10 text-green-500' :
                              activity.type === 'email' ? 'bg-purple-500/10 text-purple-500' :
                              'bg-orange-500/10 text-orange-500'
                            }`}>
                              <Icon className="w-5 h-5" strokeWidth={1.5} />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h4 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    {activity.title}
                                  </h4>
                                  <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                    {activity.description}
                                  </p>
                                </div>
                                {activity.status && (
                                  <span className={`text-[10px] font-medium px-2 py-1 rounded-full ${
                                    activity.status === 'Scheduled' ? 'bg-blue-500/10 text-blue-500' :
                                    activity.status === 'In Progress' ? 'bg-orange-500/10 text-orange-500' :
                                    activity.status === 'Opened' ? 'bg-green-500/10 text-green-500' :
                                    'bg-neutral-500/10 text-neutral-500'
                                  }`}>
                                    {activity.status}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-4 text-xs text-neutral-500">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                                  {new Date(activity.date).toLocaleDateString('en-US', { 
                                    month: 'short', 
                                    day: 'numeric',
                                    year: 'numeric'
                                  })}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                                  {activity.time}
                                </span>
                                {activity.duration && (
                                  <span>Duration: {activity.duration}</span>
                                )}
                              </div>
                              {activity.attendees && (
                                <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                                  <p className={`text-xs mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                    Attendees:
                                  </p>
                                  <div className="flex flex-wrap gap-2">
                                    {activity.attendees.map((attendee, idx) => (
                                      <span
                                        key={idx}
                                        className={`text-xs px-2 py-1 rounded-full ${
                                          isDarkMode 
                                            ? 'bg-neutral-700 text-neutral-300' 
                                            : 'bg-slate-100 text-slate-700'
                                        }`}
                                      >
                                        {attendee}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                              {activity.mom && (
                                <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                                  <p className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                    Minutes of Meeting:
                                  </p>
                                  <p className={`text-sm whitespace-pre-line ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                    {activity.mom}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Documents Tab */}
              {selectedTab === 'documents' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Documents & Files
                    </h3>
                    <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isDarkMode
                        ? 'bg-white text-black hover:bg-neutral-200'
                        : 'bg-black text-white hover:bg-gray-800'
                    }`}>
                      <Upload className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                      Upload File
                    </button>
                  </div>

                  <div className={`rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                    <div className="divide-y divide-slate-200 dark:divide-neutral-700">
                      {documents.map((doc) => (
                        <div
                          key={doc.id}
                          className="p-5 hover:bg-slate-50 dark:hover:bg-neutral-750 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                              isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                            }`}>
                              <FileText className={`w-6 h-6 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                            </div>
                            <div className="flex-1">
                              <h4 className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                {doc.name}
                              </h4>
                              <div className="flex items-center gap-3 text-xs text-neutral-500">
                                <span>{doc.size}</span>
                                <span>•</span>
                                <span>Uploaded by {doc.uploadedBy}</span>
                                <span>•</span>
                                <span>{new Date(doc.uploadedDate).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <span className={`text-[10px] font-medium px-2 py-1 rounded-full border ${
                              isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                            }`}>
                              {doc.category}
                            </span>
                            <button className={`p-2 rounded-lg transition-colors ${
                              isDarkMode
                                ? 'hover:bg-neutral-700 text-neutral-400'
                                : 'hover:bg-slate-100 text-slate-500'
                            }`}>
                              <Download className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Notes Tab */}
              {selectedTab === 'notes' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Internal Notes
                    </h3>
                    <button
                      onClick={() => setShowAddNote(true)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isDarkMode
                          ? 'bg-white text-black hover:bg-neutral-200'
                          : 'bg-black text-white hover:bg-gray-800'
                      }`}
                    >
                      <Plus className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                      Add Note
                    </button>
                  </div>

                  <div className="space-y-3">
                    {notes.map((note) => (
                      <div
                        key={note.id}
                        className={`rounded-xl border p-5 ${
                          note.isPinned 
                            ? isDarkMode 
                              ? 'bg-neutral-800 border-yellow-500/30' 
                              : 'bg-yellow-50 border-yellow-200'
                            : isDarkMode 
                            ? 'bg-neutral-800 border-neutral-700' 
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                            isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {note.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <h4 className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                  {note.author}
                                </h4>
                                <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                  {new Date(note.date).toLocaleDateString()} at {note.time}
                                </p>
                              </div>
                              {note.isPinned && (
                                <span className={`text-xs flex items-center gap-1 ${
                                  isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
                                }`}>
                                  <Star className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
                                  Pinned
                                </span>
                              )}
                            </div>
                            <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                              {note.content}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Tab */}
              {selectedTab === 'related' && (
                <div className="space-y-4">
                  <div>
                    <h3 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Related Leads from {leadData.company.name}
                    </h3>
                    <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Other opportunities with this company
                    </p>
                  </div>

                  <div className="space-y-3">
                    {relatedLeads.map((lead) => (
                      <div
                        key={lead.id}
                        className={`rounded-xl border p-5 hover:border-neutral-600 dark:hover:border-neutral-600 transition-all cursor-pointer ${
                          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-mono ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              {lead.id}
                            </span>
                          </div>
                          <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                            isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                          }`}>
                            <Circle className="w-1.5 h-1.5 inline mr-1" fill={getStageConfig(lead.stage).color} color={getStageConfig(lead.stage).color} />
                            {getStageConfig(lead.stage).label}
                          </span>
                        </div>
                        <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {lead.name}
                        </h4>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-neutral-500">
                            <span className="flex items-center gap-1">
                              <User className="w-3.5 h-3.5" strokeWidth={1.5} />
                              {lead.contact}
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-3.5 h-3.5" strokeWidth={1.5} />
                              ${lead.value.toLocaleString()}
                            </span>
                          </div>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            Owner: {lead.owner}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN - Sidebar */}
            <div className="col-span-4 space-y-6">
              {/* Quick Info Card */}
              <div className={`rounded-xl border p-5 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center gap-2 mb-4">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${
                    isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                  }`}>
                    <Circle className="w-2 h-2" fill={stageConfig.color} color={stageConfig.color} />
                    {stageConfig.label}
                  </span>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${
                    isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                  }`}>
                    <Circle className="w-2 h-2" fill="#ef4444" color="#ef4444" />
                    High Priority
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className={`text-xs font-medium uppercase tracking-wider mb-1.5 block ${
                      isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                    }`}>
                      Lead Score
                    </label>
                    <div className="flex items-center gap-3">
                      <span className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {leadData.score}
                      </span>
                      <div className="flex-1 h-2 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500"
                          style={{ width: `${leadData.score}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={`text-xs font-medium uppercase tracking-wider mb-1.5 block ${
                        isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                      }`}>
                        Value
                      </label>
                      <p className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        ${(leadData.value / 1000).toFixed(0)}K
                      </p>
                    </div>
                    <div>
                      <label className={`text-xs font-medium uppercase tracking-wider mb-1.5 block ${
                        isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                      }`}>
                        Lead Age
                      </label>
                      <p className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {leadAge} days
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Lock className={`w-3.5 h-3.5 ${lockStatus.isExpired ? 'text-red-500' : 'text-green-500'}`} strokeWidth={1.5} />
                      <label className={`text-xs font-medium uppercase tracking-wider ${
                        isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                      }`}>
                        Lock Period {lockStatus.hasExtension && '(Extended)'}
                      </label>
                    </div>
                    <p className={`text-lg font-semibold ${
                      lockStatus.isExpired 
                        ? 'text-red-500' 
                        : lockStatus.daysRemaining <= 15 
                        ? 'text-yellow-500' 
                        : isDarkMode ? 'text-green-400' : 'text-green-600'
                    }`}>
                      {lockStatus.isExpired 
                        ? `Expired ${Math.abs(lockStatus.daysRemaining)} days ago` 
                        : `${lockStatus.daysRemaining} days remaining`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stage Timeline Card */}
              <div className={`rounded-xl border ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div className={`px-5 py-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                  <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Stage Timeline
                  </h3>
                </div>
                <div className="p-5">
                  <div className="space-y-4">
                    {stageTimeline.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="relative">
                          {item.completed ? (
                            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                              <CheckCheck className="w-4 h-4 text-white" strokeWidth={2} />
                            </div>
                          ) : (
                            <div className={`w-6 h-6 rounded-full border-2 ${
                              isDarkMode ? 'border-neutral-600' : 'border-slate-300'
                            }`} />
                          )}
                          {index < stageTimeline.length - 1 && (
                            <div className={`absolute left-1/2 top-6 w-0.5 h-4 -translate-x-1/2 ${
                              item.completed 
                                ? 'bg-green-500' 
                                : isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'
                            }`} />
                          )}
                        </div>
                        <div className="flex-1 pb-2">
                          <p className={`text-sm font-medium ${
                            item.completed 
                              ? isDarkMode ? 'text-white' : 'text-slate-900'
                              : isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            {item.stage}
                          </p>
                          {item.date && (
                            <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              {new Date(item.date).toLocaleDateString()} • {item.user}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Next Activity Card */}
              {leadData.nextActivity && (
                <div className={`rounded-xl border ${
                  isDarkMode ? 'bg-blue-500/10 border-blue-500/30' : 'bg-blue-50 border-blue-200'
                }`}>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock3 className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} strokeWidth={1.5} />
                      <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-900'}`}>
                        Next Activity
                      </h3>
                    </div>
                    <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {leadData.nextActivity.title}
                    </h4>
                    <div className={`text-sm space-y-1 ${isDarkMode ? 'text-blue-300' : 'text-blue-800'}`}>
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {new Date(leadData.nextActivity.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {leadData.nextActivity.time} ({leadData.nextActivity.duration})
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Assigned To Card */}
              <div className={`rounded-xl border ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div className={`px-5 py-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                  <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Assigned To
                  </h3>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold ${
                      isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {leadData.assignedTo.avatar}
                    </div>
                    <div>
                      <p className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {leadData.assignedTo.name}
                      </p>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        {leadData.assignedTo.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Followers Card */}
              <div className={`rounded-xl border ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div className={`px-5 py-4 border-b flex items-center justify-between ${
                  isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                }`}>
                  <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Followers ({leadData.followers.length})
                  </h3>
                  <button
                    onClick={() => setShowAddFollower(true)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isDarkMode
                        ? 'hover:bg-neutral-700 text-neutral-400'
                        : 'hover:bg-slate-100 text-slate-500'
                    }`}
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
                <div className="p-5 space-y-3">
                  {leadData.followers.map((follower) => (
                    <div key={follower.id} className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                        isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {follower.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {follower.name}
                        </p>
                        <p className={`text-xs truncate ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          {follower.role}
                        </p>
                      </div>
                      <button className={`p-1 rounded transition-colors ${
                        isDarkMode
                          ? 'hover:bg-neutral-700 text-neutral-500'
                          : 'hover:bg-slate-100 text-slate-400'
                      }`}>
                        <Bell className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Company Card */}
              <div className={`rounded-xl border ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div className={`px-5 py-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                  <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Company
                  </h3>
                </div>
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                    }`}>
                      <Building2 className={`w-6 h-6 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {leadData.company.name}
                      </h4>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        {leadData.company.industry}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className={`flex items-center gap-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      <Users className="w-4 h-4" strokeWidth={1.5} />
                      <span>{leadData.company.employees} employees</span>
                    </div>
                    <div className={`flex items-center gap-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      <DollarSign className="w-4 h-4" strokeWidth={1.5} />
                      <span>{leadData.company.revenue}</span>
                    </div>
                    <a 
                      href={`https://${leadData.company.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 hover:underline ${
                        isDarkMode ? 'text-blue-400' : 'text-blue-600'
                      }`}
                    >
                      <Globe className="w-4 h-4" strokeWidth={1.5} />
                      <span>{leadData.company.website}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
