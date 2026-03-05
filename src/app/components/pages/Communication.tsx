import { useState } from 'react';
import {
  MessageSquare, Search, Plus, Send, Paperclip, Image as ImageIcon,
  Video, MoreVertical, Star, Archive, Download,
  Users, GraduationCap, MessageCircle, FileText,
  Headphones, Package, TrendingUp, AlertCircle, Inbox,
  Settings as SettingsIcon, PanelLeftClose, PanelLeftOpen, Bell, BookOpen,
  HelpCircle, Lightbulb, Bug, CheckCircle, Calendar, Target, Megaphone
} from 'lucide-react';
import { PageHeader } from '../common/PageHeader';

interface CommunicationProps {
  isDarkMode: boolean;
  userType: 'rockeye_admin' | 'partner' | 'country_head' | 'success_manager' | 'account_manager' | 'execution_team';
  userId?: string;
}

interface MainCategory {
  id: string;
  label: string;
  icon: any;
  subCategories: SubCategory[];
}

interface SubCategory {
  id: string;
  label: string;
  icon: any;
  dotColor: string;
}

interface Message {
  id: string;
  threadId: string;
  subject: string;
  preview: string;
  sender: {
    id: string;
    name: string;
    role: string;
    type: 'rockeye' | 'partner';
    company?: string;
    region?: string;
  };
  recipient: {
    id: string;
    name: string;
    role: string;
    type: 'rockeye' | 'partner';
    company?: string;
    region?: string;
  };
  mainCategoryId: string;
  subCategoryId: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'unread' | 'read' | 'replied' | 'pending' | 'resolved' | 'closed';
  timestamp: string;
  hasAttachments: boolean;
  isStarred: boolean;
  messages: ThreadMessage[];
}

interface ThreadMessage {
  id: string;
  sender: {
    name: string;
    role: string;
    type: 'rockeye' | 'partner';
  };
  content: string;
  timestamp: string;
  attachments?: Attachment[];
}

interface Attachment {
  id: string;
  name: string;
  size: string;
  type: string;
}

