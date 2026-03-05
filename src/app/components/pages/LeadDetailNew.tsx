import React, { useState } from 'react';
import { 
  ArrowLeft, Edit, Trash2, Send, UserPlus, MoreVertical,
  Phone, Mail, MapPin, Globe, Calendar, Clock, DollarSign,
  Target, TrendingUp, Users, FileText, MessageSquare, Paperclip,
  CheckCircle2, Circle, AlertCircle, Lock, Hash, Building2,
  User, Briefcase, Star, Plus, X, ChevronRight, Eye, History,
  Video, PhoneCall, AtSign, Download, Upload, Link2, Tag,
  Bell, BellOff, Settings, Activity, CheckCheck, Clock3, Filter,
  ThumbsUp, ThumbsDown, Minus, BarChart3, Zap, Award, Linkedin,
  Twitter, Facebook, Chrome, Search, ExternalLink, Copy, Check,
  AlignLeft, List, Smile, FileUp, Image as ImageIcon, Maximize2,
  Share2, Sparkles, TrendingDown, MousePointerClick, FileDown,
  Repeat, Play, Pause, Save, Ban, RotateCcw, Info
} from 'lucide-react';

interface LeadDetailNewProps {
  isDarkMode: boolean;
  onNavigate?: (page: string) => void;
  leadId?: string;
}

