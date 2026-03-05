import { useState } from 'react';
import { Building2, Plus, Search, Filter, ChevronDown, Mail, Phone, MapPin, UserPlus, CheckCircle, Clock, X, AlertCircle, Package, Key, Calendar, Globe, DollarSign, FileText, Users, Shield, Menu, Upload, RefreshCw, Eye, MoreVertical } from 'lucide-react';
import { DatePicker } from '../DatePicker';
import { PageHeader } from '../common/PageHeader';
import { PartnerManagementMenu } from '../common/PartnerManagementMenu';
import { PartnerDetail } from './PartnerDetail';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';

interface PartnerOnboardingProps {
  isDarkMode: boolean;
  onNavigate?: (page: string) => void;
}

interface Partner {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  country: string;
  region: string;
  tier: 'Platinum' | 'Gold' | 'Silver' | 'Referral';
  status: 'active' | 'pending' | 'onboarding' | 'suspended';
  onboardingStage: 'application' | 'under-review' | 'active';
  joinedDate: string;
  productsAccess: number;
  revenue: string;
  agreementStatus?: 'active' | 'expiring-soon' | 'expired' | 'pending';
  agreementExpiry?: string;
  agreementExpiryDays?: number;
  kycStatus?: 'pending' | 'uploaded' | 'verified' | 'rejected';
  submittedBy?: string;
  reviewedBy?: string;
  approvedBy?: string;
  accountManager?: string;
  successManager?: string;
  countryHead?: string;
}

interface AppliedFilter {
  id: string;
  whereId: string;
  whereLabel: string;
  whatId: string;
  whatLabel: string;
}

