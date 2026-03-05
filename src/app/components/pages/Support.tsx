import { useState } from 'react';
import {
  HeadphonesIcon, MessageCircle, Mail, Search, Plus, Ticket, Clock,
  CheckCircle, AlertCircle, MessageSquare, ChevronRight, Package,
  TrendingUp, GraduationCap, HelpCircle, X, Paperclip, Send, Upload
} from 'lucide-react';
import { PageHeader } from '../common/PageHeader';

interface SupportProps {
  isDarkMode: boolean;
  onNavigate?: (page: string) => void;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  productId?: string;
  productName?: string;
}

interface Ticket {
  id: string;
  ticketNumber: string;
  subject: string;
  category: 'general' | 'product' | 'lead' | 'project';
  status: 'open' | 'replied' | 'pending' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: string;
  lastUpdate: string;
  productName?: string;
  leadName?: string;
  projectName?: string;
}

export function Support({ isDarkMode, onNavigate }: SupportProps) {
  const [activeTab, setActiveTab] = useState<'faq' | 'tickets'>('faq');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<string>('all');
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [showChatSupport, setShowChatSupport] = useState(false);

  // New Ticket Form State
  const [newTicket, setNewTicket] = useState({
    subject: '',
    category: 'general' as 'general' | 'product' | 'lead' | 'project',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent',
    description: '',
    productId: '',
    leadId: '',
    projectId: '',
    attachments: [] as File[]
  });

  // Real Products from Products page
  const products = [
    // Suites
    { id: 'oil-gas', name: 'Oil & Gas Downs Stream', category: 'Suites' },
    { id: 'manufacturing', name: 'Manufacturing Suite', category: 'Suites' },
    { id: 'business', name: 'Business Suite', category: 'Suites' },
    { id: 'supply-chain', name: 'Supply Chain Suite', category: 'Suites' },
    // Solutions
    { id: 'financial', name: 'Financial Accounting', category: 'Solutions' },
    { id: 'hr', name: 'Human Resource', category: 'Solutions' },
    { id: 'procurement', name: 'Procurement', category: 'Solutions' },
    { id: 'inventory', name: 'Inventory & Warehouse', category: 'Solutions' },
    { id: 'production', name: 'Production', category: 'Solutions' },
    { id: 'transport', name: 'Transport Management', category: 'Solutions' },
    { id: 'sales-invoicing', name: 'Sales & Invoicing', category: 'Solutions' },
    { id: 'maintenance', name: 'Maintenance & Service', category: 'Solutions' },
    { id: 'commerce', name: 'Multi Vendor Commerce', category: 'Solutions' },
    { id: 'sales-distribution', name: 'Sales & Distribution [Oil & Gas]', category: 'Solutions' },
    { id: 'fluid-terminal', name: 'Fluid Terminal Management', category: 'Solutions' },
    { id: 'smart-station', name: 'Smart Station', category: 'Solutions' },
    // Utilities
    { id: 'vehicle', name: 'Vehicle Tracking', category: 'Utilities' },
    { id: 'remote', name: 'Remote Assist', category: 'Utilities' },
    { id: 'document', name: 'Document Management', category: 'Utilities' },
    { id: 'attendance', name: 'Attendance Management', category: 'Utilities' },
    { id: 'visitor', name: 'Visitor Management', category: 'Utilities' },
    { id: 'asset', name: 'Asset Management', category: 'Utilities' },
  ];

  // Mock FAQs
  const allFAQs: FAQ[] = [
    {
      id: 'faq-1',
      question: 'How do I configure production workflows?',
      answer: 'To configure production workflows, navigate to Settings > Production > Work Orders. From there, you can customize approval chains, notification rules, and escalation paths. You can also set up automatic assignment based on work order type and priority.',
      category: 'Product Setup',
      productId: 'production',
      productName: 'Production'
    },
    {
      id: 'faq-2',
      question: 'What are the system requirements for Smart Station?',
      answer: 'Smart Station requires: Modern web browser (Chrome, Firefox, Safari, Edge), minimum 4GB RAM, stable internet connection with at least 5 Mbps speed. For mobile app: iOS 13+ or Android 8.0+, 100MB storage space. Supports fuel pump integration.',
      category: 'Technical',
      productId: 'smart-station',
      productName: 'Smart Station'
    },
    {
      id: 'faq-3',
      question: 'How can I export compliance reports in ComplianceTracker?',
      answer: 'Go to Reports > Compliance Dashboard, select the date range and compliance standards you want to include. Click "Export" and choose your format (PDF, Excel, or CSV). You can also schedule automated reports to be sent via email.',
      category: 'Reports',
      productId: 'inventory',
      productName: 'Inventory & Warehouse'
    },
    {
      id: 'faq-4',
      question: 'How do I set up user permissions and roles in HR module?',
      answer: 'Navigate to Settings > User Management > Roles & Permissions. You can create custom roles or use predefined templates (Admin, Manager, User, Viewer). Assign specific permissions for each HR module and feature.',
      category: 'User Management',
      productId: 'hr',
      productName: 'Human Resource'
    },
    {
      id: 'faq-5',
      question: 'Can I integrate RiskGuard with existing systems?',
      answer: 'Yes, RiskGuard offers REST APIs and pre-built integrations with popular platforms like SAP, Oracle, Salesforce, and Microsoft 365. You can also use webhooks for real-time data synchronization. Contact support for custom integration requirements.',
      category: 'Integration',
      productId: 'prod-4',
      productName: 'RiskGuard'
    },
    {
      id: 'faq-6',
      question: 'How do I track incident investigation progress in IncidentPro?',
      answer: 'Open the incident record and navigate to the Investigation tab. You\'ll see the investigation timeline, assigned investigators, evidence collected, witness statements, and root cause analysis. Use the status indicators to track progress: Open, Under Investigation, Review Pending, or Closed.',
      category: 'Incident Management',
      productId: 'prod-5',
      productName: 'IncidentPro'
    },
    {
      id: 'faq-7',
      question: 'What training resources are available for new users?',
      answer: 'We offer: Video tutorials in the Learning Hub, interactive product tours, live onboarding sessions (scheduled through your account manager), comprehensive documentation, and quarterly webinars. You can also join our community forum to learn from other users.',
      category: 'Training',
      productId: 'prod-1',
      productName: 'VectorEHS Enterprise'
    },
    {
      id: 'faq-8',
      question: 'How do I customize dashboards and widgets?',
      answer: 'Click on "Customize Dashboard" in the top-right corner. You can add/remove widgets, resize them, and arrange them as needed. Choose from 50+ pre-built widgets or create custom widgets using our widget builder. Save multiple dashboard layouts for different roles.',
      category: 'Customization',
      productId: 'prod-2',
      productName: 'SafetySync Pro'
    },
    {
      id: 'faq-9',
      question: 'What mobile capabilities does the platform offer?',
      answer: 'All products include native mobile apps (iOS & Android) with offline capabilities. Users can: Report incidents, Complete inspections, View assignments, Access documents, Take photos/videos, and Use voice-to-text. Data syncs automatically when connection is restored.',
      category: 'Mobile',
      productId: 'prod-1',
      productName: 'VectorEHS Enterprise'
    },
    {
      id: 'faq-10',
      question: 'How secure is my data?',
      answer: 'We implement enterprise-grade security: 256-bit encryption at rest and in transit, SOC 2 Type II certified, ISO 27001 compliant, Regular penetration testing, Multi-factor authentication, Role-based access control, and Annual security audits. Data is hosted in secure data centers with 99.99% uptime SLA.',
      category: 'Security',
      productId: 'prod-3',
      productName: 'ComplianceTracker'
    },
    {
      id: 'faq-11',
      question: 'Can I import data from my existing system?',
      answer: 'Yes, we support bulk data imports via Excel/CSV templates. Our implementation team will help you map your existing data fields to our system. We also offer data migration services for complex scenarios. Typical migration takes 2-4 weeks depending on data volume.',
      category: 'Data Migration',
      productId: 'prod-4',
      productName: 'RiskGuard'
    },
    {
      id: 'faq-12',
      question: 'What reporting and analytics capabilities are available?',
      answer: 'Built-in analytics include: Real-time dashboards, Trend analysis, Predictive analytics, Custom report builder, Scheduled reports, KPI tracking, Benchmarking tools, and Export to Excel/PDF. Advanced analytics module available for enterprise clients.',
      category: 'Analytics',
      productId: 'prod-5',
      productName: 'IncidentPro'
    }
  ];

  // Mock Recent Tickets
  const recentTickets: Ticket[] = [
    {
      id: 'tick-1',
      ticketNumber: 'TKT-2024-0342',
      subject: 'Unable to export compliance reports',
      category: 'product',
      status: 'replied',
      priority: 'high',
      createdAt: '2024-01-23T14:30:00',
      lastUpdate: '2024-01-24T09:15:00',
      productName: 'Inventory & Warehouse'
    },
    {
      id: 'tick-2',
      ticketNumber: 'TKT-2024-0338',
      subject: 'Request help with Q4 Partnership Strategy',
      category: 'project',
      status: 'open',
      priority: 'medium',
      createdAt: '2024-01-22T11:20:00',
      lastUpdate: '2024-01-22T11:20:00',
      projectName: 'Q4 Partnership Strategy'
    },
    {
      id: 'tick-3',
      ticketNumber: 'TKT-2024-0335',
      subject: 'Integration setup assistance needed',
      category: 'product',
      status: 'pending',
      priority: 'medium',
      createdAt: '2024-01-21T16:45:00',
      lastUpdate: '2024-01-23T10:30:00',
      productName: 'RiskGuard'
    },
    {
      id: 'tick-4',
      ticketNumber: 'TKT-2024-0329',
      subject: 'Lead qualification criteria clarification',
      category: 'lead',
      status: 'resolved',
      priority: 'low',
      createdAt: '2024-01-20T09:15:00',
      lastUpdate: '2024-01-21T14:20:00'
    },
    {
      id: 'tick-5',
      ticketNumber: 'TKT-2024-0321',
      subject: 'Mobile app login issue',
      category: 'product',
      status: 'closed',
      priority: 'urgent',
      createdAt: '2024-01-18T08:30:00',
      lastUpdate: '2024-01-19T15:45:00',
      productName: 'Smart Station'
    }
  ];

  // Filter FAQs
  const filteredFAQs = allFAQs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProduct = selectedProduct === 'all' || faq.productId === selectedProduct;
    return matchesSearch && matchesProduct;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'replied': return 'text-green-600 bg-green-50 border-green-200';
      case 'pending': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'resolved': return 'text-teal-600 bg-teal-50 border-teal-200';
      case 'closed': return 'text-gray-600 bg-gray-50 border-gray-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'text-red-600';
      case 'high': return 'text-orange-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  const handleCreateTicket = () => {
    console.log('Creating ticket:', newTicket);
    setShowNewTicketModal(false);
    // Reset form
    setNewTicket({
      subject: '',
      category: 'general',
      priority: 'medium',
      description: '',
      productId: '',
      leadId: '',
      projectId: '',
      attachments: []
    });
    // Navigate to communication support tab
    if (onNavigate) {
      onNavigate('communication');
    }
  };

  const handleTicketClick = (ticketId: string) => {
    // Navigate to Communication Hub -> Support tab with specific ticket
    if (onNavigate) {
      onNavigate('communication');
    }
  };

  return (
    <div className={`flex-1 overflow-y-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <PageHeader
          title="Support Center"
          description="Get help with products, access FAQs, and manage support tickets"
          isDarkMode={isDarkMode}
          actionButtons={
            <>
              <button
                onClick={() => setShowChatSupport(true)}
                className={`h-9 px-4 rounded-lg text-sm font-medium transition-colors border ${
                  isDarkMode
                    ? 'bg-neutral-800 text-white border-neutral-700 hover:bg-neutral-700'
                    : 'bg-white text-black border-slate-300 hover:bg-slate-50'
                }`}
              >
                <MessageCircle className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
                Chat Support
              </button>
              <button
                onClick={() => setShowNewTicketModal(true)}
                className="h-9 px-4 rounded-lg bg-black text-white text-sm font-medium hover:bg-neutral-800 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" strokeWidth={1.5} />
                Open New Ticket
              </button>
            </>
          }
        />

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div 
            onClick={() => setShowChatSupport(true)}
            className={`p-6 rounded-xl border text-center transition-all cursor-pointer ${
              isDarkMode 
                ? 'bg-neutral-800 border-neutral-700 hover:border-blue-500' 
                : 'bg-white border-slate-200 hover:border-blue-500'
            }`}
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 ${
              isDarkMode ? 'bg-blue-500/20' : 'bg-blue-100'
            }`}>
              <HeadphonesIcon className={`w-6 h-6 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} strokeWidth={1.5} />
            </div>
            <h3 className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>Live Chat Support</h3>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Get instant help from our team
            </p>
          </div>

          <div className={`p-6 rounded-xl border text-center ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 ${
              isDarkMode ? 'bg-green-500/20' : 'bg-green-100'
            }`}>
              <MessageCircle className={`w-6 h-6 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} strokeWidth={1.5} />
            </div>
            <h3 className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>Community Forum</h3>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Ask questions and share knowledge
            </p>
          </div>

          <div className={`p-6 rounded-xl border text-center ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 ${
              isDarkMode ? 'bg-purple-500/20' : 'bg-purple-100'
            }`}>
              <Mail className={`w-6 h-6 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} strokeWidth={1.5} />
            </div>
            <h3 className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>Email Support</h3>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              support@rockeye.com
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className={`flex gap-1 mb-6 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
          <button
            onClick={() => setActiveTab('faq')}
            className={`px-4 py-2 text-sm font-medium transition-colors relative ${
              activeTab === 'faq'
                ? isDarkMode ? 'text-white' : 'text-black'
                : isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-600 hover:text-black'
            }`}
          >
            <HelpCircle className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
            FAQs
            {activeTab === 'faq' && (
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                isDarkMode ? 'bg-white' : 'bg-black'
              }`} />
            )}
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-4 py-2 text-sm font-medium transition-colors relative ${
              activeTab === 'tickets'
                ? isDarkMode ? 'text-white' : 'text-black'
                : isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-600 hover:text-black'
            }`}
          >
            <Ticket className="w-4 h-4 inline mr-2" strokeWidth={1.5} />
            My Tickets
            {activeTab === 'tickets' && (
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                isDarkMode ? 'bg-white' : 'bg-black'
              }`} />
            )}
          </button>
        </div>

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <div className="space-y-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                  isDarkMode ? 'text-neutral-400' : 'text-slate-400'
                }`} strokeWidth={1.5} />
                <input
                  type="text"
                  placeholder="Search FAQs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2 rounded-lg text-sm border ${
                    isDarkMode
                      ? 'bg-neutral-800 border-neutral-700 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-black placeholder-slate-400'
                  }`}
                />
              </div>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className={`px-4 py-2 rounded-lg text-sm border ${
                  isDarkMode
                    ? 'bg-neutral-800 border-neutral-700 text-white'
                    : 'bg-white border-slate-200 text-black'
                }`}
              >
                <option value="all">All Products</option>
                {products.map(product => (
                  <option key={product.id} value={product.id}>{product.name}</option>
                ))}
              </select>
            </div>

            {/* FAQ List */}
            <div className="space-y-3">
              {filteredFAQs.length > 0 ? (
                filteredFAQs.map((faq, index) => (
                  <details
                    key={faq.id}
                    className={`group rounded-xl border ${
                      isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}
                  >
                    <summary className={`p-4 cursor-pointer list-none flex items-start justify-between ${
                      isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'
                    } transition-colors rounded-xl`}>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className={`font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>
                            {faq.question}
                          </h3>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs border ${
                            isDarkMode ? 'border-neutral-600 text-neutral-300' : 'border-slate-200 text-slate-600'
                          }`}>
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            {faq.productName}
                          </span>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            {faq.category}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className={`w-5 h-5 shrink-0 ml-2 transition-transform group-open:rotate-90 ${
                        isDarkMode ? 'text-neutral-400' : 'text-slate-400'
                      }`} strokeWidth={1.5} />
                    </summary>
                    <div className={`px-4 pb-4 pt-2 border-t ${
                      isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                    }`}>
                      <p className={`text-sm leading-relaxed ${
                        isDarkMode ? 'text-neutral-300' : 'text-slate-700'
                      }`}>
                        {faq.answer}
                      </p>
                    </div>
                  </details>
                ))
              ) : (
                <div className={`text-center py-12 rounded-xl border ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}>
                  <HelpCircle className={`w-12 h-12 mx-auto mb-3 ${
                    isDarkMode ? 'text-neutral-600' : 'text-slate-300'
                  }`} strokeWidth={1.5} />
                  <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    No FAQs found matching your search
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tickets Tab */}
        {activeTab === 'tickets' && (
          <div className="space-y-6">
            {/* Recent Tickets */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Recent Tickets
                </h2>
                <button
                  onClick={() => onNavigate && onNavigate('communication')}
                  className={`text-sm font-medium flex items-center gap-1 transition-colors ${
                    isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                  }`}
                >
                  View all
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="space-y-3">
                {recentTickets.map(ticket => (
                  <div
                    key={ticket.id}
                    onClick={() => handleTicketClick(ticket.id)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      isDarkMode
                        ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-xs font-mono ${
                            isDarkMode ? 'text-neutral-400' : 'text-slate-500'
                          }`}>
                            {ticket.ticketNumber}
                          </span>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs border ${
                            getStatusColor(ticket.status)
                          }`}>
                            {ticket.status === 'open' && <AlertCircle className="w-3 h-3" strokeWidth={2} />}
                            {ticket.status === 'replied' && <MessageSquare className="w-3 h-3" strokeWidth={2} />}
                            {ticket.status === 'pending' && <Clock className="w-3 h-3" strokeWidth={2} />}
                            {ticket.status === 'resolved' && <CheckCircle className="w-3 h-3" strokeWidth={2} />}
                            {ticket.status === 'closed' && <CheckCircle className="w-3 h-3" strokeWidth={2} />}
                            {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                          </span>
                          <span className={`w-1 h-1 rounded-full ${getPriorityColor(ticket.priority)}`} />
                          <span className={`text-xs capitalize ${getPriorityColor(ticket.priority)}`}>
                            {ticket.priority}
                          </span>
                        </div>
                        <h3 className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
                          {ticket.subject}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          {ticket.productName && (
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border ${
                              isDarkMode ? 'border-neutral-600 text-neutral-300' : 'border-slate-200 text-slate-600'
                            }`}>
                              <Package className="w-3 h-3" strokeWidth={1.5} />
                              {ticket.productName}
                            </span>
                          )}
                          <span className={`inline-flex items-center gap-1 ${
                            isDarkMode ? 'text-neutral-400' : 'text-slate-500'
                          }`}>
                            {ticket.category === 'product' && <Package className="w-3 h-3" strokeWidth={1.5} />}
                            {ticket.category === 'lead' && <TrendingUp className="w-3 h-3" strokeWidth={1.5} />}
                            {ticket.category === 'project' && <Ticket className="w-3 h-3" strokeWidth={1.5} />}
                            {ticket.category === 'general' && <MessageCircle className="w-3 h-3" strokeWidth={1.5} />}
                            {ticket.category.charAt(0).toUpperCase() + ticket.category.slice(1)}
                          </span>
                          <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-400'}>
                            Updated {new Date(ticket.lastUpdate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className={`w-5 h-5 shrink-0 ${
                        isDarkMode ? 'text-neutral-500' : 'text-slate-400'
                      }`} strokeWidth={1.5} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* New Ticket Modal */}
      {showNewTicketModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowNewTicketModal(false)} />
          <div className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50 rounded-xl shadow-2xl ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`flex items-center justify-between p-6 border-b ${
              isDarkMode ? 'border-neutral-700' : 'border-slate-200'
            }`}>
              <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>
                Open New Support Ticket
              </h2>
              <button
                onClick={() => setShowNewTicketModal(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 max-h-[calc(100vh-200px)] overflow-y-auto">
              <div className="space-y-4">
                {/* Subject */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={newTicket.subject}
                    onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                    placeholder="Brief description of your issue"
                    className={`w-full px-3 py-2 rounded-lg text-sm border ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-300 text-black placeholder-slate-400'
                    }`}
                  />
                </div>

                {/* Category and Priority */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      Category *
                    </label>
                    <select
                      value={newTicket.category}
                      onChange={(e) => setNewTicket({ ...newTicket, category: e.target.value as any })}
                      className={`w-full px-3 py-2 rounded-lg text-sm border ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-300 text-black'
                      }`}
                    >
                      <option value="general">General</option>
                      <option value="product">Product</option>
                      <option value="lead">Lead</option>
                      <option value="project">Project</option>
                    </select>
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      Priority *
                    </label>
                    <select
                      value={newTicket.priority}
                      onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value as any })}
                      className={`w-full px-3 py-2 rounded-lg text-sm border ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-300 text-black'
                      }`}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                </div>

                {/* Product (if product category) */}
                {newTicket.category === 'product' && (
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      Related Product *
                    </label>
                    <select
                      value={newTicket.productId}
                      onChange={(e) => setNewTicket({ ...newTicket, productId: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg text-sm border ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-300 text-black'
                      }`}
                    >
                      <option value="">Select a product</option>
                      {products.map(product => (
                        <option key={product.id} value={product.id}>{product.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Lead (if lead category) */}
                {newTicket.category === 'lead' && (
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      Related Lead *
                    </label>
                    <select
                      value={newTicket.leadId}
                      onChange={(e) => setNewTicket({ ...newTicket, leadId: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg text-sm border ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-300 text-black'
                      }`}
                    >
                      <option value="">Select a lead</option>
                      <option value="lead-1">TechStart Inc. - Sarah Johnson</option>
                      <option value="lead-2">Global Solutions Ltd. - Michael Chen</option>
                      <option value="lead-3">InnovateCorp - Emily Davis</option>
                      <option value="lead-4">NextGen Systems - James Wilson</option>
                      <option value="lead-5">FutureTech Partners - Lisa Anderson</option>
                    </select>
                  </div>
                )}

                {/* Project (if project category) */}
                {newTicket.category === 'project' && (
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      Related Project *
                    </label>
                    <select
                      value={newTicket.projectId}
                      onChange={(e) => setNewTicket({ ...newTicket, projectId: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg text-sm border ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-300 text-black'
                      }`}
                    >
                      <option value="">Select a project</option>
                      <option value="proj-1">Q4 Partnership Strategy</option>
                      <option value="proj-2">Product Launch Campaign</option>
                      <option value="proj-3">Customer Onboarding Initiative</option>
                      <option value="proj-4">Platform Integration Project</option>
                      <option value="proj-5">Regional Expansion Planning</option>
                    </select>
                  </div>
                )}

                {/* Description */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    Description *
                  </label>
                  <textarea
                    value={newTicket.description}
                    onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                    placeholder="Provide detailed information about your issue or request"
                    rows={6}
                    className={`w-full px-3 py-2 rounded-lg text-sm border resize-none ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-300 text-black placeholder-slate-400'
                    }`}
                  />
                </div>

                {/* Attachments */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    Attachments
                  </label>
                  <div className={`border-2 border-dashed rounded-lg p-4 ${
                    isDarkMode ? 'border-neutral-600' : 'border-slate-300'
                  }`}>
                    <input
                      type="file"
                      multiple
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []);
                        setNewTicket({ ...newTicket, attachments: files });
                      }}
                      className="hidden"
                      id="support-ticket-file-upload"
                    />
                    <label
                      htmlFor="support-ticket-file-upload"
                      className={`flex flex-col items-center cursor-pointer ${
                        isDarkMode ? 'text-neutral-400' : 'text-slate-600'
                      }`}
                    >
                      <Upload className="w-8 h-8 mb-2" strokeWidth={1.5} />
                      <p className="text-sm font-medium">Click to upload files</p>
                      <p className="text-xs mt-1">or drag and drop</p>
                      <p className="text-xs mt-1">PNG, JPG, PDF, DOC (max. 10MB each)</p>
                    </label>
                    {newTicket.attachments.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {newTicket.attachments.map((file, index) => (
                          <div
                            key={index}
                            className={`flex items-center justify-between p-2 rounded ${
                              isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <Paperclip className="w-4 h-4" strokeWidth={1.5} />
                              <span className="text-sm">{file.name}</span>
                              <span className={`text-xs ${
                                isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                              }`}>
                                ({(file.size / 1024).toFixed(1)} KB)
                              </span>
                            </div>
                            <button
                              onClick={() => {
                                const newFiles = newTicket.attachments.filter((_, i) => i !== index);
                                setNewTicket({ ...newTicket, attachments: newFiles });
                              }}
                              className={`p-1 rounded transition-colors ${
                                isDarkMode ? 'hover:bg-neutral-600' : 'hover:bg-slate-200'
                              }`}
                            >
                              <X className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className={`flex items-center justify-end gap-3 p-6 border-t ${
              isDarkMode ? 'border-neutral-700' : 'border-slate-200'
            }`}>
              <button
                onClick={() => setShowNewTicketModal(false)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                  isDarkMode
                    ? 'bg-neutral-700 text-white border-neutral-600 hover:bg-neutral-600'
                    : 'bg-white text-black border-slate-300 hover:bg-slate-50'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleCreateTicket}
                disabled={!newTicket.subject || !newTicket.description}
                className={`px-4 py-2 rounded-lg bg-black text-white text-sm font-medium transition-colors flex items-center gap-2 ${
                  !newTicket.subject || !newTicket.description
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-neutral-800'
                }`}
              >
                <Send className="w-4 h-4" strokeWidth={1.5} />
                Submit Ticket
              </button>
            </div>
          </div>
        </>
      )}

      {/* Chat Support Modal */}
      {showChatSupport && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowChatSupport(false)} />
          <div className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[600px] z-50 rounded-xl shadow-2xl flex flex-col ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`flex items-center justify-between p-6 border-b ${
              isDarkMode ? 'border-neutral-700' : 'border-slate-200'
            }`}>
              <div>
                <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>
                  Live Chat Support
                </h2>
                <p className={`text-sm mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Our team typically responds within 2 minutes
                </p>
              </div>
              <button
                onClick={() => setShowChatSupport(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 p-6 overflow-y-auto">
              <div className="text-center py-12">
                <HeadphonesIcon className={`w-16 h-16 mx-auto mb-4 ${
                  isDarkMode ? 'text-neutral-600' : 'text-slate-300'
                }`} strokeWidth={1.5} />
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Chat support will be available here
                </p>
              </div>
            </div>

            <div className={`p-4 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className={`flex-1 px-3 py-2 rounded-lg text-sm border ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-300 text-black placeholder-slate-400'
                  }`}
                />
                <button className="px-4 py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-neutral-800 transition-colors">
                  <Send className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