export function LeadDetailNew({ isDarkMode, onNavigate }: LeadDetailNewProps) {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [activityFilter, setActivityFilter] = useState('all');
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showConversionModal, setShowConversionModal] = useState(false);
  const [showScoreBreakdown, setShowScoreBreakdown] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);

  // Email Modal State
  const [emailTo, setEmailTo] = useState('john.smith@acme.com');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [emailTemplate, setEmailTemplate] = useState('');

  // Call Modal State
  const [callDuration, setCallDuration] = useState('');
  const [callOutcome, setCallOutcome] = useState('');
  const [callNotes, setCallNotes] = useState('');
  const [callNextSteps, setCallNextSteps] = useState('');

  // Meeting Modal State
  const [meetingTitle, setMeetingTitle] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [meetingTime, setMeetingTime] = useState('');
  const [meetingDuration, setMeetingDuration] = useState('30');
  const [meetingAttendees, setMeetingAttendees] = useState<string[]>([]);
  const [meetingAgenda, setMeetingAgenda] = useState('');

  // Task Modal State
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [taskPriority, setTaskPriority] = useState('medium');
  const [taskAssignedTo, setTaskAssignedTo] = useState('');

  // Conversion Modal State
  const [conversionType, setConversionType] = useState<'contact' | 'deal'>('deal');

  // Sample lead data with enhanced fields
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
    createdDate: '2024-01-10',
    lockStartDate: '2024-01-10',
    lockPeriodDays: 90,
    lockExtensionDays: 0,
    lastActivity: '2 hours ago',
    tags: ['Enterprise', 'Finance Module', 'High Value'],
    score: 85,
    scoreBreakdown: {
      demographic: { 
        score: 25, 
        max: 25, 
        details: [
          'Company size: 750 employees ✓',
          'Industry: Technology (Target) ✓',
          'Revenue: $50M-$100M (ICP Match) ✓'
        ]
      },
      behavioral: { 
        score: 20, 
        max: 30, 
        details: [
          'Website visits: 12 sessions',
          'Email engagement: 75% open rate',
          'Content downloads: 3 whitepapers',
          'Webinar attendance: 1 session'
        ]
      },
      engagement: { 
        score: 22, 
        max: 25, 
        details: [
          'Reply rate: High (3/8 emails)',
          'Meeting attendance: 100%',
          'Call responsiveness: Excellent',
          'Last engagement: 2 hours ago'
        ]
      },
      fit: { 
        score: 18, 
        max: 20, 
        details: [
          'Budget: Confirmed ($40-50K)',
          'Timeline: Q2 2026 (Aligned)',
          'Authority: Decision maker engaged',
          'Need: Urgent pain points identified'
        ]
      }
    },
    engagementMetrics: {
      emailsSent: 8,
      emailsOpened: 6,
      emailsReplied: 3,
      linkClicks: 12,
      meetingsScheduled: 2,
      meetingsCompleted: 1,
      callsMade: 5,
      callsAnswered: 4,
      callDuration: 142, // minutes
      websiteVisits: 12,
      pageViews: 48,
      contentDownloads: 3,
      lastEngagement: '2 hours ago',
      totalTouchpoints: 28
    },
    company: {
      name: 'Acme Corporation',
      industry: 'Technology',
      size: '500-1000',
      website: 'www.acme.com',
      revenue: '$50M - $100M',
      employees: 750,
      address: '123 Tech Street, San Francisco, CA 94105',
      linkedin: 'linkedin.com/company/acme',
      twitter: '@acmecorp',
      founded: '2010',
      description: 'Leading provider of enterprise software solutions specializing in digital transformation.',
      technologies: ['Salesforce', 'SAP ERP 6.0', 'Microsoft Azure', 'AWS', 'Oracle Database'],
      recentNews: [
        { title: 'Acme Corp raises $20M Series B funding', date: '2025-12-15', source: 'TechCrunch', url: '#' },
        { title: 'Acme expands to European market', date: '2025-11-20', source: 'Business Wire', url: '#' }
      ],
      competitors: ['Oracle NetSuite', 'Microsoft Dynamics 365', 'SAP S/4HANA']
    },
    requirementName: 'Enterprise ERP Solution',
    productInterest: 'Financial Management, HR Suite, Supply Chain',
    description: 'Looking for a comprehensive ERP solution to replace their legacy SAP system. Priority on financial management and HR integration. Budget approved for Q2 2026 implementation with specific focus on improving reporting capabilities and user experience.',
    nextActivity: {
      type: 'meeting',
      title: 'Product Demo - Finance & HR Modules',
      date: '2026-01-20',
      time: '2:00 PM',
      duration: '60 min',
      attendees: ['John Smith (CTO)', 'Emily Davis (VP Finance)', 'Robert Wilson (IT Manager)']
    },
    qualificationChecklist: [
      { id: 1, item: 'Budget confirmed ($40-50K)', completed: true, date: '2024-01-12' },
      { id: 2, item: 'Decision maker identified', completed: true, date: '2024-01-12' },
      { id: 3, item: 'Timeline established (Q2 2026)', completed: true, date: '2024-01-13' },
      { id: 4, item: 'Pain points documented', completed: true, date: '2024-01-14' },
      { id: 5, item: 'Competition analysis done', completed: false, date: null },
      { id: 6, item: 'Technical requirements gathered', completed: false, date: null },
      { id: 7, item: 'Stakeholder map created', completed: false, date: null },
      { id: 8, item: 'ROI calculation shared', completed: false, date: null }
    ],
    followers: [
      { id: 1, name: 'Sarah Johnson', avatar: 'SJ', role: 'Lead Owner', email: 'sarah.j@rockeye.com' },
      { id: 2, name: 'Mike Davis', avatar: 'MD', role: 'Sales Manager', email: 'mike.d@rockeye.com' },
      { id: 3, name: 'Lisa Chen', avatar: 'LC', role: 'Solution Architect', email: 'lisa.c@rockeye.com' }
    ],
    contacts: [
      {
        id: 1,
        name: 'John Smith',
        title: 'CTO',
        email: 'john.smith@acme.com',
        phone: '+1 (555) 123-4567',
        role: 'Decision Maker',
        isPrimary: true,
        linkedin: 'linkedin.com/in/johnsmith',
        lastContact: '2 hours ago'
      },
      {
        id: 2,
        name: 'Emily Davis',
        title: 'VP of Finance',
        email: 'emily.davis@acme.com',
        phone: '+1 (555) 123-4568',
        role: 'Influencer',
        isPrimary: false,
        linkedin: 'linkedin.com/in/emilydavis',
        lastContact: '3 days ago'
      },
      {
        id: 3,
        name: 'Robert Wilson',
        title: 'IT Manager',
        email: 'robert.wilson@acme.com',
        phone: '+1 (555) 123-4569',
        role: 'User',
        isPrimary: false,
        linkedin: 'linkedin.com/in/robertwilson',
        lastContact: '1 week ago'
      }
    ],
    customFields: [
      { label: 'Decision Timeline', value: 'Q2 2026', icon: Calendar },
      { label: 'Current System', value: 'SAP ERP 6.0', icon: Settings },
      { label: 'Pain Points', value: 'Slow reporting, Poor UX, High costs', icon: AlertCircle },
      { label: 'Competition', value: 'Oracle NetSuite, Microsoft Dynamics', icon: Target }
    ]
  };

  // Activities data with different types
  const activities = {
    all: [
      {
        id: 1,
        type: 'email',
        title: 'Introduction Email Sent',
        description: 'Initial outreach with company overview and value proposition',
        date: '2024-01-11',
        time: '9:30 AM',
        from: 'Sarah Johnson',
        to: 'John Smith',
        status: 'Opened',
        openedAt: '2024-01-11 10:15 AM',
        linkClicked: true,
        subject: 'Transform Your Financial Operations with Our ERP Solution'
      },
      {
        id: 2,
        type: 'call',
        title: 'Discovery Call',
        description: 'Initial qualification call to understand requirements',
        date: '2024-01-12',
        time: '10:00 AM',
        duration: '30 min',
        outcome: 'positive',
        callType: 'Outbound',
        notes: 'John expressed strong interest. Budget confirmed. Looking for Q2 implementation.',
        nextSteps: 'Schedule product demo',
        recording: true
      },
      {
        id: 3,
        type: 'meeting',
        title: 'Initial Discovery Call',
        description: 'Discussed requirements and current pain points with decision makers',
        date: '2024-01-12',
        time: '2:00 PM',
        duration: '45 min',
        attendees: ['John Smith (CTO)', 'Sarah Johnson'],
        outcome: 'Positive - Moving to qualification',
        location: 'Google Meet',
        notes: 'Budget: $40-50K approved. Timeline: Q2 2026. Main pain points: Reporting, UX, Integration.',
        nextSteps: 'Send product overview deck and schedule demo'
      },
      {
        id: 4,
        type: 'email',
        title: 'Follow-up with Case Studies',
        description: 'Sent relevant case studies from similar companies',
        date: '2024-01-13',
        time: '2:30 PM',
        from: 'Sarah Johnson',
        to: 'John Smith',
        status: 'Opened',
        openedAt: '2024-01-13 3:45 PM',
        linkClicked: true,
        attachments: ['Case-Study-TechCorp.pdf', 'ROI-Calculator.xlsx'],
        subject: 'Success Stories: How Companies Like Yours Transformed Operations'
      },
      {
        id: 5,
        type: 'call',
        title: 'Quick Check-in Call',
        description: 'Confirmed demo date and invited additional stakeholders',
        date: '2024-01-14',
        time: '11:15 AM',
        duration: '15 min',
        outcome: 'positive',
        callType: 'Outbound',
        notes: 'Demo scheduled for Jan 20. Emily Davis (VP Finance) and Robert Wilson (IT Manager) will join.',
        nextSteps: 'Send calendar invite with all stakeholders'
      },
      {
        id: 6,
        type: 'task',
        title: 'Prepare Custom Demo',
        description: 'Customize product demo focusing on Finance and HR modules',
        date: '2026-01-18',
        time: '9:00 AM',
        assignedTo: 'Lisa Chen',
        status: 'in-progress',
        priority: 'high',
        dueDate: '2026-01-19',
        progress: 60
      },
      {
        id: 7,
        type: 'email',
        title: 'Demo Reminder',
        description: 'Calendar invite and prep materials for upcoming demo',
        date: '2026-01-16',
        time: '10:00 AM',
        from: 'Sarah Johnson',
        to: 'John Smith, Emily Davis, Robert Wilson',
        status: 'Opened',
        openedAt: '2026-01-16 11:30 AM',
        subject: 'Upcoming Demo - Jan 20th at 2:00 PM'
      },
      {
        id: 8,
        type: 'meeting',
        title: 'Product Demo - Finance & HR Modules',
        description: 'Comprehensive demo of Finance and HR modules with Q&A',
        date: '2026-01-20',
        time: '2:00 PM',
        duration: '60 min',
        attendees: ['John Smith (CTO)', 'Emily Davis (VP Finance)', 'Robert Wilson (IT Manager)', 'Sarah Johnson', 'Lisa Chen'],
        status: 'Scheduled',
        location: 'Zoom',
        agenda: '1. Finance module walkthrough\n2. HR suite demonstration\n3. Integration capabilities\n4. Q&A session'
      }
    ],
    emails: [],
    calls: [],
    meetings: [],
    tasks: []
  };

  // Filter activities by type
  activities.emails = activities.all.filter(a => a.type === 'email');
  activities.calls = activities.all.filter(a => a.type === 'call');
  activities.meetings = activities.all.filter(a => a.type === 'meeting');
  activities.tasks = activities.all.filter(a => a.type === 'task');

  // Notes data
  const notes = [
    {
      id: 1,
      author: 'Sarah Johnson',
      avatar: 'SJ',
      date: '2024-01-15',
      time: '3:45 PM',
      content: '🔥 **Hot Lead Alert**: John is very impressed with our platform. He mentioned they had a bad experience with Oracle implementation at their previous company. This is a key differentiator for us. **Action**: Emphasize our implementation success rate and customer support in the demo.',
      isPinned: true,
      tags: ['competitive-intel', 'important']
    },
    {
      id: 2,
      author: 'Mike Davis',
      avatar: 'MD',
      date: '2024-01-14',
      time: '10:20 AM',
      content: 'Acme is a **strategic account** with expansion potential. They have 3 other divisions that could benefit from our solutions. @SarahJohnson please ensure we provide white-glove service. I\'ve added Lisa from Solutions team to help with technical questions.',
      isPinned: true,
      tags: ['strategic', 'upsell-potential']
    },
    {
      id: 3,
      author: 'Lisa Chen',
      avatar: 'LC',
      date: '2024-01-14',
      time: '4:30 PM',
      content: 'Technical Requirements Summary:\n- Integration with SAP for data migration\n- SSO with Azure AD\n- Custom reporting dashboards\n- Mobile app access for 200+ field users\n- API access for third-party integrations\n\nAll requirements are within our standard offering. No custom development needed.',
      isPinned: false,
      tags: ['technical']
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
      category: 'Proposal',
      icon: FileText
    },
    {
      id: 2,
      name: 'ROI Analysis Spreadsheet.xlsx',
      type: 'spreadsheet',
      size: '856 KB',
      uploadedBy: 'Sarah Johnson',
      uploadedDate: '2024-01-14',
      category: 'Financial',
      icon: BarChart3
    },
    {
      id: 3,
      name: 'Customer Success Stories.pdf',
      type: 'document',
      size: '5.1 MB',
      uploadedBy: 'Sarah Johnson',
      uploadedDate: '2024-01-13',
      category: 'Marketing',
      icon: Award
    },
    {
      id: 4,
      name: 'Technical Requirements Document.docx',
      type: 'document',
      size: '1.2 MB',
      uploadedBy: 'Lisa Chen',
      uploadedDate: '2024-01-14',
      category: 'Technical',
      icon: Settings
    }
  ];

  // Related leads
  const relatedLeads = [
    {
      id: 'L042',
      name: 'Acme Corporation - Supply Chain Module',
      contact: 'Emily Davis',
      stage: 'negotiation',
      value: 25000,
      owner: 'Mike Davis',
      createdDate: '2024-01-05'
    },
    {
      id: 'L028',
      name: 'Acme Corporation - Analytics Platform',
      contact: 'Robert Wilson',
      stage: 'proposal',
      value: 18000,
      owner: 'Lisa Chen',
      createdDate: '2023-12-20'
    }
  ];

  // Email templates
  const emailTemplates = [
    { id: 1, name: 'Introduction', subject: 'Transform Your Operations', body: 'Hi {{contact_name}},\n\nI hope this email finds you well...' },
    { id: 2, name: 'Follow-up', subject: 'Following up on our conversation', body: 'Hi {{contact_name}},\n\nIt was great speaking with you...' },
    { id: 3, name: 'Demo Invitation', subject: 'Invitation: Product Demo', body: 'Hi {{contact_name}},\n\nI\'d love to show you...' },
    { id: 4, name: 'Proposal', subject: 'Proposal: {{company_name}}', body: 'Hi {{contact_name}},\n\nAttached is our proposal...' }
  ];

  // Tabs configuration
  const tabs = [
    { id: 'overview', label: 'Overview', icon: Eye },
    { id: 'activities', label: 'Activities', icon: Activity, count: activities.all.length },
    { id: 'communication', label: 'Communication', icon: MessageSquare, count: activities.emails.length + activities.calls.length },
    { id: 'documents', label: 'Documents', icon: Paperclip, count: documents.length },
    { id: 'notes', label: 'Notes', icon: FileText, count: notes.length },
    { id: 'related', label: 'Related', icon: Link2, count: relatedLeads.length }
  ];

  // Activity filter tabs
  const activityFilters = [
    { id: 'all', label: 'All Activities', count: activities.all.length },
    { id: 'emails', label: 'Emails', count: activities.emails.length },
    { id: 'calls', label: 'Calls', count: activities.calls.length },
    { id: 'meetings', label: 'Meetings', count: activities.meetings.length },
    { id: 'tasks', label: 'Tasks', count: activities.tasks.length }
  ];

  // Helper functions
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

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'meeting': return Video;
      case 'call': return PhoneCall;
      case 'email': return Mail;
      case 'task': return CheckCircle2;
      default: return Circle;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#3b82f6';
      default: return '#64748b';
    }
  };

  const stageConfig = getStageConfig(leadData.stage);
  const qualificationProgress = Math.round((leadData.qualificationChecklist.filter(item => item.completed).length / leadData.qualificationChecklist.length) * 100);

  // Calculate lead age
  const calculateLeadAge = (): number => {
    const created = new Date(leadData.createdDate);
    const today = new Date('2026-01-16');
    const diffTime = Math.abs(today.getTime() - created.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const leadAge = calculateLeadAge();

  // Get current activities based on filter
  const getCurrentActivities = () => {
    switch (activityFilter) {
      case 'emails': return activities.emails;
      case 'calls': return activities.calls;
      case 'meetings': return activities.meetings;
      case 'tasks': return activities.tasks;
      default: return activities.all;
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
                  isDarkMode ? 'hover:bg-neutral-800 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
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
                onClick={() => setShowEmailModal(true)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <Mail className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Send Email
              </button>
              <button
                onClick={() => setShowCallModal(true)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <Phone className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Log Call
              </button>
              <button
                onClick={() => setShowMeetingModal(true)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <Video className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Schedule Meeting
              </button>
              <button
                onClick={() => setShowConversionModal(true)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Zap className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Convert Lead
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowMoreMenu(!showMoreMenu)}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode ? 'hover:bg-neutral-800 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  <MoreVertical className="w-5 h-5" strokeWidth={1.5} />
                </button>

                {showMoreMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowMoreMenu(false)} />
                    <div className={`absolute right-0 top-full mt-2 w-48 rounded-lg border shadow-lg z-20 ${
                      isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}>
                      <div className="py-1">
                        <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                        }`}>
                          <Edit className="w-4 h-4" strokeWidth={1.5} />
                          Edit Lead
                        </button>
                        <button
                          onClick={() => {
                            setShowTaskModal(true);
                            setShowMoreMenu(false);
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                            isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
                          Create Task
                        </button>
                        <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                        }`}>
                          <Share2 className="w-4 h-4" strokeWidth={1.5} />
                          Share Lead
                        </button>
                        <div className={`my-1 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`} />
                        <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                        }`}>
                          <Ban className="w-4 h-4" strokeWidth={1.5} />
                          Mark as Lost
                        </button>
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
                      ? isDarkMode ? 'text-white' : 'text-slate-900'
                      : isDarkMode ? 'text-neutral-500 hover:text-neutral-300' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                  {tab.label}
                  {tab.count !== undefined && (
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                      selectedTab === tab.id
                        ? isDarkMode ? 'bg-white/10 text-white' : 'bg-slate-900/10 text-slate-900'
                        : isDarkMode ? 'bg-neutral-800 text-neutral-400' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {tab.count}
                    </span>
                  )}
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
            {/* LEFT COLUMN - Main Content (70%) */}
            <div className="col-span-8">
              {/* OVERVIEW TAB */}
              {selectedTab === 'overview' && (
                <div className="space-y-6">
                  {/* Lead Intelligence Card */}
                  <div className={`rounded-xl border ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                      <div className="flex items-center justify-between">
                        <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          Lead Intelligence
                        </h3>
                        <button
                          onClick={() => setShowScoreBreakdown(!showScoreBreakdown)}
                          className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
                            isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <Info className="w-4 h-4 inline mr-1" strokeWidth={1.5} />
                          {showScoreBreakdown ? 'Hide' : 'Show'} Score Breakdown
                        </button>
                      </div>
                    </div>
                    <div className="p-6">
                      {/* Score Overview */}
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className={`text-sm font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            Overall Lead Score
                          </span>
                          <span className={`text-2xl font-bold ${
                            leadData.score >= 80 ? 'text-green-500' :
                            leadData.score >= 60 ? 'text-yellow-500' :
                            'text-red-500'
                          }`}>
                            {leadData.score}/100
                          </span>
                        </div>
                        <div className="h-3 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${
                              leadData.score >= 80 ? 'bg-green-500' :
                              leadData.score >= 60 ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                            style={{ width: `${leadData.score}%` }}
                          />
                        </div>
                        <p className={`text-xs mt-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          {leadData.score >= 80 ? '🔥 Hot Lead - High conversion probability' :
                           leadData.score >= 60 ? '⚡ Warm Lead - Good potential' :
                           '❄️ Cold Lead - Needs nurturing'}
                        </p>
                      </div>

                      {/* Score Breakdown */}
                      {showScoreBreakdown && (
                        <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-neutral-700">
                          {Object.entries(leadData.scoreBreakdown).map(([key, data]) => (
                            <div key={key}>
                              <div className="flex items-center justify-between mb-2">
                                <span className={`text-sm font-medium capitalize ${
                                  isDarkMode ? 'text-neutral-300' : 'text-slate-700'
                                }`}>
                                  {key} Fit
                                </span>
                                <span className={`text-sm font-semibold ${
                                  isDarkMode ? 'text-white' : 'text-slate-900'
                                }`}>
                                  {data.score}/{data.max}
                                </span>
                              </div>
                              <div className="h-2 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden mb-2">
                                <div
                                  className="h-full bg-blue-500"
                                  style={{ width: `${(data.score / data.max) * 100}%` }}
                                />
                              </div>
                              <ul className={`text-xs space-y-1 ${
                                isDarkMode ? 'text-neutral-400' : 'text-slate-600'
                              }`}>
                                {data.details.map((detail: string, idx: number) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span className="text-blue-500 mt-0.5">•</span>
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Engagement Metrics Card */}
                  <div className={`rounded-xl border ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                      <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Engagement Overview
                      </h3>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-4 gap-6 mb-6">
                        <div>
                          <div className={`text-xs font-medium uppercase tracking-wider mb-2 ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Emails
                          </div>
                          <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {leadData.engagementMetrics.emailsOpened}/{leadData.engagementMetrics.emailsSent}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-green-500">
                            <TrendingUp className="w-3 h-3" strokeWidth={2} />
                            {Math.round((leadData.engagementMetrics.emailsOpened / leadData.engagementMetrics.emailsSent) * 100)}% open rate
                          </div>
                        </div>
                        <div>
                          <div className={`text-xs font-medium uppercase tracking-wider mb-2 ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Calls
                          </div>
                          <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {leadData.engagementMetrics.callsAnswered}/{leadData.engagementMetrics.callsMade}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-green-500">
                            <TrendingUp className="w-3 h-3" strokeWidth={2} />
                            {Math.round((leadData.engagementMetrics.callsAnswered / leadData.engagementMetrics.callsMade) * 100)}% answer rate
                          </div>
                        </div>
                        <div>
                          <div className={`text-xs font-medium uppercase tracking-wider mb-2 ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Meetings
                          </div>
                          <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {leadData.engagementMetrics.meetingsCompleted}/{leadData.engagementMetrics.meetingsScheduled}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-green-500">
                            <Check className="w-3 h-3" strokeWidth={2} />
                            100% attendance
                          </div>
                        </div>
                        <div>
                          <div className={`text-xs font-medium uppercase tracking-wider mb-2 ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Website
                          </div>
                          <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {leadData.engagementMetrics.websiteVisits}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-neutral-500">
                            <MousePointerClick className="w-3 h-3" strokeWidth={2} />
                            {leadData.engagementMetrics.pageViews} page views
                          </div>
                        </div>
                      </div>
                      <div className={`pt-4 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                        <div className="flex items-center justify-between text-sm">
                          <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                            Total Interactions
                          </span>
                          <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {leadData.engagementMetrics.totalTouchpoints}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm mt-2">
                          <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                            Last Engagement
                          </span>
                          <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {leadData.engagementMetrics.lastEngagement}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lead Information Card */}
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
                          <p className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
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
                      <div className="flex items-center justify-between">
                        <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          Company Intelligence
                        </h3>
                        <div className="flex items-center gap-2">
                          <a
                            href={`https://${leadData.company.linkedin}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-1.5 rounded-lg transition-colors ${
                              isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                            }`}
                          >
                            <Linkedin className="w-4 h-4" strokeWidth={1.5} />
                          </a>
                          <a
                            href={`https://twitter.com/${leadData.company.twitter.replace('@', '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-1.5 rounded-lg transition-colors ${
                              isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                            }`}
                          >
                            <Twitter className="w-4 h-4" strokeWidth={1.5} />
                          </a>
                          <a
                            href={`https://${leadData.company.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-1.5 rounded-lg transition-colors ${
                              isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                            }`}
                          >
                            <Globe className="w-4 h-4" strokeWidth={1.5} />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-6 mb-6">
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
                            {leadData.company.employees} employees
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
                            Founded
                          </label>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {leadData.company.founded}
                          </p>
                        </div>
                        <div className="col-span-2">
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Description
                          </label>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {leadData.company.description}
                          </p>
                        </div>
                        <div className="col-span-2">
                          <label className={`text-xs font-medium uppercase tracking-wider mb-2 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Current Technologies
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {leadData.company.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className={`text-xs px-2 py-1 rounded-lg border ${
                                  isDarkMode ? 'bg-neutral-700 border-neutral-600 text-neutral-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Recent News */}
                      {leadData.company.recentNews.length > 0 && (
                        <div className={`pt-6 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                          <label className={`text-xs font-medium uppercase tracking-wider mb-3 block ${
                            isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                          }`}>
                            Recent News
                          </label>
                          <div className="space-y-2">
                            {leadData.company.recentNews.map((news, idx) => (
                              <div
                                key={idx}
                                className={`p-3 rounded-lg ${
                                  isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex-1">
                                    <h4 className={`text-sm font-medium mb-1 ${
                                      isDarkMode ? 'text-white' : 'text-slate-900'
                                    }`}>
                                      {news.title}
                                    </h4>
                                    <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                                      {news.source} • {new Date(news.date).toLocaleDateString()}
                                    </p>
                                  </div>
                                  <ExternalLink className={`w-4 h-4 shrink-0 ${
                                    isDarkMode ? 'text-neutral-400' : 'text-slate-400'
                                  }`} strokeWidth={1.5} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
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
                        isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-100'
                      }`}>
                        <Plus className="w-4 h-4 inline mr-1" strokeWidth={1.5} />
                        Add Contact
                      </button>
                    </div>
                    <div>
                      {leadData.contacts.map((contact, idx) => (
                        <div
                          key={contact.id}
                          className={`p-6 ${idx !== leadData.contacts.length - 1 ? `border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}` : ''}`}
                        >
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
                                      isDarkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700'
                                    }`}>
                                      Primary
                                    </span>
                                  )}
                                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                                    isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                                  }`}>
                                    <Circle className="w-1.5 h-1.5 inline mr-1" fill={
                                      contact.role === 'Decision Maker' ? '#22c55e' :
                                      contact.role === 'Influencer' ? '#f59e0b' :
                                      '#3b82f6'
                                    } />
                                    {contact.role}
                                  </span>
                                </div>
                                <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                  {contact.title}
                                </p>
                                <div className="flex items-center gap-4 mb-2">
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
                                <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                  Last contact: {contact.lastContact}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <a
                                href={`https://${contact.linkedin}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`p-1.5 rounded-lg transition-colors ${
                                  isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                                }`}
                              >
                                <Linkedin className="w-4 h-4" strokeWidth={1.5} />
                              </a>
                              <button className={`p-1.5 rounded-lg transition-colors ${
                                isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                              }`}>
                                <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
                              </button>
                            </div>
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
                        Additional Information
                      </h3>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-6">
                        {leadData.customFields.map((field, index) => {
                          const Icon = field.icon;
                          return (
                            <div key={index}>
                              <label className={`text-xs font-medium uppercase tracking-wider mb-2 flex items-center gap-1.5 ${
                                isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                              }`}>
                                <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                                {field.label}
                              </label>
                              <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                {field.value}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ACTIVITIES TAB */}
              {selectedTab === 'activities' && (
                <div className="space-y-4">
                  {/* Activity Filter Tabs */}
                  <div className={`rounded-xl border overflow-hidden ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    <div className="flex items-center border-b border-slate-200 dark:border-neutral-700">
                      {activityFilters.map((filter) => (
                        <button
                          key={filter.id}
                          onClick={() => setActivityFilter(filter.id)}
                          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors relative ${
                            activityFilter === filter.id
                              ? isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-50 text-slate-900'
                              : isDarkMode ? 'text-neutral-400 hover:bg-neutral-750' : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {filter.label}
                          <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
                            activityFilter === filter.id
                              ? isDarkMode ? 'bg-neutral-600 text-white' : 'bg-slate-200 text-slate-700'
                              : isDarkMode ? 'bg-neutral-700 text-neutral-400' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {filter.count}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Activity Timeline */}
                  <div className="space-y-3">
                    {getCurrentActivities().length === 0 ? (
                      <div className={`rounded-xl border p-12 text-center ${
                        isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                      }`}>
                        <Activity className={`w-12 h-12 mx-auto mb-4 ${
                          isDarkMode ? 'text-neutral-600' : 'text-slate-300'
                        }`} strokeWidth={1.5} />
                        <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          No {activityFilter === 'all' ? '' : activityFilter} activities yet
                        </p>
                      </div>
                    ) : (
                      getCurrentActivities().map((activity: any) => {
                        const Icon = getActivityIcon(activity.type);
                        return (
                          <div
                            key={activity.id}
                            className={`rounded-xl border p-5 ${
                              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              {/* Activity Icon */}
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                                activity.type === 'meeting' ? 'bg-blue-500/10 text-blue-500' :
                                activity.type === 'call' ? 'bg-green-500/10 text-green-500' :
                                activity.type === 'email' ? 'bg-purple-500/10 text-purple-500' :
                                'bg-orange-500/10 text-orange-500'
                              }`}>
                                <Icon className="w-5 h-5" strokeWidth={1.5} />
                              </div>

                              {/* Activity Content */}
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
                                    <span className={`text-[10px] font-medium px-2 py-1 rounded-full whitespace-nowrap ${
                                      activity.status === 'Scheduled' ? 'bg-blue-500/10 text-blue-500' :
                                      activity.status === 'in-progress' ? 'bg-orange-500/10 text-orange-500' :
                                      activity.status === 'Opened' ? 'bg-green-500/10 text-green-500' :
                                      'bg-neutral-500/10 text-neutral-500'
                                    }`}>
                                      {activity.status}
                                    </span>
                                  )}
                                </div>

                                {/* Activity Metadata */}
                                <div className={`flex items-center gap-4 text-xs ${
                                  isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                                }`}>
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
                                  {activity.from && (
                                    <span>From: {activity.from}</span>
                                  )}
                                  {activity.to && (
                                    <span>To: {activity.to}</span>
                                  )}
                                </div>

                                {/* Email Specific Info */}
                                {activity.type === 'email' && (
                                  <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                                    {activity.subject && (
                                      <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                        <strong>Subject:</strong> {activity.subject}
                                      </p>
                                    )}
                                    {activity.openedAt && (
                                      <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                        Opened: {activity.openedAt}
                                      </p>
                                    )}
                                    {activity.linkClicked && (
                                      <p className={`text-xs ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
                                        ✓ Link clicked
                                      </p>
                                    )}
                                    {activity.attachments && (
                                      <div className="flex items-center gap-2 mt-2">
                                        <Paperclip className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        <span className="text-xs">{activity.attachments.join(', ')}</span>
                                      </div>
                                    )}
                                  </div>
                                )}

                                {/* Call Specific Info */}
                                {activity.type === 'call' && (
                                  <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                                    {activity.callType && (
                                      <p className={`text-xs mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                        {activity.callType} Call
                                        {activity.recording && (
                                          <span className="ml-2 text-blue-500">• Recording available</span>
                                        )}
                                      </p>
                                    )}
                                    {activity.outcome && (
                                      <div className={`mb-2 ${
                                        activity.outcome === 'positive' ? 'text-green-500' :
                                        activity.outcome === 'negative' ? 'text-red-500' :
                                        'text-yellow-500'
                                      }`}>
                                        {activity.outcome === 'positive' ? <ThumbsUp className="w-4 h-4 inline mr-1" /> :
                                         activity.outcome === 'negative' ? <ThumbsDown className="w-4 h-4 inline mr-1" /> :
                                         <Minus className="w-4 h-4 inline mr-1" />}
                                        <span className="text-xs capitalize">{activity.outcome} outcome</span>
                                      </div>
                                    )}
                                    {activity.notes && (
                                      <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                        <strong>Notes:</strong> {activity.notes}
                                      </p>
                                    )}
                                    {activity.nextSteps && (
                                      <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                        <strong>Next Steps:</strong> {activity.nextSteps}
                                      </p>
                                    )}
                                  </div>
                                )}

                                {/* Meeting Specific Info */}
                                {activity.type === 'meeting' && (
                                  <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                                    {activity.location && (
                                      <p className={`text-xs mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                        <MapPin className="w-3.5 h-3.5 inline mr-1" strokeWidth={1.5} />
                                        {activity.location}
                                      </p>
                                    )}
                                    {activity.attendees && (
                                      <div className="mb-2">
                                        <p className={`text-xs mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                          Attendees:
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                          {activity.attendees.map((attendee: string, idx: number) => (
                                            <span
                                              key={idx}
                                              className={`text-xs px-2 py-1 rounded-full ${
                                                isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-100 text-slate-700'
                                              }`}
                                            >
                                              {attendee}
                                            </span>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                    {activity.agenda && (
                                      <div>
                                        <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                          Agenda:
                                        </p>
                                        <p className={`text-sm whitespace-pre-line ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                          {activity.agenda}
                                        </p>
                                      </div>
                                    )}
                                    {activity.notes && (
                                      <div className="mt-2">
                                        <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                          Meeting Notes:
                                        </p>
                                        <p className={`text-sm whitespace-pre-line ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                          {activity.notes}
                                        </p>
                                      </div>
                                    )}
                                    {activity.nextSteps && (
                                      <div className="mt-2">
                                        <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                          Next Steps:
                                        </p>
                                        <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                          {activity.nextSteps}
                                        </p>
                                      </div>
                                    )}
                                    {activity.outcome && (
                                      <div className="mt-2">
                                        <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                          Outcome:
                                        </p>
                                        <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                          {activity.outcome}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                )}

                                {/* Task Specific Info */}
                                {activity.type === 'task' && (
                                  <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                                    {activity.assignedTo && (
                                      <p className={`text-xs mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                        Assigned to: {activity.assignedTo}
                                      </p>
                                    )}
                                    {activity.priority && (
                                      <span className={`inline-flex items-center text-xs px-2 py-0.5 rounded-full border ${
                                        isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                                      }`}>
                                        <Circle className="w-1.5 h-1.5 mr-1" fill={getPriorityColor(activity.priority)} />
                                        {activity.priority.charAt(0).toUpperCase() + activity.priority.slice(1)} Priority
                                      </span>
                                    )}
                                    {activity.progress !== undefined && (
                                      <div className="mt-2">
                                        <div className="flex items-center justify-between mb-1">
                                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                            Progress
                                          </span>
                                          <span className={`text-xs font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                            {activity.progress}%
                                          </span>
                                        </div>
                                        <div className="h-2 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                                          <div
                                            className="h-full bg-orange-500"
                                            style={{ width: `${activity.progress}%` }}
                                          />
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {/* COMMUNICATION TAB */}
              {selectedTab === 'communication' && (
                <div className="space-y-6">
                  {/* Quick Actions */}
                  <div className={`rounded-xl border p-6 ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    <h3 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Communication Hub
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      <button
                        onClick={() => setShowEmailModal(true)}
                        className={`p-4 rounded-lg border transition-colors ${
                          isDarkMode
                            ? 'border-neutral-700 hover:border-purple-500 hover:bg-purple-500/5'
                            : 'border-slate-200 hover:border-purple-500 hover:bg-purple-50'
                        }`}
                      >
                        <Mail className="w-8 h-8 text-purple-500 mb-2" strokeWidth={1.5} />
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          Send Email
                        </div>
                        <div className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                          {activities.emails.length} sent
                        </div>
                      </button>
                      <button
                        onClick={() => setShowCallModal(true)}
                        className={`p-4 rounded-lg border transition-colors ${
                          isDarkMode
                            ? 'border-neutral-700 hover:border-green-500 hover:bg-green-500/5'
                            : 'border-slate-200 hover:border-green-500 hover:bg-green-50'
                        }`}
                      >
                        <Phone className="w-8 h-8 text-green-500 mb-2" strokeWidth={1.5} />
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          Log Call
                        </div>
                        <div className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                          {activities.calls.length} logged
                        </div>
                      </button>
                      <button
                        onClick={() => setShowMeetingModal(true)}
                        className={`p-4 rounded-lg border transition-colors ${
                          isDarkMode
                            ? 'border-neutral-700 hover:border-blue-500 hover:bg-blue-500/5'
                            : 'border-slate-200 hover:border-blue-500 hover:bg-blue-50'
                        }`}
                      >
                        <Video className="w-8 h-8 text-blue-500 mb-2" strokeWidth={1.5} />
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          Schedule Meeting
                        </div>
                        <div className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                          {activities.meetings.length} scheduled
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Communication Timeline - Emails and Calls Only */}
                  <div className="space-y-3">
                    {[...activities.emails, ...activities.calls]
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map((activity: any) => {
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
                                activity.type === 'call' ? 'bg-green-500/10 text-green-500' :
                                'bg-purple-500/10 text-purple-500'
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
                                      activity.status === 'Opened' ? 'bg-green-500/10 text-green-500' :
                                      'bg-neutral-500/10 text-neutral-500'
                                    }`}>
                                      {activity.status}
                                    </span>
                                  )}
                                </div>
                                <div className={`flex items-center gap-4 text-xs ${
                                  isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                                }`}>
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

                                {activity.type === 'email' && activity.subject && (
                                  <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                                    <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                      <strong>Subject:</strong> {activity.subject}
                                    </p>
                                    <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                      From: {activity.from} → To: {activity.to}
                                    </p>
                                    {activity.openedAt && (
                                      <p className={`text-xs mt-1 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
                                        ✓ Opened: {activity.openedAt}
                                      </p>
                                    )}
                                  </div>
                                )}

                                {activity.type === 'call' && (
                                  <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                                    {activity.outcome && (
                                      <div className={`mb-2 ${
                                        activity.outcome === 'positive' ? 'text-green-500' : 'text-yellow-500'
                                      }`}>
                                        {activity.outcome === 'positive' ? <ThumbsUp className="w-4 h-4 inline mr-1" /> : <Minus className="w-4 h-4 inline mr-1" />}
                                        <span className="text-xs capitalize">{activity.outcome} outcome</span>
                                      </div>
                                    )}
                                    {activity.notes && (
                                      <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                        {activity.notes}
                                      </p>
                                    )}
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

              {/* DOCUMENTS TAB */}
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
                    {documents.map((doc, idx) => (
                      <div
                        key={doc.id}
                        className={`p-5 ${
                          idx !== documents.length - 1 ? `border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}` : ''
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                            isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                          }`}>
                            <doc.icon className={`w-6 h-6 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                          </div>
                          <div className="flex-1">
                            <h4 className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {doc.name}
                            </h4>
                            <div className={`flex items-center gap-3 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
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
                            isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                          }`}>
                            <Download className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* NOTES TAB */}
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
                            <p className={`text-sm leading-relaxed mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                              {note.content}
                            </p>
                            {note.tags && (
                              <div className="flex flex-wrap gap-2 mt-2">
                                {note.tags.map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className={`text-[10px] px-2 py-0.5 rounded-full border ${
                                      isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                                    }`}
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* RELATED TAB */}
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
                    {relatedLeads.map((lead) => {
                      const leadStageConfig = getStageConfig(lead.stage);
                      return (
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
                              <Circle className="w-1.5 h-1.5 inline mr-1" fill={leadStageConfig.color} color={leadStageConfig.color} />
                              {leadStageConfig.label}
                            </span>
                          </div>
                          <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {lead.name}
                          </h4>
                          <div className="flex items-center justify-between">
                            <div className={`flex items-center gap-4 text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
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
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN - Sidebar (30%) */}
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
                    <Circle className="w-2 h-2" fill={getPriorityColor(leadData.priority)} />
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
                    <label className={`text-xs font-medium uppercase tracking-wider mb-1.5 block ${
                      isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                    }`}>
                      Assigned To
                    </label>
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                        isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {leadData.assignedTo.avatar}
                      </div>
                      <div>
                        <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {leadData.assignedTo.name}
                        </p>
                        <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          {leadData.assignedTo.email}
                        </p>
                      </div>
                    </div>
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
                      <Clock3 className="w-4 h-4 text-blue-500" strokeWidth={1.5} />
                      <h3 className={`font-semibold text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Next Activity
                      </h3>
                    </div>
                    <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {leadData.nextActivity.title}
                    </h4>
                    <div className={`flex items-center gap-2 text-sm mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      <Calendar className="w-4 h-4" strokeWidth={1.5} />
                      <span>
                        {new Date(leadData.nextActivity.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      <Clock className="w-4 h-4" strokeWidth={1.5} />
                      <span>{leadData.nextActivity.time} ({leadData.nextActivity.duration})</span>
                    </div>
                    {leadData.nextActivity.attendees && (
                      <div className="mt-3 pt-3 border-t border-blue-500/20">
                        <p className={`text-xs mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          Attendees:
                        </p>
                        <div className="space-y-1">
                          {leadData.nextActivity.attendees.map((attendee, idx) => (
                            <p key={idx} className={`text-xs ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                              • {attendee}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Qualification Progress Card */}
              <div className={`rounded-xl border ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div className={`px-5 py-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                  <div className="flex items-center justify-between">
                    <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Qualification
                    </h3>
                    <span className={`text-sm font-semibold ${
                      qualificationProgress === 100 ? 'text-green-500' :
                      qualificationProgress >= 50 ? 'text-yellow-500' :
                      'text-red-500'
                    }`}>
                      {qualificationProgress}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden mt-2">
                    <div
                      className={`h-full ${
                        qualificationProgress === 100 ? 'bg-green-500' :
                        qualificationProgress >= 50 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${qualificationProgress}%` }}
                    />
                  </div>
                </div>
                <div className="p-5">
                  <div className="space-y-3">
                    {leadData.qualificationChecklist.map((item) => (
                      <div key={item.id} className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                          item.completed
                            ? 'bg-green-500'
                            : isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'
                        }`}>
                          {item.completed && (
                            <Check className="w-3 h-3 text-white" strokeWidth={2.5} />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm ${
                            item.completed
                              ? isDarkMode ? 'text-neutral-300 line-through' : 'text-slate-500 line-through'
                              : isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}>
                            {item.item}
                          </p>
                          {item.completed && item.date && (
                            <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              Completed: {new Date(item.date).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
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
                  <button className={`p-1.5 rounded-lg transition-colors ${
                    isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                  }`}>
                    <Plus className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
                <div className="p-5">
                  <div className="space-y-3">
                    {leadData.followers.map((follower) => (
                      <div key={follower.id} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                          isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {follower.avatar}
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {follower.name}
                          </p>
                          <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            {follower.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tags Card */}
              <div className={`rounded-xl border ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div className={`px-5 py-4 border-b flex items-center justify-between ${
                  isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                }`}>
                  <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Tags
                  </h3>
                  <button className={`p-1.5 rounded-lg transition-colors ${
                    isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                  }`}>
                    <Plus className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap gap-2">
                    {leadData.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className={`text-xs px-2.5 py-1 rounded-lg border ${
                          isDarkMode ? 'bg-neutral-700 border-neutral-600 text-neutral-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODALS - Placeholder implementations */}
      {showEmailModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowEmailModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className={`w-full max-w-2xl rounded-xl border shadow-2xl ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div className={`flex items-center justify-between px-6 py-4 border-b ${
                isDarkMode ? 'border-neutral-700' : 'border-slate-200'
              }`}>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Send Email
                </h2>
                <button onClick={() => setShowEmailModal(false)} className="p-2 rounded-lg hover:bg-neutral-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <p className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                  Email modal - feature coming soon
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {showCallModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowCallModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className={`w-full max-w-2xl rounded-xl border shadow-2xl ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div className={`flex items-center justify-between px-6 py-4 border-b ${
                isDarkMode ? 'border-neutral-700' : 'border-slate-200'
              }`}>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Log Call
                </h2>
                <button onClick={() => setShowCallModal(false)} className="p-2 rounded-lg hover:bg-neutral-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <p className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                  Call logging modal - feature coming soon
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {showMeetingModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowMeetingModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className={`w-full max-w-2xl rounded-xl border shadow-2xl ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div className={`flex items-center justify-between px-6 py-4 border-b ${
                isDarkMode ? 'border-neutral-700' : 'border-slate-200'
              }`}>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Schedule Meeting
                </h2>
                <button onClick={() => setShowMeetingModal(false)} className="p-2 rounded-lg hover:bg-neutral-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <p className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                  Meeting scheduler modal - feature coming soon
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {showTaskModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowTaskModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className={`w-full max-w-2xl rounded-xl border shadow-2xl ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div className={`flex items-center justify-between px-6 py-4 border-b ${
                isDarkMode ? 'border-neutral-700' : 'border-slate-200'
              }`}>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Create Task
                </h2>
                <button onClick={() => setShowTaskModal(false)} className="p-2 rounded-lg hover:bg-neutral-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <p className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                  Task creation modal - feature coming soon
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {showConversionModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowConversionModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className={`w-full max-w-2xl rounded-xl border shadow-2xl ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div className={`flex items-center justify-between px-6 py-4 border-b ${
                isDarkMode ? 'border-neutral-700' : 'border-slate-200'
              }`}>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Convert Lead
                </h2>
                <button onClick={() => setShowConversionModal(false)} className="p-2 rounded-lg hover:bg-neutral-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <p className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                  Lead conversion modal - feature coming soon
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