export function Communication({ isDarkMode, userType, userId = 'user-1' }: CommunicationProps) {
  const isAdmin = userType === 'rockeye_admin' || userType === 'country_head';
  const isPartner = userType === 'partner';

  // Two-level category structure
  const mainCategories: MainCategory[] = [
    {
      id: 'general',
      label: 'General',
      icon: MessageCircle,
      subCategories: [
        { id: 'general-announcement', label: 'Announcements', icon: Megaphone, dotColor: 'bg-blue-500' },
        { id: 'general-inquiry', label: 'General Inquiry', icon: HelpCircle, dotColor: 'bg-gray-500' },
        { id: 'general-qa', label: 'Q&A', icon: MessageSquare, dotColor: 'bg-slate-500' },
        { id: 'general-other', label: 'Other', icon: Inbox, dotColor: 'bg-neutral-500' },
      ]
    },
    {
      id: 'product',
      label: 'Product',
      icon: Package,
      subCategories: [
        { id: 'product-inquiry', label: 'Product Inquiry', icon: Package, dotColor: 'bg-indigo-500' },
        { id: 'product-feature', label: 'Feature Request', icon: Lightbulb, dotColor: 'bg-purple-500' },
        { id: 'product-feedback', label: 'Feedback', icon: MessageSquare, dotColor: 'bg-blue-500' },
        { id: 'product-updates', label: 'Product Updates', icon: Bell, dotColor: 'bg-green-500' },
      ]
    },
    {
      id: 'lead',
      label: 'Lead',
      icon: TrendingUp,
      subCategories: [
        { id: 'lead-new', label: 'New Lead', icon: Target, dotColor: 'bg-blue-500' },
        { id: 'lead-followup', label: 'Follow-up', icon: MessageCircle, dotColor: 'bg-amber-500' },
        { id: 'lead-opportunity', label: 'Opportunity', icon: TrendingUp, dotColor: 'bg-green-500' },
        { id: 'lead-demo', label: 'Demo Request', icon: Video, dotColor: 'bg-purple-500' },
      ]
    },
    {
      id: 'learning',
      label: 'Learning',
      icon: GraduationCap,
      subCategories: [
        { id: 'learning-training', label: 'Training Session', icon: GraduationCap, dotColor: 'bg-green-500' },
        { id: 'learning-docs', label: 'Documentation', icon: FileText, dotColor: 'bg-blue-500' },
        { id: 'learning-kb', label: 'Knowledge Base', icon: BookOpen, dotColor: 'bg-indigo-500' },
        { id: 'learning-cert', label: 'Certification', icon: CheckCircle, dotColor: 'bg-teal-500' },
      ]
    },
    {
      id: 'support',
      label: 'Support',
      icon: Headphones,
      subCategories: [
        { id: 'support-technical', label: 'Technical Support', icon: Headphones, dotColor: 'bg-red-500' },
        { id: 'support-onboarding', label: 'Onboarding', icon: Users, dotColor: 'bg-teal-500' },
        { id: 'support-escalation', label: 'Escalation', icon: AlertCircle, dotColor: 'bg-orange-500' },
        { id: 'support-bug', label: 'Bug Report', icon: Bug, dotColor: 'bg-red-600' },
      ]
    },
    {
      id: 'project',
      label: 'Project',
      icon: FileText,
      subCategories: [
        { id: 'project-update', label: 'Project Update', icon: FileText, dotColor: 'bg-amber-500' },
        { id: 'project-milestone', label: 'Milestone', icon: Target, dotColor: 'bg-green-500' },
        { id: 'project-task', label: 'Task Discussion', icon: MessageSquare, dotColor: 'bg-blue-500' },
        { id: 'project-issue', label: 'Issue', icon: AlertCircle, dotColor: 'bg-red-500' },
      ]
    },
  ];

  // Mock data
  const mockThreads: Message[] = [
    {
      id: 'msg-1',
      threadId: 'thread-1',
      subject: 'Demo Request - VectorEHS Enterprise',
      preview: 'We would like to schedule a product demo for our team of 15 people...',
      sender: { id: 'p1', name: 'John Smith', role: 'Operations Manager', type: 'partner', company: 'TechCorp Solutions', region: 'North America' },
      recipient: { id: 'r1', name: 'Alice Johnson', role: 'Sales Manager', type: 'rockeye' },
      mainCategoryId: 'lead',
      subCategoryId: 'lead-demo',
      priority: 'high',
      status: 'unread',
      timestamp: '2024-01-19T10:30:00',
      hasAttachments: false,
      isStarred: false,
      messages: [
        {
          id: 'm1',
          sender: { name: 'John Smith', role: 'Operations Manager', type: 'partner' },
          content: 'We would like to schedule a product demo for our team of 15 people. We are particularly interested in the incident management and compliance tracking features.',
          timestamp: '2024-01-19T10:30:00',
        }
      ]
    },
    {
      id: 'msg-2',
      threadId: 'thread-2',
      subject: 'Training Session Follow-up',
      preview: 'Thank you for the training session yesterday. I have a few questions about the reporting module...',
      sender: { id: 'r2', name: 'Sarah Williams', role: 'Training Specialist', type: 'rockeye' },
      recipient: { id: 'p2', name: 'Michael Chen', role: 'Safety Director', type: 'partner', company: 'Global Industries', region: 'Asia Pacific' },
      mainCategoryId: 'learning',
      subCategoryId: 'learning-training',
      priority: 'medium',
      status: 'replied',
      timestamp: '2024-01-19T09:15:00',
      hasAttachments: true,
      isStarred: true,
      messages: [
        {
          id: 'm2',
          sender: { name: 'Sarah Williams', role: 'Training Specialist', type: 'rockeye' },
          content: 'Thank you for attending yesterday\'s training session! I\'ve attached the slides and reference materials we discussed.',
          timestamp: '2024-01-19T09:15:00',
          attachments: [
            { id: 'a1', name: 'Training_Materials.pdf', size: '2.4 MB', type: 'pdf' },
            { id: 'a2', name: 'Quick_Reference_Guide.pdf', size: '1.1 MB', type: 'pdf' }
          ]
        },
        {
          id: 'm3',
          sender: { name: 'Michael Chen', role: 'Safety Director', type: 'partner' },
          content: 'Thank you! I have a few questions about the custom reporting features. Can we schedule a quick call to discuss?',
          timestamp: '2024-01-19T10:20:00',
        }
      ]
    },
    {
      id: 'msg-3',
      threadId: 'thread-3',
      subject: 'Support Ticket #4521 - Login Issue',
      preview: 'One of our users is experiencing login issues. Error message: "Invalid credentials"...',
      sender: { id: 'p3', name: 'Emma Davis', role: 'IT Administrator', type: 'partner', company: 'SafeWork Inc', region: 'Europe' },
      recipient: { id: 'r3', name: 'David Brown', role: 'Support Engineer', type: 'rockeye' },
      mainCategoryId: 'support',
      subCategoryId: 'support-technical',
      priority: 'urgent',
      status: 'pending',
      timestamp: '2024-01-19T08:45:00',
      hasAttachments: true,
      isStarred: false,
      messages: [
        {
          id: 'm4',
          sender: { name: 'Emma Davis', role: 'IT Administrator', type: 'partner' },
          content: 'One of our users is experiencing login issues. Error message: "Invalid credentials" even though the password was just reset.',
          timestamp: '2024-01-19T08:45:00',
          attachments: [
            { id: 'a3', name: 'error_screenshot.png', size: '456 KB', type: 'image' }
          ]
        },
        {
          id: 'm5',
          sender: { name: 'David Brown', role: 'Support Engineer', type: 'rockeye' },
          content: 'Thanks for reporting this. I\'m looking into it now. Can you confirm which browser and version the user is using?',
          timestamp: '2024-01-19T09:00:00',
        }
      ]
    },
    {
      id: 'msg-4',
      threadId: 'thread-4',
      subject: 'Product Feature Request',
      preview: 'Our team would like to request a new feature for mobile incident reporting...',
      sender: { id: 'p4', name: 'Robert Taylor', role: 'EHS Manager', type: 'partner', company: 'Industrial Safety Co', region: 'North America' },
      recipient: { id: 'r4', name: 'Carol Martinez', role: 'Product Manager', type: 'rockeye' },
      mainCategoryId: 'product',
      subCategoryId: 'product-feature',
      priority: 'medium',
      status: 'read',
      timestamp: '2024-01-18T16:20:00',
      hasAttachments: false,
      isStarred: false,
      messages: [
        {
          id: 'm6',
          sender: { name: 'Robert Taylor', role: 'EHS Manager', type: 'partner' },
          content: 'Our team would like to request a new feature for mobile incident reporting. We need the ability to capture photos and GPS location directly from the mobile app.',
          timestamp: '2024-01-18T16:20:00',
        }
      ]
    },
    {
      id: 'msg-5',
      threadId: 'thread-5',
      subject: 'Onboarding - Welcome to VectorEHS!',
      preview: 'Welcome to VectorEHS! We are excited to have you on board. Here is your onboarding checklist...',
      sender: { id: 'r5', name: 'Lisa Anderson', role: 'Customer Success Manager', type: 'rockeye' },
      recipient: { id: 'p5', name: 'James Wilson', role: 'CEO', type: 'partner', company: 'Compliance Plus', region: 'Latin America' },
      mainCategoryId: 'support',
      subCategoryId: 'support-onboarding',
      priority: 'high',
      status: 'read',
      timestamp: '2024-01-18T14:00:00',
      hasAttachments: true,
      isStarred: true,
      messages: [
        {
          id: 'm7',
          sender: { name: 'Lisa Anderson', role: 'Customer Success Manager', type: 'rockeye' },
          content: 'Welcome to VectorEHS! We are excited to have you on board. I\'ve attached your onboarding checklist and implementation timeline. Let\'s schedule a kickoff call this week!',
          timestamp: '2024-01-18T14:00:00',
          attachments: [
            { id: 'a4', name: 'Onboarding_Checklist.pdf', size: '890 KB', type: 'pdf' },
            { id: 'a5', name: 'Implementation_Timeline.xlsx', size: '245 KB', type: 'excel' }
          ]
        }
      ]
    },
    {
      id: 'msg-6',
      threadId: 'thread-6',
      subject: 'Project Update - Q1 Implementation',
      preview: 'Quick update on the Q1 implementation project. We have completed Phase 1 ahead of schedule...',
      sender: { id: 'r6', name: 'Frank Garcia', role: 'Implementation Lead', type: 'rockeye' },
      recipient: { id: 'p6', name: 'Jennifer Lee', role: 'Project Manager', type: 'partner', company: 'TechCorp Solutions', region: 'North America' },
      mainCategoryId: 'project',
      subCategoryId: 'project-update',
      priority: 'medium',
      status: 'read',
      timestamp: '2024-01-18T11:30:00',
      hasAttachments: false,
      isStarred: false,
      messages: [
        {
          id: 'm8',
          sender: { name: 'Frank Garcia', role: 'Implementation Lead', type: 'rockeye' },
          content: 'Quick update on the Q1 implementation project. We have completed Phase 1 ahead of schedule and are ready to move to Phase 2. Great work from your team!',
          timestamp: '2024-01-18T11:30:00',
        }
      ]
    },
    {
      id: 'msg-7',
      threadId: 'thread-7',
      subject: 'General Inquiry - Pricing Information',
      preview: 'Could you provide updated pricing information for additional user licenses?',
      sender: { id: 'p7', name: 'Daniel Martinez', role: 'Finance Director', type: 'partner', company: 'Global Industries', region: 'Asia Pacific' },
      recipient: { id: 'r7', name: 'Amy Thompson', role: 'Account Manager', type: 'rockeye' },
      mainCategoryId: 'general',
      subCategoryId: 'general-inquiry',
      priority: 'low',
      status: 'replied',
      timestamp: '2024-01-17T15:45:00',
      hasAttachments: false,
      isStarred: false,
      messages: [
        {
          id: 'm9',
          sender: { name: 'Daniel Martinez', role: 'Finance Director', type: 'partner' },
          content: 'Could you provide updated pricing information for additional user licenses? We are looking to add 10 more users.',
          timestamp: '2024-01-17T15:45:00',
        },
        {
          id: 'm10',
          sender: { name: 'Amy Thompson', role: 'Account Manager', type: 'rockeye' },
          content: 'Absolutely! I\'ll send over the pricing details and volume discount options within the hour.',
          timestamp: '2024-01-17T16:00:00',
        }
      ]
    },
    {
      id: 'msg-8',
      threadId: 'thread-8',
      subject: 'Lead Follow-up - Enterprise Opportunity',
      preview: 'Following up on our discussion regarding the enterprise implementation...',
      sender: { id: 'r8', name: 'Tom Anderson', role: 'Sales Executive', type: 'rockeye' },
      recipient: { id: 'p8', name: 'Karen White', role: 'VP Operations', type: 'partner', company: 'Manufacturing Corp', region: 'Middle East' },
      mainCategoryId: 'lead',
      subCategoryId: 'lead-followup',
      priority: 'high',
      status: 'unread',
      timestamp: '2024-01-19T11:00:00',
      hasAttachments: false,
      isStarred: false,
      messages: [
        {
          id: 'm11',
          sender: { name: 'Tom Anderson', role: 'Sales Executive', type: 'rockeye' },
          content: 'Following up on our discussion regarding the enterprise implementation. I\'d like to schedule a call with your technical team to discuss integration requirements.',
          timestamp: '2024-01-19T11:00:00',
        }
      ]
    },
  ];

  const [threads] = useState<Message[]>(mockThreads);
  const [selectedThread, setSelectedThread] = useState<Message | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMainCategory, setSelectedMainCategory] = useState<string>('general');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState('');

  // Get sub-category details
  const getSubCategoryDetails = (subCategoryId: string) => {
    for (const mainCat of mainCategories) {
      const subCat = mainCat.subCategories.find(sc => sc.id === subCategoryId);
      if (subCat) return subCat;
    }
    return null;
  };

  const getCategoryConfig = (categoryId: string) => {
    const configs: Record<string, { label: string; dotColor: string }> = {
      demo: { label: 'Demo Schedule', dotColor: 'bg-purple-500' },
      learning: { label: 'Learning', dotColor: 'bg-green-500' },
      support: { label: 'Support Ticket', dotColor: 'bg-red-500' },
      product: { label: 'Product Inquiry', dotColor: 'bg-indigo-500' },
      onboarding: { label: 'Onboarding', dotColor: 'bg-teal-500' },
      project: { label: 'Project', dotColor: 'bg-amber-500' },
      general: { label: 'General', dotColor: 'bg-gray-500' },
      escalation: { label: 'Escalation', dotColor: 'bg-orange-500' },
      lead: { label: 'Lead Related', dotColor: 'bg-blue-500' },
    };
    return configs[categoryId] || { label: categoryId, dotColor: 'bg-gray-500' };
  };

  const getPriorityConfig = (priority: Message['priority']) => {
    const configs = {
      urgent: { label: 'Urgent', dotColor: 'bg-red-500' },
      high: { label: 'High', dotColor: 'bg-orange-500' },
      medium: { label: 'Medium', dotColor: 'bg-amber-500' },
      low: { label: 'Low', dotColor: 'bg-blue-500' },
    };
    return configs[priority];
  };

  const getStatusConfig = (status: Message['status']) => {
    const configs = {
      unread: { label: 'Unread', dotColor: 'bg-blue-500' },
      read: { label: 'Read', dotColor: 'bg-gray-500' },
      replied: { label: 'Replied', dotColor: 'bg-green-500' },
      pending: { label: 'Pending', dotColor: 'bg-amber-500' },
      resolved: { label: 'Resolved', dotColor: 'bg-green-500' },
      closed: { label: 'Closed', dotColor: 'bg-gray-500' },
    };
    return configs[status];
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const handleSendReply = () => {
    if (!replyMessage.trim()) return;
    console.log('Sending reply:', replyMessage);
    setReplyMessage('');
  };

  // Calculate category counts
  const categoriesWithCounts = mainCategories.map(category => ({
    ...category,
    count: threads.filter(t => t.mainCategoryId === category.id).length,
    subCategories: category.subCategories.map(subCat => ({
      ...subCat,
      count: threads.filter(t => t.subCategoryId === subCat.id).length
    }))
  }));

  // Get current selected main category
  const currentMainCategory = categoriesWithCounts.find(c => c.id === selectedMainCategory);

  // Filter threads by search, main category, and sub-category
  const filteredThreads = threads.filter(thread => {
    // Main category filter
    if (thread.mainCategoryId !== selectedMainCategory) return false;
    
    // Sub-category filter
    if (selectedSubCategory && thread.subCategoryId !== selectedSubCategory) return false;
    
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        thread.subject.toLowerCase().includes(query) ||
        thread.preview.toLowerCase().includes(query) ||
        thread.sender.name.toLowerCase().includes(query) ||
        thread.sender.company?.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }
    
    return true;
  });

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <PageHeader
          title="Communication Hub"
          description={isAdmin
            ? 'Centralized communication center for all partner interactions'
            : 'Your communication with ROCKEYE team'}
          isDarkMode={isDarkMode}
          actionButtons={
            <>
              {isAdmin && (
                <button
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors border ${
                    isDarkMode
                      ? 'border-neutral-600 text-neutral-300 hover:bg-neutral-800'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <SettingsIcon className="w-4 h-4" strokeWidth={2} />
                  Manage Categories
                </button>
              )}
              <button
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
                New Message
              </button>
            </>
          }
        />

        {/* Gmail-style Tab Layout */}
        <div className={`h-[calc(100vh-200px)] rounded-xl border overflow-hidden flex flex-col ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
          
          {/* Category Tabs - Gmail Style */}
          <div className={`border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
            <div className="flex items-center overflow-x-auto">
              {categoriesWithCounts.filter(cat => cat.id !== 'all').map((category) => {
                const Icon = category.icon;
                const isSelected = selectedMainCategory === category.id;
                
                // Simplified tab labels
                const getTabLabel = (label: string) => {
                  const labelMap: Record<string, string> = {
                    'General Inquiry': 'General',
                    'Product Inquiry': 'Product',
                    'Lead Related': 'Lead',
                    'Learning & Training': 'Learning',
                    'Support Ticket': 'Support',
                    'Project Update': 'Project',
                    'Demo Schedule': 'Demo',
                    'Onboarding': 'Onboarding',
                    'Escalation': 'Escalation'
                  };
                  return labelMap[label] || label;
                };
                
                return (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedMainCategory(category.id);
                      setSelectedSubCategory(null); // Reset sub-category when changing main category
                    }}
                    className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                      isSelected
                        ? isDarkMode
                          ? 'border-white text-white'
                          : 'border-black text-slate-900'
                        : isDarkMode
                        ? 'border-transparent text-neutral-400 hover:text-neutral-300 hover:bg-neutral-750'
                        : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-sm font-medium">{getTabLabel(category.label)}</span>
                    {category.count > 0 && (
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                        isSelected
                          ? isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-900'
                          : isDarkMode ? 'bg-neutral-700 text-neutral-400' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {category.count}
                      </span>
                    )}
                  </button>
                );
              })}
              {isAdmin && (
                <button
                  className={`flex items-center gap-2 px-4 py-3 ml-auto transition-colors ${
                    isDarkMode ? 'text-neutral-400 hover:text-neutral-300' : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title="Manage Categories"
                >
                  <SettingsIcon className="w-4 h-4" strokeWidth={1.5} />
                </button>
              )}
            </div>
          </div>

          {/* Two-Panel Layout */}
          <div className="flex flex-1 overflow-hidden">
            {/* Left Panel - Message List */}
            <div className={`w-96 border-r overflow-y-auto ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <div className={`p-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {categoriesWithCounts.find(c => c.id === selectedMainCategory)?.label || 'Messages'}
                    <span className={`ml-2 text-xs font-normal ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      ({filteredThreads.length})
                    </span>
                  </h3>
                </div>
                {/* Search within category */}
                <div className="relative">
                  <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search in ${categoriesWithCounts.find(c => c.id === selectedMainCategory)?.label || 'messages'}...`}
                    className={`w-full pl-9 pr-3 py-2 rounded-lg border outline-none transition-colors text-sm ${
                      isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500 focus:border-neutral-600'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300'
                    }`}
                  />
                </div>
              </div>
              
              {filteredThreads.map((thread) => {
                const isSelected = selectedThread?.id === thread.id;

                return (
                  <div
                    key={thread.id}
                    onClick={() => setSelectedThread(thread)}
                    className={`p-4 border-b cursor-pointer transition-colors ${
                      isSelected
                        ? isDarkMode
                          ? 'bg-neutral-700 border-neutral-600'
                          : 'bg-slate-50 border-slate-200'
                        : isDarkMode
                        ? 'border-neutral-700 hover:bg-neutral-750'
                        : 'border-slate-100 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <h4 className={`font-medium truncate text-sm ${
                          thread.status === 'unread' 
                            ? isDarkMode ? 'text-white' : 'text-slate-900'
                            : isDarkMode ? 'text-neutral-300' : 'text-slate-700'
                        }`}>
                          {thread.subject}
                        </h4>
                        {thread.status === 'unread' && (
                          <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                        )}
                      </div>
                      {thread.isStarred && (
                        <Star className={`w-3.5 h-3.5 flex-shrink-0 ml-2 ${isDarkMode ? 'text-amber-400 fill-amber-400' : 'text-amber-500 fill-amber-500'}`} strokeWidth={1.5} />
                      )}
                    </div>

                    {/* Partner Company & Region - Admin Only */}
                    {isAdmin && thread.sender.type === 'partner' && (thread.sender.company || thread.sender.region) && (
                      <div className="flex items-center gap-1.5 mb-2">
                        {thread.sender.company && (
                          <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs ${
                            isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                          }`}>
                            <div className="w-1 h-1 rounded-full bg-purple-500" />
                            {thread.sender.company}
                          </div>
                        )}
                        {thread.sender.region && (
                          <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs ${
                            isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                          }`}>
                            <div className="w-1 h-1 rounded-full bg-blue-500" />
                            {thread.sender.region}
                          </div>
                        )}
                      </div>
                    )}

                    <p className={`text-sm mb-2 line-clamp-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      {thread.preview}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                          thread.sender.type === 'rockeye'
                            ? isDarkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700'
                            : isDarkMode ? 'bg-purple-500/20 text-purple-400' : 'bg-purple-100 text-purple-700'
                        }`}>
                          {thread.sender.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="min-w-0">
                          <div className={`text-xs font-medium truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {thread.sender.name}
                          </div>
                          {isAdmin && thread.sender.company && (
                            <div className={`text-xs truncate ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              {thread.sender.company}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {thread.hasAttachments && (
                          <Paperclip className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                        )}
                        <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          {formatTimestamp(thread.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredThreads.length === 0 && (
                <div className={`p-12 text-center ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`}>
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" strokeWidth={1.5} />
                  <p className="text-sm">No conversations in this category</p>
                </div>
              )}
            </div>

            {/* Right Panel - Message Detail */}
            {selectedThread ? (
              <div className="flex-1 flex flex-col">
                {/* Thread Header */}
                <div className={`p-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {selectedThread.subject}
                      </h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        {(() => {
                          const subCat = getSubCategoryDetails(selectedThread.subCategoryId);
                          return subCat ? (
                            <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full border text-xs ${
                              isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                            }`}>
                              <div className={`w-1.5 h-1.5 rounded-full ${subCat.dotColor}`} />
                              {subCat.label}
                            </div>
                          ) : null;
                        })()}
                        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full border text-xs ${
                          isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${getPriorityConfig(selectedThread.priority).dotColor}`} />
                          {getPriorityConfig(selectedThread.priority).label}
                        </div>
                        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full border text-xs ${
                          isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${getStatusConfig(selectedThread.status).dotColor}`} />
                          {getStatusConfig(selectedThread.status).label}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className={`p-2 rounded-lg transition-colors ${
                        isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                      }`}>
                        <Star className={`w-4 h-4 ${selectedThread.isStarred ? 'fill-amber-400 text-amber-400' : ''}`} strokeWidth={1.5} />
                      </button>
                      <button className={`p-2 rounded-lg transition-colors ${
                        isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                      }`}>
                        <Archive className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                      <button className={`p-2 rounded-lg transition-colors ${
                        isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                      }`}>
                        <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>

                  {/* Participants */}
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-500'}>From:</span>
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                          selectedThread.sender.type === 'rockeye'
                            ? isDarkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700'
                            : isDarkMode ? 'bg-purple-500/20 text-purple-400' : 'bg-purple-100 text-purple-700'
                        }`}>
                          {selectedThread.sender.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>
                          {selectedThread.sender.name}
                        </span>
                        <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-500'}>
                          ({selectedThread.sender.role})
                        </span>
                        {selectedThread.sender.company && (
                          <span className={`px-2 py-0.5 rounded-full text-xs ${
                            isDarkMode ? 'bg-neutral-700 text-neutral-400' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {selectedThread.sender.company}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {selectedThread.messages.map((message) => (
                    <div key={message.id} className="flex gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${
                        message.sender.type === 'rockeye'
                          ? isDarkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700'
                          : isDarkMode ? 'bg-purple-500/20 text-purple-400' : 'bg-purple-100 text-purple-700'
                      }`}>
                        {message.sender.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {message.sender.name}
                          </span>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            {formatTimestamp(message.timestamp)}
                          </span>
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                          {message.content}
                        </div>
                        {message.attachments && message.attachments.length > 0 && (
                          <div className="mt-3 space-y-2">
                            {message.attachments.map((attachment) => (
                              <div
                                key={attachment.id}
                                className={`flex items-center gap-3 p-3 rounded-lg border ${
                                  isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                                }`}
                              >
                                <Paperclip className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                                <div className="flex-1 min-w-0">
                                  <div className={`text-sm font-medium truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    {attachment.name}
                                  </div>
                                  <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                    {attachment.size}
                                  </div>
                                </div>
                                <button className={`p-1.5 rounded-lg transition-colors ${
                                  isDarkMode ? 'hover:bg-neutral-800 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                                }`}>
                                  <Download className="w-4 h-4" strokeWidth={1.5} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reply Section */}
                <div className={`p-4 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                  <div className={`rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-white border-slate-200'}`}>
                    <textarea
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      placeholder="Type your reply..."
                      rows={4}
                      className={`w-full px-4 py-3 bg-transparent outline-none resize-none ${
                        isDarkMode ? 'text-white placeholder-neutral-500' : 'text-slate-900 placeholder-slate-400'
                      }`}
                    />
                    <div className={`flex items-center justify-between px-4 py-3 border-t ${
                      isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                    }`}>
                      <div className="flex items-center gap-2">
                        <button className={`p-2 rounded-lg transition-colors ${
                          isDarkMode ? 'hover:bg-neutral-800 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                        }`}>
                          <Paperclip className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                        <button className={`p-2 rounded-lg transition-colors ${
                          isDarkMode ? 'hover:bg-neutral-800 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                        }`}>
                          <ImageIcon className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                      <button
                        onClick={handleSendReply}
                        disabled={!replyMessage.trim()}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                          replyMessage.trim()
                            ? isDarkMode
                              ? 'bg-white text-black hover:bg-neutral-200'
                              : 'bg-black text-white hover:bg-gray-800'
                            : isDarkMode
                            ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <Send className="w-4 h-4" strokeWidth={2} />
                        Send Reply
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className={`flex-1 flex items-center justify-center ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`}>
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" strokeWidth={1.5} />
                  <p className="text-sm">Select a conversation to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}