export function PartnerOnboarding({ isDarkMode, onNavigate }: PartnerOnboardingProps) {
  const [showOnboardForm, setShowOnboardForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedFilters, setAppliedFilters] = useState<AppliedFilter[]>([]);
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [showProvisioningModal, setShowProvisioningModal] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [showPartnerDetail, setShowPartnerDetail] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // New partner form state
  const [newPartner, setNewPartner] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    country: '',
    website: '',
    tier: 'Standard' as const,
    contractStartDate: '',
    contractEndDate: '',
    billingCycle: 'monthly' as const,
    notes: ''
  });

  // Mock partners data
  const allPartners: Partner[] = [
    {
      id: 'P-001',
      companyName: 'Acme Corporation',
      contactPerson: 'John Smith',
      email: 'john.smith@acme.com',
      phone: '+1 (555) 123-4567',
      country: 'United States',
      region: 'North America',
      tier: 'Platinum',
      status: 'active',
      onboardingStage: 'active',
      joinedDate: '2023-06-15',
      productsAccess: 12,
      revenue: '$125,000',
      agreementStatus: 'active',
      agreementExpiry: 'Jun 15, 2025',
      agreementExpiryDays: 140,
      kycStatus: 'verified',
      accountManager: 'Sarah Johnson',
      successManager: 'Tom Wilson',
      countryHead: 'Mike Chen'
    },
    {
      id: 'P-002',
      companyName: 'TechStart Inc',
      contactPerson: 'Sarah Johnson',
      email: 'sarah.j@techstart.io',
      phone: '+1 (555) 234-5678',
      country: 'Canada',
      region: 'North America',
      tier: 'Gold',
      status: 'pending',
      onboardingStage: 'under-review',
      joinedDate: '2024-01-10',
      productsAccess: 0,
      revenue: '$0',
      agreementStatus: 'pending',
      kycStatus: 'uploaded',
      submittedBy: 'David Park',
      reviewedBy: 'Sarah Johnson'
    },
    {
      id: 'P-003',
      companyName: 'Global Partners Ltd',
      contactPerson: 'Michael Chen',
      email: 'm.chen@globalpartners.uk',
      phone: '+44 20 1234 5678',
      country: 'United Kingdom',
      region: 'Europe',
      tier: 'Platinum',
      status: 'active',
      onboardingStage: 'active',
      joinedDate: '2023-09-20',
      productsAccess: 15,
      revenue: '$180,000',
      agreementStatus: 'expiring-soon',
      agreementExpiry: 'Feb 20, 2025',
      agreementExpiryDays: 25,
      kycStatus: 'verified',
      accountManager: 'Emily Davis',
      successManager: 'Robert Brown',
      countryHead: 'James Smith'
    },
    {
      id: 'P-004',
      companyName: 'Innovation Labs',
      contactPerson: 'Emily Davis',
      email: 'emily.d@innovationlabs.com',
      phone: '+1 (555) 345-6789',
      country: 'United States',
      region: 'North America',
      tier: 'Silver',
      status: 'pending',
      onboardingStage: 'under-review',
      joinedDate: '2024-01-25',
      productsAccess: 0,
      revenue: '$0',
      agreementStatus: 'pending',
      kycStatus: 'uploaded',
      submittedBy: 'Tom Wilson',
      reviewedBy: 'Mike Chen'
    },
    {
      id: 'P-005',
      companyName: 'Asia Pacific Solutions',
      contactPerson: 'David Park',
      email: 'david.park@aps.sg',
      phone: '+65 1234 5678',
      country: 'Singapore',
      region: 'Asia Pacific',
      tier: 'Gold',
      status: 'active',
      onboardingStage: 'active',
      joinedDate: '2023-11-05',
      productsAccess: 8,
      revenue: '$68,000',
      agreementStatus: 'active',
      agreementExpiry: 'Nov 5, 2025',
      agreementExpiryDays: 283,
      kycStatus: 'verified',
      accountManager: 'Lisa Wong',
      successManager: 'Anna Lee',
      countryHead: 'Chen Wei'
    },
    {
      id: 'P-006',
      companyName: 'New Venture Co',
      contactPerson: 'Lisa Wong',
      email: 'lisa@newventure.com',
      phone: '+1 (555) 456-7890',
      country: 'United States',
      region: 'North America',
      tier: 'Referral',
      status: 'pending',
      onboardingStage: 'application',
      joinedDate: '2025-01-26',
      productsAccess: 0,
      revenue: '$0',
      agreementStatus: 'pending',
      kycStatus: 'pending',
      submittedBy: 'Sarah Johnson'
    },
    {
      id: 'P-007',
      companyName: 'Review Pending Inc',
      contactPerson: 'Robert Brown',
      email: 'rbrown@reviewpending.com',
      phone: '+1 (555) 567-8901',
      country: 'Canada',
      region: 'North America',
      tier: 'Gold',
      status: 'pending',
      onboardingStage: 'under-review',
      joinedDate: '2025-01-24',
      productsAccess: 0,
      revenue: '$0',
      agreementStatus: 'pending',
      kycStatus: 'uploaded',
      submittedBy: 'John Doe',
      reviewedBy: 'Tom Wilson'
    },
    {
      id: 'P-008',
      companyName: 'StartupHub Ltd',
      contactPerson: 'Anna Lee',
      email: 'anna@startuphub.com',
      phone: '+44 20 2345 6789',
      country: 'United Kingdom',
      region: 'Europe',
      tier: 'Platinum',
      status: 'pending',
      onboardingStage: 'application',
      joinedDate: '2025-01-20',
      productsAccess: 0,
      revenue: '$0',
      agreementStatus: 'pending',
      kycStatus: 'pending',
      submittedBy: 'Emily White'
    },
  ];

  const filteredPartners = allPartners.filter(partner => {
    const matchesSearch = partner.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         partner.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         partner.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilters = appliedFilters.every(filter => {
      if (filter.whereId === 'status') {
        return partner.status === filter.whatId;
      } else if (filter.whereId === 'tier') {
        return partner.tier === filter.whatId;
      }
      return true;
    });
    return matchesSearch && matchesFilters;
  });

  const stats = {
    total: allPartners.length,
    active: allPartners.filter(p => p.status === 'active').length,
    onboarding: allPartners.filter(p => p.status === 'onboarding').length,
    pending: allPartners.filter(p => p.status === 'pending').length,
  };

  const getStatusBadge = (status: Partner['status']) => {
    switch (status) {
      case 'active':
        return { label: 'Active', color: 'green', icon: CheckCircle };
      case 'pending':
        return { label: 'Pending', color: 'orange', icon: Clock };
      case 'onboarding':
        return { label: 'Onboarding', color: 'blue', icon: UserPlus };
      case 'suspended':
        return { label: 'Suspended', color: 'red', icon: AlertCircle };
    }
  };

  const getTierBadge = (tier: Partner['tier']) => {
    switch (tier) {
      case 'Platinum':
        return 'bg-purple-500';
      case 'Gold':
        return 'bg-yellow-500';
      case 'Silver':
        return 'bg-slate-400';
      case 'Referral':
        return 'bg-orange-500';
    }
  };

  // Get combined badge info (Tier + Status/Agreement)
  const getCombinedBadge = (partner: Partner) => {
    let statusText = '';
    let dotColor = '';

    // Priority: Agreement issues > Onboarding status > Active status
    if (partner.agreementStatus === 'expired') {
      statusText = 'Expired';
      dotColor = 'bg-red-500';
    } else if (partner.agreementStatus === 'expiring-soon') {
      statusText = 'Expiring Soon';
      dotColor = 'bg-orange-500';
    } else if (partner.onboardingStage === 'application') {
      statusText = 'Pending';
      dotColor = 'bg-orange-500';
    } else if (partner.onboardingStage === 'under-review') {
      statusText = 'Under Review';
      dotColor = 'bg-blue-500';
    } else if (partner.status === 'active') {
      statusText = 'Active';
      dotColor = 'bg-green-500';
    } else if (partner.status === 'suspended') {
      statusText = 'Suspended';
      dotColor = 'bg-red-500';
    } else {
      statusText = 'Pending';
      dotColor = 'bg-orange-500';
    }

    return {
      label: `${partner.tier} - ${statusText}`,
      dotColor
    };
  };

  const onboardingStages = [
    { id: 'application', label: 'Application Submitted', icon: FileText },
    { id: 'under-review', label: 'Under Review', icon: Eye },
    { id: 'active', label: 'Active', icon: CheckCircle },
  ];

  const handleOnboardPartner = () => {
    console.log('Onboarding new partner:', newPartner);
    setShowOnboardForm(false);
    // Reset form
    setNewPartner({
      companyName: '',
      contactPerson: '',
      email: '',
      phone: '',
      country: '',
      website: '',
      tier: 'Standard',
      contractStartDate: '',
      contractEndDate: '',
      billingCycle: 'monthly',
      notes: ''
    });
  };

  const handleProvisionAccess = (partner: Partner) => {
    setSelectedPartner(partner);
    setShowProvisioningModal(true);
  };

  const handleRemoveFilter = (filterId: string) => {
    setAppliedFilters(appliedFilters.filter(filter => filter.id !== filterId));
  };

  const handleClearAllFilters = () => {
    setAppliedFilters([]);
  };

  const handleAddFilter = (filter: AppliedFilter) => {
    setAppliedFilters([...appliedFilters, filter]);
  };

  // Filter dimensions for PageHeader
  const filterDimensions = [
    {
      id: 'status',
      label: 'Status',
      values: [
        { id: 'active', label: 'Active' },
        { id: 'pending', label: 'Pending' },
        { id: 'onboarding', label: 'Onboarding' },
        { id: 'suspended', label: 'Suspended' }
      ]
    },
    {
      id: 'tier',
      label: 'Tier',
      values: [
        { id: 'Platinum', label: 'Platinum' },
        { id: 'Gold', label: 'Gold' },
        { id: 'Silver', label: 'Silver' },
        { id: 'Referral', label: 'Referral' }
      ]
    }
  ];

  // Handle View Details click
  const handleViewDetails = (partner: Partner) => {
    setSelectedPartner(partner);
    setShowPartnerDetail(true);
  };

  const handleBackToList = () => {
    setShowPartnerDetail(false);
    setSelectedPartner(null);
  };

  // If viewing partner details, show detail page
  if (showPartnerDetail && selectedPartner) {
    return <PartnerDetail isDarkMode={isDarkMode} partnerId={selectedPartner.id} onBack={handleBackToList} />;
  }

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <PageHeader
          title="Partner Management"
          description="Manage partner applications and onboarding process"
          isDarkMode={isDarkMode}
          showStats={true}
          stats={[
            { id: 'total', label: 'Total Partners', value: stats.total },
            { id: 'active', label: 'Active', value: stats.active, color: '#22c55e' },
            { id: 'onboarding', label: 'Onboarding', value: stats.onboarding, color: '#3b82f6' },
            { id: 'pending', label: 'Pending', value: stats.pending, color: '#f97316' }
          ]}
          showSearch={true}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="Search partners..."
          showFilter={true}
          filterDimensions={filterDimensions}
          appliedFilters={appliedFilters}
          onAddFilter={handleAddFilter}
          onRemoveFilter={handleRemoveFilter}
          onClearAllFilters={handleClearAllFilters}
          actionButtons={
            <div className="flex items-center gap-2">
              {/* Hamburger Menu */}
              <PartnerManagementMenu 
                isDarkMode={isDarkMode}
                onNavigate={onNavigate}
                currentPage="partner-onboarding"
              />

              {/* Onboard New Partner Button */}
              <button
                onClick={() => setShowOnboardForm(true)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
                Onboard New Partner
              </button>
            </div>
          }
        />

        {/* Region Tabs */}
        <div className="mb-6">
          <div className={`flex items-center gap-8 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
            <button
              onClick={() => setSelectedRegion('all')}
              className={`pb-3 font-medium text-sm transition-colors relative ${
                selectedRegion === 'all'
                  ? isDarkMode
                    ? 'text-white'
                    : 'text-slate-900'
                  : isDarkMode
                  ? 'text-neutral-400 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              All Regions ({allPartners.length})
              {selectedRegion === 'all' && (
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                  isDarkMode ? 'bg-white' : 'bg-black'
                }`} />
              )}
            </button>
            <button
              onClick={() => setSelectedRegion('North America')}
              className={`pb-3 font-medium text-sm transition-colors relative ${
                selectedRegion === 'North America'
                  ? isDarkMode
                    ? 'text-white'
                    : 'text-slate-900'
                  : isDarkMode
                  ? 'text-neutral-400 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              North America ({allPartners.filter(p => p.region === 'North America').length})
              {selectedRegion === 'North America' && (
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                  isDarkMode ? 'bg-white' : 'bg-black'
                }`} />
              )}
            </button>
            <button
              onClick={() => setSelectedRegion('Europe')}
              className={`pb-3 font-medium text-sm transition-colors relative ${
                selectedRegion === 'Europe'
                  ? isDarkMode
                    ? 'text-white'
                    : 'text-slate-900'
                  : isDarkMode
                  ? 'text-neutral-400 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Europe ({allPartners.filter(p => p.region === 'Europe').length})
              {selectedRegion === 'Europe' && (
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                  isDarkMode ? 'bg-white' : 'bg-black'
                }`} />
              )}
            </button>
            <button
              onClick={() => setSelectedRegion('Asia Pacific')}
              className={`pb-3 font-medium text-sm transition-colors relative ${
                selectedRegion === 'Asia Pacific'
                  ? isDarkMode
                    ? 'text-white'
                    : 'text-slate-900'
                  : isDarkMode
                  ? 'text-neutral-400 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Asia Pacific ({allPartners.filter(p => p.region === 'Asia Pacific').length})
              {selectedRegion === 'Asia Pacific' && (
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                  isDarkMode ? 'bg-white' : 'bg-black'
                }`} />
              )}
            </button>
          </div>
        </div>

        {/* Partners List */}
        <div className="grid grid-cols-2 gap-4">
          {filteredPartners
            .filter(partner => selectedRegion === 'all' || partner.region === selectedRegion)
            .map((partner) => {
            const combinedBadge = getCombinedBadge(partner);

            return (
              <div
                key={partner.id}
                className={`rounded-xl border p-4 relative ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}
              >
                {/* Header with Company Info */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="mb-1">
                      <h3 className={`font-semibold text-sm truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {partner.companyName}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                      <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        {partner.contactPerson} • {partner.country}
                      </div>
                      <div className={`px-2 py-0.5 rounded-full border text-xs flex-shrink-0 ${
                        isDarkMode ? 'border-neutral-600 bg-neutral-800' : 'border-slate-300 bg-white'
                      }`}>
                        <div className="flex items-center gap-1">
                          <div className={`w-1.5 h-1.5 rounded-full ${combinedBadge.dotColor}`} />
                          <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                            {(() => {
                              const [tier, status] = combinedBadge.label.split(' - ');
                              let statusColor = '';
                              
                              if (status === 'Active') {
                                statusColor = 'text-green-600';
                              } else if (status === 'Expiring Soon') {
                                statusColor = 'text-orange-600';
                              } else if (status === 'Expired') {
                                statusColor = 'text-red-600';
                              } else if (status === 'Under Review') {
                                statusColor = 'text-blue-600';
                              } else if (status === 'Pending') {
                                statusColor = 'text-orange-600';
                              } else if (status === 'Suspended') {
                                statusColor = 'text-red-600';
                              }
                              
                              return (
                                <>
                                  {tier} - <span className={statusColor}>{status}</span>
                                </>
                              );
                            })()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'} truncate`}>
                      {partner.email}
                    </div>
                  </div>

                  {/* Three Dot Menu Only */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <button
                        onClick={() => setOpenMenuId(openMenuId === partner.id ? null : partner.id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          isDarkMode
                            ? 'hover:bg-neutral-700 text-neutral-400'
                            : 'hover:bg-slate-100 text-slate-600'
                        }`}
                      >
                        <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
                      </button>

                      {/* Dropdown Menu */}
                      {openMenuId === partner.id && (
                        <>
                          <div 
                            className="fixed inset-0 z-10" 
                            onClick={() => setOpenMenuId(null)}
                          />
                          <div className={`absolute right-0 top-full mt-1 w-48 rounded-lg border shadow-lg z-20 py-1 ${
                            isDarkMode 
                              ? 'bg-neutral-800 border-neutral-700' 
                              : 'bg-white border-slate-200'
                          }`}>
                            <button
                              onClick={() => {
                                handleViewDetails(partner);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors ${
                                isDarkMode
                                  ? 'hover:bg-neutral-700 text-neutral-300'
                                  : 'hover:bg-slate-50 text-slate-700'
                              }`}
                            >
                              <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
                              View Details
                            </button>
                            <button
                              onClick={() => {
                                console.log('Edit partner', partner.id);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors ${
                                isDarkMode
                                  ? 'hover:bg-neutral-700 text-neutral-300'
                                  : 'hover:bg-slate-50 text-slate-700'
                              }`}
                            >
                              <Users className="w-3.5 h-3.5" strokeWidth={1.5} />
                              Edit Partner
                            </button>
                            {partner.status === 'active' && (
                              <>
                                <button
                                  onClick={() => {
                                    console.log('Change tier', partner.id);
                                    setOpenMenuId(null);
                                  }}
                                  className={`w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors ${
                                    isDarkMode
                                      ? 'hover:bg-neutral-700 text-neutral-300'
                                      : 'hover:bg-slate-50 text-slate-700'
                                  }`}
                                >
                                  <Key className="w-3.5 h-3.5" strokeWidth={1.5} />
                                  Change Tier
                                </button>
                                {(partner.agreementStatus === 'expiring-soon' || partner.agreementStatus === 'expired') && (
                                  <button
                                    onClick={() => {
                                      console.log('Renew agreement', partner.id);
                                      setOpenMenuId(null);
                                    }}
                                    className={`w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors ${
                                      isDarkMode
                                        ? 'hover:bg-orange-500/10 text-orange-400'
                                        : 'hover:bg-orange-50 text-orange-600'
                                    }`}
                                  >
                                    <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} />
                                    Renew Agreement
                                  </button>
                                )}
                              </>
                            )}
                            <button
                              onClick={() => {
                                console.log('Upload documents', partner.id);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors ${
                                isDarkMode
                                  ? 'hover:bg-neutral-700 text-neutral-300'
                                  : 'hover:bg-slate-50 text-slate-700'
                              }`}
                            >
                              <Upload className="w-3.5 h-3.5" strokeWidth={1.5} />
                              Upload Documents
                            </button>
                            <div className={`h-px my-1 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`} />
                            <button
                              onClick={() => {
                                console.log('Suspend partner', partner.id);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors ${
                                isDarkMode
                                  ? 'hover:bg-red-500/10 text-red-400'
                                  : 'hover:bg-red-50 text-red-600'
                              }`}
                            >
                              <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                              Suspend Partner
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Onboarding Progress - Compact */}
                {partner.onboardingStage !== 'active' && (
                  <div className={`p-3 rounded-lg mb-3 ${
                    isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                  }`}>
                    <div className="flex items-center gap-2">
                      {onboardingStages.map((stage, index) => {
                        const StageIcon = stage.icon;
                        const isComplete = onboardingStages.findIndex(s => s.id === partner.onboardingStage) > index;
                        const isCurrent = stage.id === partner.onboardingStage;
                        const isLast = index === onboardingStages.length - 1;
                        
                        // Get responsible person for tooltip
                        let responsiblePerson = '';
                        if (stage.id === 'application' && partner.submittedBy) {
                          responsiblePerson = `Submitted by ${partner.submittedBy}`;
                        } else if (stage.id === 'under-review' && partner.reviewedBy) {
                          responsiblePerson = `Reviewed by ${partner.reviewedBy}`;
                        } else if (stage.id === 'active' && partner.approvedBy) {
                          responsiblePerson = `Approved by ${partner.approvedBy}`;
                        }

                        return (
                          <div key={stage.id} className="flex items-center flex-1">
                            <div className="flex flex-col items-center flex-1 group relative">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                isComplete || isCurrent
                                  ? 'bg-blue-500/10 text-blue-600'
                                  : isDarkMode
                                  ? 'bg-neutral-800 text-neutral-500'
                                  : 'bg-slate-100 text-slate-400'
                              }`}>
                                <StageIcon className="w-3 h-3" strokeWidth={1.5} />
                              </div>
                              <span className={`text-[10px] mt-1 text-center leading-tight px-1 ${
                                isComplete || isCurrent
                                  ? isDarkMode ? 'text-blue-400' : 'text-blue-600'
                                  : isDarkMode ? 'text-neutral-500' : 'text-slate-400'
                              }`}>
                                {stage.id === 'application' ? 'Application' : 
                                 stage.id === 'under-review' ? 'Under Review' : 
                                 'Active'}
                              </span>
                              
                              {/* Tooltip */}
                              {responsiblePerson && (
                                <div className={`absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 ${
                                  isDarkMode 
                                    ? 'bg-neutral-700 text-neutral-200' 
                                    : 'bg-slate-800 text-white'
                                }`}>
                                  {responsiblePerson}
                                  <div className={`absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent ${
                                    isDarkMode ? 'border-t-neutral-700' : 'border-t-slate-800'
                                  }`} />
                                </div>
                              )}
                            </div>
                            {!isLast && (
                              <div className={`h-0.5 flex-1 ${
                                isComplete
                                  ? 'bg-blue-500'
                                  : isDarkMode
                                  ? 'bg-neutral-700'
                                  : 'bg-slate-200'
                              }`} />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Conditional Content Based on Status */}
                {partner.status === 'active' ? (
                  <>
                    {/* Active Partner - Show Team & Business Info */}
                    <div className={`p-3 rounded-lg mb-3 ${ isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                      <div className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Team
                      </div>
                      <div className="space-y-1.5">
                        {partner.accountManager && (
                          <div className={`text-xs flex items-center gap-1.5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            <Users className="w-3 h-3" strokeWidth={1.5} />
                            <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-500'}>Account Manager:</span>
                            <span className="font-medium">{partner.accountManager}</span>
                          </div>
                        )}
                        {partner.successManager && (
                          <div className={`text-xs flex items-center gap-1.5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            <Users className="w-3 h-3" strokeWidth={1.5} />
                            <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-500'}>Success Manager:</span>
                            <span className="font-medium">{partner.successManager}</span>
                          </div>
                        )}
                        {partner.countryHead && (
                          <div className={`text-xs flex items-center gap-1.5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            <Shield className="w-3 h-3" strokeWidth={1.5} />
                            <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-500'}>Country Head:</span>
                            <span className="font-medium">{partner.countryHead}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Business Metrics */}
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <div className={`p-2 rounded ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Products
                        </div>
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {partner.productsAccess}
                        </div>
                      </div>

                      <div className={`p-2 rounded ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Revenue
                        </div>
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {partner.revenue}
                        </div>
                      </div>

                      <div className={`p-2 rounded ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Agreement
                        </div>
                        <div className={`text-xs font-medium flex items-center gap-1 ${
                          partner.agreementExpiryDays && partner.agreementExpiryDays < 30
                            ? 'text-orange-600'
                            : isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {partner.agreementExpiry ? (
                            <>
                              <Calendar className="w-3 h-3" strokeWidth={1.5} />
                              {partner.agreementExpiry.split(',')[0]}
                            </>
                          ) : (
                            <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-400'}>
                              N/A
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Pending Partner - Show Application Info */}
                    <div className={`p-3 rounded-lg mb-3 ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                      <div className="space-y-2">
                        {/* KYC Status */}
                        <div className="flex items-center justify-between">
                          <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            KYC Status
                          </div>
                          <div className={`px-2 py-0.5 rounded-full border text-xs ${
                            partner.kycStatus === 'verified' 
                              ? 'border-green-600 text-green-600 bg-green-500/10'
                              : partner.kycStatus === 'uploaded'
                              ? 'border-blue-600 text-blue-600 bg-blue-500/10'
                              : partner.kycStatus === 'rejected'
                              ? 'border-red-600 text-red-600 bg-red-500/10'
                              : isDarkMode 
                              ? 'border-neutral-600 text-neutral-400 bg-neutral-800'
                              : 'border-slate-300 text-slate-600 bg-white'
                          }`}>
                            {partner.kycStatus === 'verified' ? 'Verified' : 
                             partner.kycStatus === 'uploaded' ? 'Uploaded' : 
                             partner.kycStatus === 'rejected' ? 'Rejected' : 
                             'Pending'}
                          </div>
                        </div>

                        {/* Submitted By */}
                        {partner.submittedBy && (
                          <div className="flex items-start gap-1.5">
                            <Users className={`w-3 h-3 mt-0.5 flex-shrink-0 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`} strokeWidth={1.5} />
                            <div className="flex-1 min-w-0">
                              <div className={`text-[10px] ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                Submitted By
                              </div>
                              <div className={`text-xs ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                {partner.submittedBy}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Reviewed By */}
                        {partner.reviewedBy && (
                          <div className="flex items-start gap-1.5">
                            <Eye className={`w-3 h-3 mt-0.5 flex-shrink-0 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`} strokeWidth={1.5} />
                            <div className="flex-1 min-w-0">
                              <div className={`text-[10px] ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                Reviewed By
                              </div>
                              <div className={`text-xs ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                {partner.reviewedBy}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Applied Date */}
                        <div className="flex items-start gap-1.5">
                          <Calendar className={`w-3 h-3 mt-0.5 flex-shrink-0 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`} strokeWidth={1.5} />
                          <div className="flex-1 min-w-0">
                            <div className={`text-[10px] ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              Applied On
                            </div>
                            <div className={`text-xs ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                              {partner.joinedDate}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Primary Actions - Single row */}
                <div className="flex items-center gap-2">
                  {/* Application Stage */}
                  {partner.status === 'pending' && partner.onboardingStage === 'application' && (
                    <button className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      isDarkMode
                        ? 'bg-white text-black hover:bg-neutral-200'
                        : 'bg-black text-white hover:bg-gray-800'
                    }`}>
                      <CheckCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                      Send for Review
                    </button>
                  )}

                  {/* Under Review Stage */}
                  {partner.status === 'pending' && partner.onboardingStage === 'under-review' && (
                    <button className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      isDarkMode
                        ? 'bg-white text-black hover:bg-neutral-200'
                        : 'bg-black text-white hover:bg-gray-800'
                    }`}>
                      <Shield className="w-3.5 h-3.5" strokeWidth={1.5} />
                      Review & Approve
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Onboard New Partner Modal */}
      {showOnboardForm && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowOnboardForm(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl max-h-[85vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Onboard New Partner
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Add a new partner to the system
                </p>
              </div>
              <button
                onClick={() => setShowOnboardForm(false)}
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
              {/* Company Information */}
              <div>
                <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Company Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Company Name *
                    </label>
                    <input
                      type="text"
                      value={newPartner.companyName}
                      onChange={(e) => setNewPartner({ ...newPartner, companyName: e.target.value })}
                      placeholder="Enter company name"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      value={newPartner.contactPerson}
                      onChange={(e) => setNewPartner({ ...newPartner, contactPerson: e.target.value })}
                      placeholder="Enter contact name"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={newPartner.email}
                      onChange={(e) => setNewPartner({ ...newPartner, email: e.target.value })}
                      placeholder="email@company.com"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={newPartner.phone}
                      onChange={(e) => setNewPartner({ ...newPartner, phone: e.target.value })}
                      placeholder="+1 (555) 123-4567"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Country *
                    </label>
                    <input
                      type="text"
                      value={newPartner.country}
                      onChange={(e) => setNewPartner({ ...newPartner, country: e.target.value })}
                      placeholder="Enter country"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Website
                    </label>
                    <input
                      type="url"
                      value={newPartner.website}
                      onChange={(e) => setNewPartner({ ...newPartner, website: e.target.value })}
                      placeholder="https://www.company.com"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Partnership Details */}
              <div>
                <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Partnership Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Partnership Tier *
                    </label>
                    <select
                      value={newPartner.tier}
                      onChange={(e) => setNewPartner({ ...newPartner, tier: e.target.value as any })}
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="Referral">Referral</option>
                      <option value="Silver">Silver</option>
                      <option value="Gold">Gold</option>
                      <option value="Platinum">Platinum</option>
                    </select>
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Billing Cycle *
                    </label>
                    <select
                      value={newPartner.billingCycle}
                      onChange={(e) => setNewPartner({ ...newPartner, billingCycle: e.target.value as any })}
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="annually">Annually</option>
                    </select>
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Contract Start Date *
                    </label>
                    <DatePicker
                      isDarkMode={isDarkMode}
                      value={newPartner.contractStartDate}
                      onChange={(date) => setNewPartner({ ...newPartner, contractStartDate: date })}
                      placeholder="Select start date"
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Contract End Date *
                    </label>
                    <DatePicker
                      isDarkMode={isDarkMode}
                      value={newPartner.contractEndDate}
                      onChange={(date) => setNewPartner({ ...newPartner, contractEndDate: date })}
                      placeholder="Select end date"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Additional Notes
                </label>
                <textarea
                  value={newPartner.notes}
                  onChange={(e) => setNewPartner({ ...newPartner, notes: e.target.value })}
                  placeholder="Any additional information about this partnership..."
                  rows={3}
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
                  onClick={() => setShowOnboardForm(false)}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleOnboardPartner}
                  disabled={!newPartner.companyName || !newPartner.email || !newPartner.contactPerson}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    !newPartner.companyName || !newPartner.email || !newPartner.contactPerson
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  Onboard Partner
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Application Provisioning Modal */}
      {showProvisioningModal && selectedPartner && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowProvisioningModal(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Application Provisioning
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {selectedPartner.companyName}
                </p>
              </div>
              <button
                onClick={() => setShowProvisioningModal(false)}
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
              <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Select products and services to provision for this partner based on their tier level: <strong>{selectedPartner.tier}</strong>
              </p>

              {/* Product Selection */}
              <div>
                <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Products & Services
                </h3>
                <div className="space-y-2">
                  {['CRM Pro', 'Sales Pipeline', 'Marketing Suite', 'Analytics Dashboard', 'API Access'].map((product) => (
                    <label
                      key={product}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        isDarkMode
                          ? 'bg-neutral-900 border-neutral-700 hover:border-neutral-600'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <input type="checkbox" className="w-4 h-4" />
                      <Package className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                      <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {product}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => setShowProvisioningModal(false)}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    console.log('Provisioning access for', selectedPartner.id);
                    setShowProvisioningModal(false);
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  <Key className="w-4 h-4" strokeWidth={1.5} />
                  Provision Access
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}