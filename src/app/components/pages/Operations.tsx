import React, { useState } from 'react';
import { 
  Users, Building2, Briefcase, Plus, Grid3x3, List,
  Phone, Mail, MapPin, Globe, TrendingUp, MoreVertical,
  Edit, Trash2, Star, Tag, ExternalLink, Calendar,
  DollarSign, Target, Eye, Send, UserPlus, MessageSquare,
  FileText, Clock, Circle, X, Lock, Hash
} from 'lucide-react';
import { PageHeader } from '../common/PageHeader';
import { NewLeadForm } from '../forms/NewLeadForm';

interface OperationsProps {
  isDarkMode: boolean;
  onNavigate?: (page: string) => void;
}

interface AdvancedFilter {
  id: string;
  whereId: string;
  whereLabel: string;
  whatId: string;
  whatLabel: string;
}

interface FilterDimension {
  id: string;
  label: string;
  values: Array<{ id: string; label: string; }>;
}

export function Operations({ isDarkMode, onNavigate }: OperationsProps) {
  const [selectedStage, setSelectedStage] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [appliedFilters, setAppliedFilters] = useState<AdvancedFilter[]>([]);
  const [showNewLeadForm, setShowNewLeadForm] = useState(false);
  const [leadsData, setLeadsData] = useState([
    {
      id: 'L001',
      leadNumber: 'NORTHAMERICA/0126/0001',
      name: 'Acme Corporation',
      contactPerson: 'John Smith',
      email: 'john.smith@acme.com',
      phone: '+1 (555) 123-4567',
      title: 'CTO',
      source: 'Website',
      stage: 'new',
      priority: 'high',
      value: 45000,
      assignedTo: 'Sarah Johnson',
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
        industry: 'Technology',
        size: '500-1000',
        website: 'www.acme.com'
      },
      requirementName: 'Enterprise ERP Solution',
      productInterest: 'Financial Management, HR Suite'
    },
    {
      id: 'L002',
      leadNumber: 'NORTHAMERICA/0126/0002',
      name: 'TechStart Inc',
      contactPerson: 'Emily Chen',
      email: 'emily@techstart.io',
      phone: '+1 (555) 234-5678',
      title: 'VP of Operations',
      source: 'Referral',
      stage: 'qualified',
      priority: 'medium',
      value: 32000,
      assignedTo: 'Mike Davis',
      region: 'North America',
      country: 'Canada',
      countryCode: 'CA',
      createdDate: '2024-01-08',
      lockStartDate: '2024-01-08',
      lockPeriodDays: 90,
      lockExtensionDays: 30,
      lastActivity: '1 day ago',
      tags: ['SMB', 'HR Module'],
      score: 72,
      company: {
        industry: 'Software',
        size: '50-200',
        website: 'www.techstart.io'
      },
      requirementName: 'HR Management System',
      productInterest: 'HR Suite, Payroll Module'
    },
    {
      id: 'L003',
      leadNumber: 'EUROPE/0126/0003',
      name: 'Global Solutions Ltd',
      contactPerson: 'Robert Taylor',
      email: 'r.taylor@globalsolutions.com',
      phone: '+44 20 1234 5678',
      title: 'Director of IT',
      source: 'LinkedIn',
      stage: 'contacted',
      priority: 'high',
      value: 67000,
      assignedTo: 'Sarah Johnson',
      region: 'Europe',
      country: 'United Kingdom',
      countryCode: 'GB',
      createdDate: '2024-01-05',
      lockStartDate: '2024-01-05',
      lockPeriodDays: 90,
      lockExtensionDays: 0,
      lastActivity: '3 days ago',
      tags: ['Enterprise', 'Manufacturing'],
      score: 91,
      company: {
        industry: 'Manufacturing',
        size: '1000+',
        website: 'www.globalsolutions.com'
      },
      requirementName: 'Manufacturing Execution System',
      productInterest: 'Supply Chain, Inventory Management'
    },
    {
      id: 'L004',
      leadNumber: 'APAC/0126/0004',
      name: 'Innovation Labs',
      contactPerson: 'Lisa Anderson',
      email: 'lisa.a@innovationlabs.com',
      phone: '+61 2 1234 5678',
      title: 'CEO',
      source: 'Event',
      stage: 'nurturing',
      priority: 'low',
      value: 18000,
      assignedTo: 'Mike Davis',
      region: 'APAC',
      country: 'Australia',
      countryCode: 'AU',
      createdDate: '2024-01-03',
      lockStartDate: '2024-01-03',
      lockPeriodDays: 90,
      lockExtensionDays: 0,
      lastActivity: '5 days ago',
      tags: ['Startup', 'Sales Module'],
      score: 58,
      company: {
        industry: 'Technology',
        size: '10-50',
        website: 'www.innovationlabs.com'
      },
      requirementName: 'CRM & Sales Platform',
      productInterest: 'Sales CRM'
    },
    {
      id: 'L005',
      leadNumber: 'NORTHAMERICA/0126/0005',
      name: 'Enterprise Systems Co',
      contactPerson: 'Michael Brown',
      email: 'm.brown@entsystems.com',
      phone: '+1 (555) 567-8901',
      title: 'VP Technology',
      source: 'Website',
      stage: 'qualified',
      priority: 'high',
      value: 95000,
      assignedTo: 'Sarah Johnson',
      region: 'North America',
      country: 'United States',
      countryCode: 'US',
      createdDate: '2024-01-12',
      lockStartDate: '2024-01-12',
      lockPeriodDays: 90,
      lockExtensionDays: 0,
      lastActivity: '1 hour ago',
      tags: ['Enterprise', 'Full Suite'],
      score: 88,
      company: {
        industry: 'Technology',
        size: '500-1000',
        website: 'www.entsystems.com'
      },
      requirementName: 'Complete Business Suite',
      productInterest: 'Full ERP Suite, All Modules'
    },
    {
      id: 'L006',
      leadNumber: 'EUROPE/0126/0006',
      name: 'Digital Ventures',
      contactPerson: 'Amanda White',
      email: 'a.white@digitalventures.io',
      phone: '+49 30 1234 5678',
      title: 'CIO',
      source: 'Referral',
      stage: 'new',
      priority: 'medium',
      value: 28000,
      assignedTo: 'Mike Davis',
      region: 'Europe',
      country: 'Germany',
      countryCode: 'DE',
      createdDate: '2024-01-11',
      lockStartDate: '2024-01-11',
      lockPeriodDays: 90,
      lockExtensionDays: 0,
      lastActivity: '4 hours ago',
      tags: ['SMB', 'Sales Module'],
      score: 65,
      company: {
        industry: 'Digital Media',
        size: '100-500',
        website: 'www.digitalventures.io'
      },
      requirementName: 'Digital Asset Management',
      productInterest: 'Content Management, Analytics'
    }
  ]);

  const handleAddLead = (newLead: any) => {
    setLeadsData([newLead, ...leadsData]);
  };

  // Helper function to calculate days since lead creation
  const calculateLeadAge = (createdDate: string): number => {
    const created = new Date(createdDate);
    const today = new Date('2026-01-15'); // Using current date from system prompt
    const diffTime = Math.abs(today.getTime() - created.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Helper function to calculate lock period status
  const calculateLockStatus = (lockStartDate: string, lockPeriodDays: number, lockExtensionDays: number) => {
    const lockStart = new Date(lockStartDate);
    const today = new Date('2026-01-15'); // Using current date from system prompt
    const totalLockDays = lockPeriodDays + lockExtensionDays;
    const diffTime = today.getTime() - lockStart.getTime();
    const daysPassed = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const daysRemaining = totalLockDays - daysPassed;
    
    return {
      totalDays: totalLockDays,
      daysRemaining,
      isExpired: daysRemaining < 0,
      hasExtension: lockExtensionDays > 0
    };
  };

  // Filter Dimensions (WHERE options)
  const filterDimensions: FilterDimension[] = [
    {
      id: 'status',
      label: 'Status',
      values: [
        { id: 'new', label: 'New' },
        { id: 'contacted', label: 'Contacted' },
        { id: 'qualified', label: 'Qualified' },
        { id: 'proposal', label: 'Proposal' },
        { id: 'negotiation', label: 'Negotiation' },
        { id: 'on-hold', label: 'On Hold' },
        { id: 'won', label: 'Won' },
        { id: 'lost', label: 'Lost' },
        { id: 'nurturing', label: 'Nurturing' }
      ]
    },
    {
      id: 'priority',
      label: 'Priority',
      values: [
        { id: 'high', label: 'High' },
        { id: 'medium', label: 'Medium' },
        { id: 'low', label: 'Low' }
      ]
    },
    {
      id: 'region',
      label: 'Region',
      values: [
        { id: 'north-america', label: 'North America' },
        { id: 'europe', label: 'Europe' },
        { id: 'apac', label: 'APAC' },
        { id: 'latam', label: 'Latin America' },
        { id: 'mea', label: 'Middle East & Africa' }
      ]
    },
    {
      id: 'source',
      label: 'Source',
      values: [
        { id: 'website', label: 'Website' },
        { id: 'referral', label: 'Referral' },
        { id: 'linkedin', label: 'LinkedIn' },
        { id: 'event', label: 'Event' },
        { id: 'cold-outreach', label: 'Cold Outreach' },
        { id: 'partner', label: 'Partner' }
      ]
    },
    {
      id: 'value',
      label: 'Deal Value',
      values: [
        { id: 'under-25k', label: 'Under $25K' },
        { id: '25k-50k', label: '$25K - $50K' },
        { id: '50k-100k', label: '$50K - $100K' },
        { id: 'over-100k', label: 'Over $100K' }
      ]
    },
    {
      id: 'score',
      label: 'Lead Score',
      values: [
        { id: 'hot', label: 'Hot (80+)' },
        { id: 'warm', label: 'Warm (60-79)' },
        { id: 'cold', label: 'Cold (<60)' }
      ]
    },
    {
      id: 'owner',
      label: 'Assigned To',
      values: [
        { id: 'sarah', label: 'Sarah Johnson' },
        { id: 'mike', label: 'Mike Davis' },
        { id: 'unassigned', label: 'Unassigned' }
      ]
    }
  ];

  const handleFilterAdd = (filter: AdvancedFilter) => {
    setAppliedFilters([...appliedFilters, filter]);
  };

  const handleFilterRemove = (filterId: string) => {
    setAppliedFilters(appliedFilters.filter(f => f.id !== filterId));
  };

  // Lead stages - Comprehensive CRM pipeline
  const leadStages = [
    { id: 'all', label: 'All Leads', count: 24 },
    { id: 'new', label: 'New', count: 6 },
    { id: 'contacted', label: 'Contacted', count: 4 },
    { id: 'qualified', label: 'Qualified', count: 3 },
    { id: 'proposal', label: 'Proposal', count: 3 },
    { id: 'negotiation', label: 'Negotiation', count: 2 },
    { id: 'on-hold', label: 'On Hold', count: 2 },
    { id: 'won', label: 'Won', count: 2 },
    { id: 'lost', label: 'Lost', count: 1 },
    { id: 'nurturing', label: 'Nurturing', count: 1 }
  ];

  const getFilteredData = () => {
    let data = leadsData;

    if (selectedStage !== 'all') {
      data = data.filter(item => item.stage === selectedStage);
    }

    // Apply advanced filters
    appliedFilters.forEach(filter => {
      if (filter.whereId === 'status') {
        data = data.filter(item => item.stage === filter.whatId);
      } else if (filter.whereId === 'priority') {
        data = data.filter(item => item.priority === filter.whatId);
      } else if (filter.whereId === 'region') {
        const regionMap: any = {
          'north-america': 'North America',
          'europe': 'Europe',
          'apac': 'APAC',
          'latam': 'Latin America',
          'mea': 'Middle East & Africa'
        };
        data = data.filter(item => item.region === regionMap[filter.whatId]);
      } else if (filter.whereId === 'source') {
        data = data.filter(item => item.source.toLowerCase() === filter.whatId.toLowerCase() || 
          (filter.whatId === 'linkedin' && item.source === 'LinkedIn'));
      } else if (filter.whereId === 'value') {
        data = data.filter(item => {
          if (filter.whatId === 'under-25k') return item.value < 25000;
          if (filter.whatId === '25k-50k') return item.value >= 25000 && item.value < 50000;
          if (filter.whatId === '50k-100k') return item.value >= 50000 && item.value < 100000;
          if (filter.whatId === 'over-100k') return item.value >= 100000;
          return true;
        });
      } else if (filter.whereId === 'score') {
        data = data.filter(item => {
          if (filter.whatId === 'hot') return item.score >= 80;
          if (filter.whatId === 'warm') return item.score >= 60 && item.score < 80;
          if (filter.whatId === 'cold') return item.score < 60;
          return true;
        });
      } else if (filter.whereId === 'owner') {
        if (filter.whatId === 'sarah') data = data.filter(item => item.assignedTo === 'Sarah Johnson');
        else if (filter.whatId === 'mike') data = data.filter(item => item.assignedTo === 'Mike Davis');
      }
    });

    if (searchQuery) {
      data = data.filter(item => {
        const searchLower = searchQuery.toLowerCase();
        return (
          item.name?.toLowerCase().includes(searchLower) ||
          item.email?.toLowerCase().includes(searchLower) ||
          item.contactPerson?.toLowerCase().includes(searchLower) ||
          item.country?.toLowerCase().includes(searchLower) ||
          item.leadNumber?.toLowerCase().includes(searchLower)
        );
      });
    }

    return data;
  };

  const getStageConfig = (stage: string) => {
    const configs: any = {
      new: { label: 'New', dotColor: '#3b82f6' },
      contacted: { label: 'Contacted', dotColor: '#a855f7' },
      qualified: { label: 'Qualified', dotColor: '#22c55e' },
      proposal: { label: 'Proposal', dotColor: '#f59e0b' },
      negotiation: { label: 'Negotiation', dotColor: '#ec4899' },
      'on-hold': { label: 'On Hold', dotColor: '#64748b' },
      won: { label: 'Won', dotColor: '#10b981' },
      lost: { label: 'Lost', dotColor: '#ef4444' },
      nurturing: { label: 'Nurturing', dotColor: '#8b5cf6' }
    };
    return configs[stage] || { label: stage, dotColor: '#64748b' };
  };

  const getPriorityConfig = (priority: string) => {
    const configs: any = {
      high: { label: 'High', dotColor: '#ef4444' },
      medium: { label: 'Medium', dotColor: '#f59e0b' },
      low: { label: 'Low', dotColor: '#3b82f6' }
    };
    return configs[priority] || { label: priority, dotColor: '#64748b' };
  };

  const getCountryFlag = (countryCode: string) => {
    const flags: any = {
      'US': '🇺🇸',
      'CA': '🇨🇦',
      'GB': '🇬🇧',
      'DE': '🇩🇪',
      'AU': '🇦🇺',
      'FR': '🇫🇷',
      'IN': '🇮🇳',
      'SG': '🇸🇬',
      'JP': '🇯🇵'
    };
    return flags[countryCode] || '🌍';
  };

  const filteredData = getFilteredData();

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        <PageHeader
          title="Leads"
          description="Track and manage leads through your sales pipeline from initial contact to conversion"
          isDarkMode={isDarkMode}
          showStats={true}
          stats={[
            { id: 'total', label: 'Total Leads', value: '24' },
            { id: 'new', label: 'New', value: '8', color: '#3b82f6' },
            { id: 'qualified', label: 'Qualified', value: '6', color: '#22c55e' },
            { id: 'conversion', label: 'Conversion Rate', value: '8.3%', color: '#a855f7' },
            { id: 'value', label: 'Total Value', value: '$385K', color: '#f59e0b' },
            { id: 'avgScore', label: 'Avg Score', value: '74', color: '#10b981' }
          ]}
          showSearch={true}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="Search leads..."
          showFilter={true}
          filterDimensions={filterDimensions}
          appliedFilters={appliedFilters}
          onAddFilter={handleFilterAdd}
          onRemoveFilter={handleFilterRemove}
          showMenu={true}
          onNavigate={onNavigate}
          actionButtons={
            <div className="relative group">
              <button
                onClick={() => onNavigate && onNavigate('add-lead')}
                className={`p-2.5 rounded-lg transition-colors flex items-center gap-2 ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Plus className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-sm font-medium">Add New</span>
              </button>
              <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 ${
                isDarkMode ? 'bg-neutral-700 text-neutral-200' : 'bg-slate-800 text-white'
              }`}>
                Add new lead
              </div>
            </div>
          }
        />

        {/* Tabs & View Toggle */}
        <div className={`flex items-center justify-between mb-6 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
          <div className="flex items-center gap-1">
            {leadStages.map((stage) => (
              <button
                key={stage.id}
                onClick={() => setSelectedStage(stage.id)}
                className={`px-4 py-3 text-sm font-medium transition-colors relative ${
                  selectedStage === stage.id
                    ? isDarkMode
                      ? 'text-white'
                      : 'text-slate-900'
                    : isDarkMode
                    ? 'text-neutral-500 hover:text-neutral-300'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {stage.label}
                  <span className={`text-xs px-1.5 py-0.5 rounded ${
                    selectedStage === stage.id
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-300'
                        : 'bg-slate-200 text-slate-700'
                      : isDarkMode
                      ? 'bg-neutral-800 text-neutral-600'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {stage.count}
                  </span>
                </span>
                {selectedStage === stage.id && (
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
                )}
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className={`flex items-center gap-1 p-1 rounded-lg ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-100'}`}>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'grid'
                  ? isDarkMode
                    ? 'bg-neutral-700 text-white'
                    : 'bg-white text-slate-900'
                  : isDarkMode
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Grid3x3 className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'list'
                  ? isDarkMode
                    ? 'bg-neutral-700 text-white'
                    : 'bg-white text-slate-900'
                  : isDarkMode
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <List className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div>
          {filteredData.length === 0 ? (
            <div className={`flex flex-col items-center justify-center py-16 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`}>
              <Users className="w-12 h-12 mb-4 opacity-50" strokeWidth={1.5} />
              <p className="text-sm">No leads found</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredData.map((lead) => {
                const stageConfig = getStageConfig(lead.stage);
                const priorityConfig = getPriorityConfig(lead.priority);
                const leadAge = calculateLeadAge(lead.createdDate);
                const lockStatus = calculateLockStatus(lead.lockStartDate, lead.lockPeriodDays, lead.lockExtensionDays);
                
                return (
                  <div
                    key={lead.id}
                    onClick={() => onNavigate && onNavigate('lead-detail')}
                    className={`relative p-6 rounded-xl border transition-all cursor-pointer group ${
                      isDarkMode
                        ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600 hover:bg-neutral-750'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                    }`}
                  >
                    {/* Header: Lead Number & Menu */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1.5">
                        <Hash className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`} strokeWidth={1.5} />
                        <span className={`text-xs font-mono ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          {lead.leadNumber}
                        </span>
                      </div>
                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(openMenuId === lead.id ? null : lead.id);
                          }}
                          className={`p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity ${
                            isDarkMode
                              ? 'hover:bg-neutral-700 text-neutral-400'
                              : 'hover:bg-slate-100 text-slate-500'
                          }`}
                        >
                          <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
                        </button>

                        {/* Action Menu */}
                        {openMenuId === lead.id && (
                          <>
                            <div 
                              className="fixed inset-0 z-10" 
                              onClick={() => setOpenMenuId(null)}
                            />
                            <div className={`absolute right-0 top-full mt-2 w-48 rounded-lg border shadow-lg z-20 ${
                              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                            }`}>
                              <div className="py-1">
                                <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                  isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                }`}>
                                  <Eye className="w-4 h-4" strokeWidth={1.5} />
                                  View Details
                                </button>
                                <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                  isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                }`}>
                                  <Edit className="w-4 h-4" strokeWidth={1.5} />
                                  Edit Lead
                                </button>
                                <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                  isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                }`}>
                                  <Send className="w-4 h-4" strokeWidth={1.5} />
                                  Send Email
                                </button>
                                <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                  isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                }`}>
                                  <UserPlus className="w-4 h-4" strokeWidth={1.5} />
                                  Convert to Contact
                                </button>
                                <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                  isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                }`}>
                                  <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                                  Add Note
                                </button>
                                <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                  isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                }`}>
                                  <Clock className="w-4 h-4" strokeWidth={1.5} />
                                  Activity Log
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

                    {/* Company Name & Industry */}
                    <div className="mb-4">
                      <h3 className={`text-base font-semibold mb-1.5 leading-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {lead.name}
                      </h3>
                      <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        {lead.company.industry} • {lead.company.size}
                      </p>
                    </div>

                    {/* Contact Person */}
                    <div className={`mb-4 pb-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                      <p className={`text-sm font-medium mb-0.5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        {lead.contactPerson}
                      </p>
                      <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        {lead.title}
                      </p>
                    </div>

                    {/* Region with Flag */}
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="text-lg">{getCountryFlag(lead.countryCode)}</span>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-medium truncate ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                          {lead.country}
                        </p>
                        <p className={`text-[10px] ${isDarkMode ? 'text-neutral-600' : 'text-slate-500'}`}>
                          {lead.region}
                        </p>
                      </div>
                    </div>

                    {/* Requirement Name */}
                    {lead.requirementName && (
                      <div className="mb-4">
                        <p className={`text-[10px] mb-1 uppercase tracking-wider ${isDarkMode ? 'text-neutral-600' : 'text-slate-500'}`}>
                          Requirement
                        </p>
                        <p className={`text-xs font-medium leading-snug ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                          {lead.requirementName}
                        </p>
                      </div>
                    )}

                    {/* Product Interest */}
                    {lead.productInterest && (
                      <div className={`mb-4 pb-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                        <p className={`text-[10px] mb-1 uppercase tracking-wider ${isDarkMode ? 'text-neutral-600' : 'text-slate-500'}`}>
                          Product Interest
                        </p>
                        <p className={`text-xs leading-snug ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {lead.productInterest}
                        </p>
                      </div>
                    )}

                    {/* Lead Age & Lock Status */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className={`text-[10px] mb-1.5 uppercase tracking-wider ${isDarkMode ? 'text-neutral-600' : 'text-slate-500'}`}>
                          Lead Age
                        </p>
                        <p className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {leadAge} days
                        </p>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <Lock className={`w-3.5 h-3.5 ${lockStatus.isExpired ? 'text-red-500' : 'text-green-500'}`} strokeWidth={1.5} />
                          <p className={`text-[10px] uppercase tracking-wider ${isDarkMode ? 'text-neutral-600' : 'text-slate-500'}`}>
                            Lock {lockStatus.hasExtension && '(Ext)'}
                          </p>
                        </div>
                        <p className={`text-sm font-semibold ${
                          lockStatus.isExpired 
                            ? 'text-red-500' 
                            : lockStatus.daysRemaining <= 15 
                            ? 'text-yellow-500' 
                            : isDarkMode ? 'text-green-400' : 'text-green-600'
                        }`}>
                          {lockStatus.isExpired 
                            ? `Expired ${Math.abs(lockStatus.daysRemaining)}d` 
                            : `${lockStatus.daysRemaining}d left`}
                        </p>
                      </div>
                    </div>

                    {/* Value & Score */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className={`text-[10px] mb-1.5 uppercase tracking-wider ${isDarkMode ? 'text-neutral-600' : 'text-slate-500'}`}>
                          Value
                        </p>
                        <p className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          ${(lead.value / 1000).toFixed(0)}K
                        </p>
                      </div>
                      <div>
                        <p className={`text-[10px] mb-1.5 uppercase tracking-wider ${isDarkMode ? 'text-neutral-600' : 'text-slate-500'}`}>
                          Score
                        </p>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {lead.score}
                          </span>
                          <div className="flex-1 h-2 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${
                                lead.score >= 80 ? 'bg-green-500' : 
                                lead.score >= 60 ? 'bg-yellow-500' : 
                                'bg-red-500'
                              }`}
                              style={{ width: `${lead.score}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stage & Priority Badges */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-medium px-2.5 py-1 rounded-full border ${
                        isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                      }`}>
                        <Circle className="w-1.5 h-1.5" fill={stageConfig.dotColor} color={stageConfig.dotColor} />
                        {stageConfig.label}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-medium px-2.5 py-1 rounded-full border ${
                        isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                      }`}>
                        <Circle className="w-1.5 h-1.5" fill={priorityConfig.dotColor} color={priorityConfig.dotColor} />
                        {priorityConfig.label}
                      </span>
                    </div>

                    {/* Footer: Owner & Last Activity */}
                    <div className={`flex items-center justify-between pt-4 border-t text-xs ${isDarkMode ? 'border-neutral-700 text-neutral-500' : 'border-slate-200 text-slate-500'}`}>
                      <span className="truncate font-medium">{lead.assignedTo}</span>
                      <span className="ml-2 shrink-0">{lead.lastActivity}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={`rounded-xl border overflow-hidden ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className={`border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                      <th className={`text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-600'}`}>
                        Lead #
                      </th>
                      <th className={`text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-600'}`}>
                        Company
                      </th>
                      <th className={`text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-600'}`}>
                        Contact
                      </th>
                      <th className={`text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-600'}`}>
                        Region
                      </th>
                      <th className={`text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-600'}`}>
                        Age
                      </th>
                      <th className={`text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-600'}`}>
                        Lock Period
                      </th>
                      <th className={`text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-600'}`}>
                        Status
                      </th>
                      <th className={`text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-600'}`}>
                        Priority
                      </th>
                      <th className={`text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-600'}`}>
                        Value
                      </th>
                      <th className={`text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-600'}`}>
                        Score
                      </th>
                      <th className={`text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-600'}`}>
                        Owner
                      </th>
                      <th className="px-4 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((lead) => {
                      const stageConfig = getStageConfig(lead.stage);
                      const priorityConfig = getPriorityConfig(lead.priority);
                      const leadAge = calculateLeadAge(lead.createdDate);
                      const lockStatus = calculateLockStatus(lead.lockStartDate, lead.lockPeriodDays, lead.lockExtensionDays);
                      
                      return (
                        <tr
                          key={lead.id}
                          onClick={() => onNavigate && onNavigate('lead-detail')}
                          className={`border-b transition-colors cursor-pointer ${
                            isDarkMode 
                              ? 'border-neutral-700 hover:bg-neutral-750' 
                              : 'border-slate-100 hover:bg-slate-50'
                          }`}
                        >
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-1.5">
                              <Hash className={`w-3 h-3 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`} strokeWidth={1.5} />
                              <span className={`text-xs font-mono ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                {lead.leadNumber}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div>
                              <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                {lead.name}
                              </p>
                              <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                {lead.company.industry}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div>
                              <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                {lead.contactPerson}
                              </p>
                              <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                {lead.title}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <span className="text-base">{getCountryFlag(lead.countryCode)}</span>
                              <div>
                                <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                  {lead.country}
                                </p>
                                <p className={`text-xs ${isDarkMode ? 'text-neutral-600' : 'text-slate-500'}`}>
                                  {lead.region}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {leadAge} days
                            </p>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-1.5">
                              <Lock className={`w-3.5 h-3.5 ${lockStatus.isExpired ? 'text-red-500' : 'text-green-500'}`} strokeWidth={1.5} />
                              <div>
                                <p className={`text-sm font-medium ${
                                  lockStatus.isExpired 
                                    ? 'text-red-500' 
                                    : lockStatus.daysRemaining <= 15 
                                    ? 'text-yellow-500' 
                                    : isDarkMode ? 'text-green-400' : 'text-green-600'
                                }`}>
                                  {lockStatus.isExpired 
                                    ? `Expired ${Math.abs(lockStatus.daysRemaining)}d` 
                                    : `${lockStatus.daysRemaining}d left`}
                                </p>
                                {lockStatus.hasExtension && (
                                  <p className={`text-[10px] ${isDarkMode ? 'text-neutral-600' : 'text-slate-500'}`}>
                                    Extended
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex items-center gap-1.5 text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                              isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                            }`}>
                              <Circle className="w-1.5 h-1.5" fill={stageConfig.dotColor} color={stageConfig.dotColor} />
                              {stageConfig.label}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex items-center gap-1.5 text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                              isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                            }`}>
                              <Circle className="w-1.5 h-1.5" fill={priorityConfig.dotColor} color={priorityConfig.dotColor} />
                              {priorityConfig.label}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              ${lead.value.toLocaleString()}
                            </p>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                {lead.score}
                              </span>
                              <div className="w-16 h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full ${
                                    lead.score >= 80 ? 'bg-green-500' : 
                                    lead.score >= 60 ? 'bg-yellow-500' : 
                                    'bg-red-500'
                                  }`}
                                  style={{ width: `${lead.score}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                              {lead.assignedTo}
                            </p>
                          </td>
                          <td className="px-4 py-4">
                            <div className="relative">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenMenuId(openMenuId === lead.id ? null : lead.id);
                                }}
                                className={`p-1 rounded-lg transition-colors ${
                                  isDarkMode
                                    ? 'hover:bg-neutral-700 text-neutral-400'
                                    : 'hover:bg-slate-100 text-slate-500'
                                }`}
                              >
                                <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
                              </button>

                              {/* Action Menu */}
                              {openMenuId === lead.id && (
                                <>
                                  <div 
                                    className="fixed inset-0 z-10" 
                                    onClick={() => setOpenMenuId(null)}
                                  />
                                  <div className={`absolute right-0 top-full mt-2 w-48 rounded-lg border shadow-lg z-20 ${
                                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                                  }`}>
                                    <div className="py-1">
                                      <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                        isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                      }`}>
                                        <Eye className="w-4 h-4" strokeWidth={1.5} />
                                        View Details
                                      </button>
                                      <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                        isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                      }`}>
                                        <Edit className="w-4 h-4" strokeWidth={1.5} />
                                        Edit Lead
                                      </button>
                                      <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                        isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                      }`}>
                                        <Send className="w-4 h-4" strokeWidth={1.5} />
                                        Send Email
                                      </button>
                                      <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                        isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                      }`}>
                                        <UserPlus className="w-4 h-4" strokeWidth={1.5} />
                                        Convert to Contact
                                      </button>
                                      <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                        isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                      }`}>
                                        <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                                        Add Note
                                      </button>
                                      <button className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                        isDarkMode ? 'text-neutral-300 hover:bg-neutral-700' : 'text-slate-700 hover:bg-slate-50'
                                      }`}>
                                        <Clock className="w-4 h-4" strokeWidth={1.5} />
                                        Activity Log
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
                          </td>
                        </tr>
                      );
                    })}</tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* New Lead Form */}
      {showNewLeadForm && (
        <NewLeadForm
          isDarkMode={isDarkMode}
          onSubmit={handleAddLead}
          onClose={() => setShowNewLeadForm(false)}
        />
      )}
    </div>
  );
}