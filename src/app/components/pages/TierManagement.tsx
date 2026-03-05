import { useState } from 'react';
import { Shield, Plus, Edit2, Trash2, TrendingUp, Users, Award, CheckCircle, X, Star, Crown, Zap, Target, ChevronRight, Globe, Eye, MapPin, DollarSign, Activity, BarChart3, ArrowUpRight, ArrowDownRight, Minus, MoreVertical } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PageHeader } from '../common/PageHeader';
import { PartnerManagementMenu } from '../common/PartnerManagementMenu';

interface TierManagementProps {
  isDarkMode: boolean;
  onNavigate?: (page: string) => void;
}

interface Partner {
  id: string;
  name: string;
  company: string;
  region: string;
  currentTier: string;
  revenue: number;
  deals: number;
  activePartners?: number;
  joinDate: string;
  progressToNextTier: number;
  nextTierRequirements: {
    revenueNeeded: number;
    dealsNeeded: number;
    activePartnersNeeded?: number;
  };
}

interface RegionalStats {
  region: string;
  partnerCount: number;
  revenue: string;
  deals: number;
}

interface Tier {
  id: string;
  name: string;
  description: string;
  icon: 'referral' | 'silver' | 'gold' | 'platinum';
  benefits: string[];
  requirements: {
    minRevenue: string;
    minDeals: number;
    minActivePartners?: number;
    certificationRequired: boolean;
  };
  commissionRate: string;
  partnersCount: number;
  status: 'active' | 'inactive';
  published: boolean;
  color: string;
  order: number;
  regionalDistribution: RegionalStats[];
  totalRevenue: string;
  avgDealSize: string;
  partners?: Partner[];
}

interface AppliedFilter {
  id: string;
  whereId: string;
  whereLabel: string;
  whatId: string;
  whatLabel: string;
}

export function TierManagement({ isDarkMode, onNavigate }: TierManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedFilters, setAppliedFilters] = useState<AppliedFilter[]>([]);
  const [showAddTierModal, setShowAddTierModal] = useState(false);
  const [showEditTierModal, setShowEditTierModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTier, setSelectedTier] = useState<Tier | null>(null);
  const [selectedTierForDetail, setSelectedTierForDetail] = useState<Tier | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [partnerListRegionFilter, setPartnerListRegionFilter] = useState<string>('all');

  // New tier form state
  const [newTier, setNewTier] = useState({
    name: '',
    description: '',
    minRevenue: '',
    minDeals: '',
    minActivePartners: '',
    certificationRequired: false,
    commissionRate: '',
    benefits: ['']
  });

  // Mock partner tiers data with regional distribution
  const allTiers: Tier[] = [
    {
      id: 'T-001',
      name: 'Platinum Partner',
      description: 'Elite partners with exceptional performance and strategic value',
      icon: 'platinum',
      benefits: [
        'Highest commission rates (30%)',
        'Dedicated account manager',
        'Priority product access',
        'Co-marketing opportunities',
        'Quarterly business reviews',
        'Executive sponsorship',
        'Custom integration support',
        'Exclusive event invitations'
      ],
      requirements: {
        minRevenue: '$500K',
        minDeals: 50,
        minActivePartners: 10,
        certificationRequired: true
      },
      commissionRate: '30%',
      partnersCount: 8,
      status: 'active',
      published: true,
      color: 'bg-slate-400',
      order: 1,
      totalRevenue: '$4.2M',
      avgDealSize: '$84K',
      regionalDistribution: [
        { region: 'North America', partnerCount: 4, revenue: '$2.1M', deals: 215 },
        { region: 'Europe', partnerCount: 3, revenue: '$1.5M', deals: 158 },
        { region: 'Asia Pacific', partnerCount: 1, revenue: '$600K', deals: 52 }
      ],
      partners: [
        {
          id: 'P-001',
          name: 'Sarah Johnson',
          company: 'TechVision Solutions',
          region: 'North America',
          currentTier: 'Platinum',
          revenue: 650000,
          deals: 68,
          activePartners: 15,
          joinDate: '2022-03-15',
          progressToNextTier: 100,
          nextTierRequirements: { revenueNeeded: 0, dealsNeeded: 0, activePartnersNeeded: 0 }
        },
        {
          id: 'P-002',
          name: 'Michael Chen',
          company: 'Global Integrators',
          region: 'Asia Pacific',
          currentTier: 'Platinum',
          revenue: 580000,
          deals: 52,
          activePartners: 12,
          joinDate: '2022-06-20',
          progressToNextTier: 100,
          nextTierRequirements: { revenueNeeded: 0, dealsNeeded: 0, activePartnersNeeded: 0 }
        }
      ]
    },
    {
      id: 'T-002',
      name: 'Gold Partner',
      description: 'High-performing partners with proven track record',
      icon: 'gold',
      benefits: [
        'Enhanced commission rates (25%)',
        'Priority support access',
        'Early product updates',
        'Marketing development funds',
        'Partner directory listing',
        'Training & certification',
        'Co-selling opportunities'
      ],
      requirements: {
        minRevenue: '$250K',
        minDeals: 25,
        minActivePartners: 5,
        certificationRequired: true
      },
      commissionRate: '25%',
      partnersCount: 18,
      status: 'active',
      published: true,
      color: 'bg-yellow-500',
      order: 2,
      totalRevenue: '$5.8M',
      avgDealSize: '$62K',
      regionalDistribution: [
        { region: 'North America', partnerCount: 8, revenue: '$2.8M', deals: 285 },
        { region: 'Europe', partnerCount: 6, revenue: '$1.9M', deals: 198 },
        { region: 'Asia Pacific', partnerCount: 4, revenue: '$1.1M', deals: 142 }
      ],
      partners: [
        {
          id: 'P-010',
          name: 'David Martinez',
          company: 'Innovate Partners',
          region: 'North America',
          currentTier: 'Gold',
          revenue: 420000,
          deals: 42,
          activePartners: 8,
          joinDate: '2023-01-10',
          progressToNextTier: 84,
          nextTierRequirements: { revenueNeeded: 80000, dealsNeeded: 8, activePartnersNeeded: 2 }
        },
        {
          id: 'P-011',
          name: 'Emma Wilson',
          company: 'CloudFirst Solutions',
          region: 'Europe',
          currentTier: 'Gold',
          revenue: 310000,
          deals: 35,
          activePartners: 6,
          joinDate: '2023-02-15',
          progressToNextTier: 62,
          nextTierRequirements: { revenueNeeded: 190000, dealsNeeded: 15, activePartnersNeeded: 4 }
        }
      ]
    },
    {
      id: 'T-003',
      name: 'Silver Partner',
      description: 'Growing partners building their practice',
      icon: 'silver',
      benefits: [
        'Standard commission rates (20%)',
        'Email & chat support',
        'Access to partner portal',
        'Sales & marketing materials',
        'Monthly training webinars',
        'Partner community access'
      ],
      requirements: {
        minRevenue: '$100K',
        minDeals: 10,
        certificationRequired: false
      },
      commissionRate: '20%',
      partnersCount: 34,
      status: 'active',
      published: true,
      color: 'bg-slate-300',
      order: 3,
      totalRevenue: '$4.5M',
      avgDealSize: '$38K',
      regionalDistribution: [
        { region: 'North America', partnerCount: 15, revenue: '$2.1M', deals: 425 },
        { region: 'Europe', partnerCount: 12, revenue: '$1.6M', deals: 358 },
        { region: 'Asia Pacific', partnerCount: 7, revenue: '$800K', deals: 182 }
      ],
      partners: [
        {
          id: 'P-020',
          name: 'James Anderson',
          company: 'StartUp Enablers',
          region: 'North America',
          currentTier: 'Silver',
          revenue: 185000,
          deals: 22,
          activePartners: 0,
          joinDate: '2023-08-05',
          progressToNextTier: 74,
          nextTierRequirements: { revenueNeeded: 65000, dealsNeeded: 3, activePartnersNeeded: 5 }
        }
      ]
    },
    {
      id: 'T-004',
      name: 'Referral Partner',
      description: 'Entry-level partners starting their journey',
      icon: 'referral',
      benefits: [
        'Basic commission rates (15%)',
        'Access to partner portal',
        'Basic sales materials',
        'Online training resources',
        'Self-service support'
      ],
      requirements: {
        minRevenue: '$0',
        minDeals: 0,
        certificationRequired: false
      },
      commissionRate: '15%',
      partnersCount: 57,
      status: 'active',
      published: false,
      color: 'bg-blue-500',
      order: 4,
      totalRevenue: '$2.1M',
      avgDealSize: '$18K',
      regionalDistribution: [
        { region: 'North America', partnerCount: 25, revenue: '$1.0M', deals: 312 },
        { region: 'Europe', partnerCount: 18, revenue: '$700K', deals: 245 },
        { region: 'Asia Pacific', partnerCount: 14, revenue: '$400K', deals: 158 }
      ],
      partners: [
        {
          id: 'P-030',
          name: 'Lisa Thompson',
          company: 'Freelance Consultant',
          region: 'North America',
          currentTier: 'Referral',
          revenue: 45000,
          deals: 5,
          activePartners: 0,
          joinDate: '2024-01-10',
          progressToNextTier: 45,
          nextTierRequirements: { revenueNeeded: 55000, dealsNeeded: 5 }
        }
      ]
    }
  ];

  const filteredTiers = allTiers.filter(tier => {
    const matchesSearch = tier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tier.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilters = appliedFilters.every(filter => {
      if (filter.whereId === 'status') {
        return tier.status === filter.whatId;
      }
      if (filter.whereId === 'published') {
        return tier.published.toString() === filter.whatId;
      }
      return true;
    });
    return matchesSearch && matchesFilters;
  }).sort((a, b) => a.order - b.order);

  const stats = {
    total: allTiers.length,
    active: allTiers.filter(t => t.status === 'active').length,
    totalPartners: allTiers.reduce((sum, t) => sum + t.partnersCount, 0),
    avgCommission: '22.5%'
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

  const handleEditTier = (tier: Tier) => {
    setSelectedTier(tier);
    setNewTier({
      name: tier.name,
      description: tier.description,
      minRevenue: tier.requirements.minRevenue,
      minDeals: tier.requirements.minDeals.toString(),
      minActivePartners: tier.requirements.minActivePartners?.toString() || '',
      certificationRequired: tier.requirements.certificationRequired,
      commissionRate: tier.commissionRate,
      benefits: tier.benefits
    });
    setShowEditTierModal(true);
    setOpenMenuId(null);
  };

  const handleDeleteTier = (tier: Tier) => {
    setSelectedTier(tier);
    setShowDeleteModal(true);
    setOpenMenuId(null);
  };

  const handleViewDetails = (tier: Tier) => {
    setSelectedTierForDetail(tier);
    setOpenMenuId(null);
  };

  const handleTogglePublish = (tier: Tier) => {
    console.log('Toggle publish status for:', tier.name);
    setOpenMenuId(null);
  };

  const handleSaveTier = () => {
    console.log('Saving tier:', newTier);
    setShowAddTierModal(false);
    setShowEditTierModal(false);
    // Reset form
    setNewTier({
      name: '',
      description: '',
      minRevenue: '',
      minDeals: '',
      minActivePartners: '',
      certificationRequired: false,
      commissionRate: '',
      benefits: ['']
    });
  };

  const handleAddBenefit = () => {
    setNewTier({ ...newTier, benefits: [...newTier.benefits, ''] });
  };

  const handleRemoveBenefit = (index: number) => {
    setNewTier({
      ...newTier,
      benefits: newTier.benefits.filter((_, i) => i !== index)
    });
  };

  const handleBenefitChange = (index: number, value: string) => {
    const updatedBenefits = [...newTier.benefits];
    updatedBenefits[index] = value;
    setNewTier({ ...newTier, benefits: updatedBenefits });
  };

  const getTierIcon = (iconType: string) => {
    switch (iconType) {
      case 'platinum':
        return <Crown className="w-6 h-6 text-slate-400" strokeWidth={1.5} />;
      case 'gold':
        return <Star className="w-6 h-6 text-yellow-500" strokeWidth={1.5} />;
      case 'silver':
        return <Award className="w-6 h-6 text-slate-400" strokeWidth={1.5} />;
      case 'referral':
        return <Target className="w-6 h-6 text-blue-500" strokeWidth={1.5} />;
      default:
        return <Shield className="w-6 h-6" strokeWidth={1.5} />;
    }
  };

  // Filter dimensions for PageHeader
  const filterDimensions = [
    {
      id: 'status',
      label: 'Status',
      values: [
        { id: 'active', label: 'Active' },
        { id: 'inactive', label: 'Inactive' }
      ]
    },
    {
      id: 'published',
      label: 'Published',
      values: [
        { id: 'true', label: 'Published' },
        { id: 'false', label: 'Unpublished' }
      ]
    }
  ];

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <PageHeader
          title="Tier Management"
          description="Manage partner relationship tiers and progression criteria"
          isDarkMode={isDarkMode}
          showStats={true}
          stats={[
            { id: 'total', label: 'Total Tiers', value: stats.total },
            { id: 'active', label: 'Active', value: stats.active, color: '#22c55e' },
            { id: 'partners', label: 'Total Partners', value: stats.totalPartners, color: '#3b82f6' },
            { id: 'commission', label: 'Avg Commission', value: stats.avgCommission, color: '#8b5cf6' }
          ]}
          showSearch={true}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="Search partner tiers..."
          showFilter={true}
          filterDimensions={filterDimensions}
          appliedFilters={appliedFilters}
          onAddFilter={handleAddFilter}
          onRemoveFilter={handleRemoveFilter}
          onClearAllFilters={handleClearAllFilters}
          actionButtons={
            <div className="flex items-center gap-2">
              <PartnerManagementMenu 
                isDarkMode={isDarkMode}
                onNavigate={onNavigate}
                currentPage="tier-management"
              />
              <button
                onClick={() => setShowAddTierModal(true)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
                Add New Tier
              </button>
            </div>
          }
        />

        {/* Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTiers.map((tier) => (
            <div
              key={tier.id}
              onClick={() => setSelectedTierForDetail(tier)}
              className={`rounded-xl border p-6 cursor-pointer transition-all hover:shadow-lg ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600' : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Tier Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`font-semibold text-lg ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {tier.name}
                      </h3>
                      {tier.published ? (
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1.5 border ${
                          isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                        }`}>
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                          Published
                        </span>
                      ) : (
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1.5 border ${
                          isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                        }`}>
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-500"></div>
                          Draft
                        </span>
                      )}
                    </div>
                    <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      {tier.description}
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === tier.id ? null : tier.id);
                    }}
                    className={`p-2 rounded-lg transition-colors ${
                      isDarkMode
                        ? 'hover:bg-neutral-700 text-neutral-400 hover:text-white'
                        : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
                  </button>

                  {/* Dropdown Menu */}
                  {openMenuId === tier.id && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(null);
                        }}
                      />
                      <div className={`absolute right-0 top-10 w-48 rounded-lg shadow-lg border z-20 py-1 ${
                        isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                      }`}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewDetails(tier);
                          }}
                          className={`w-full px-4 py-2 text-left text-sm flex items-center gap-2 transition-colors ${
                            isDarkMode
                              ? 'text-neutral-300 hover:bg-neutral-700'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <Eye className="w-4 h-4" strokeWidth={1.5} />
                          View Details
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditTier(tier);
                          }}
                          className={`w-full px-4 py-2 text-left text-sm flex items-center gap-2 transition-colors ${
                            isDarkMode
                              ? 'text-neutral-300 hover:bg-neutral-700'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <Edit2 className="w-4 h-4" strokeWidth={1.5} />
                          Edit Tier
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTogglePublish(tier);
                          }}
                          className={`w-full px-4 py-2 text-left text-sm flex items-center gap-2 transition-colors ${
                            isDarkMode
                              ? 'text-neutral-300 hover:bg-neutral-700'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {tier.published ? (
                            <>
                              <X className="w-4 h-4" strokeWidth={1.5} />
                              Unpublish
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-4 h-4" strokeWidth={1.5} />
                              Publish
                            </>
                          )}
                        </button>
                        <div className={`h-px my-1 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`} />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteTier(tier);
                          }}
                          className={`w-full px-4 py-2 text-left text-sm flex items-center gap-2 transition-colors ${
                            isDarkMode
                              ? 'text-red-400 hover:bg-red-500/10'
                              : 'text-red-600 hover:bg-red-50'
                          }`}
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          Delete Tier
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Regional Distribution Preview */}
              <div className={`p-3 rounded-lg mb-4 ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                <div className={`text-xs mb-2 flex items-center gap-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  <Globe className="w-3 h-3" strokeWidth={1.5} />
                  REGIONAL DISTRIBUTION
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {tier.regionalDistribution.slice(0, 3).map((region) => (
                    <div
                      key={region.region}
                      className={`px-2 py-1 rounded text-xs flex items-center gap-1 ${
                        isDarkMode ? 'bg-neutral-800 text-neutral-300' : 'bg-white text-slate-700'
                      }`}
                    >
                      <MapPin className="w-3 h-3" strokeWidth={1.5} />
                      {region.region}: {region.partnerCount}
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Commission Rate
                  </div>
                  <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {tier.commissionRate}
                  </div>
                </div>

                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Total Partners
                  </div>
                  <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {tier.partnersCount}
                  </div>
                </div>
              </div>

              {/* Requirements */}
              <div className={`p-4 rounded-lg mb-4 ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                <div className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  REQUIREMENTS TO QUALIFY
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      Min. Annual Revenue
                    </span>
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {tier.requirements.minRevenue}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      Min. Closed Deals
                    </span>
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {tier.requirements.minDeals}
                    </span>
                  </div>
                  {tier.requirements.minActivePartners && (
                    <div className="flex items-center justify-between">
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        Min. Active Partners
                      </span>
                      <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {tier.requirements.minActivePartners}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      Certification
                    </span>
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {tier.requirements.certificationRequired ? 'Required' : 'Optional'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div>
                <div className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  BENEFITS & PERKS
                </div>
                <div className="space-y-1.5">
                  {tier.benefits.slice(0, 5).map((benefit, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${tier.color.replace('bg-', 'text-')}`} strokeWidth={1.5} />
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        {benefit}
                      </span>
                    </div>
                  ))}
                  {tier.benefits.length > 5 && (
                    <div className={`text-xs pl-6 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      +{tier.benefits.length - 5} more benefits
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tier Detail Slide-Out Panel */}
      {selectedTierForDetail && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => {
              setSelectedTierForDetail(null);
              setSelectedPartner(null);
              setPartnerListRegionFilter('all');
            }}
          />
          <div className={`fixed right-0 top-0 h-full w-full max-w-4xl overflow-auto shadow-2xl z-50 transform transition-transform ${
            isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
          }`}>
            {/* Detail Header */}
            <div className={`sticky top-0 z-10 border-b ${
              isDarkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-start justify-between p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-4 rounded-xl ${selectedTierForDetail.color}/10`}>
                    {getTierIcon(selectedTierForDetail.icon)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {selectedTierForDetail.name}
                      </h2>
                      {selectedTierForDetail.published ? (
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1.5 border ${
                          isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                        }`}>
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                          Published
                        </span>
                      ) : (
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1.5 border ${
                          isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                        }`}>
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-500"></div>
                          Draft
                        </span>
                      )}
                    </div>
                    <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      {selectedTierForDetail.description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedTierForDetail(null);
                    setSelectedPartner(null);
                    setPartnerListRegionFilter('all');
                  }}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? 'hover:bg-neutral-800 text-neutral-300'
                      : 'hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-4 gap-4 px-6 pb-6">
                <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Total Partners
                  </div>
                  <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {selectedTierForDetail.partnersCount}
                  </div>
                </div>
                <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Total Revenue
                  </div>
                  <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {selectedTierForDetail.totalRevenue}
                  </div>
                </div>
                <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Avg Deal Size
                  </div>
                  <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {selectedTierForDetail.avgDealSize}
                  </div>
                </div>
                <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Commission Rate
                  </div>
                  <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {selectedTierForDetail.commissionRate}
                  </div>
                </div>
              </div>
            </div>

            {/* Detail Content */}
            <div className="p-6 space-y-6">
              {/* Partner List View */}
              {!selectedPartner && (
                <>
                  {/* Region Filter */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Partners in {selectedTierForDetail.name}
                      </h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${isDarkMode ? 'bg-neutral-800 text-neutral-400' : 'bg-slate-100 text-slate-600'}`}>
                        {selectedTierForDetail.partners?.filter(p => partnerListRegionFilter === 'all' || p.region === partnerListRegionFilter).length || 0}
                      </span>
                    </div>
                    
                    {/* Region Tabs */}
                    <div className="flex items-center gap-2 mb-4">
                      <button
                        onClick={() => setPartnerListRegionFilter('all')}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          partnerListRegionFilter === 'all'
                            ? isDarkMode
                              ? 'bg-white text-black'
                              : 'bg-black text-white'
                            : isDarkMode
                            ? 'bg-neutral-800 text-neutral-400 hover:text-white'
                            : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        All Regions
                      </button>
                      {selectedTierForDetail.regionalDistribution.map((region) => (
                        <button
                          key={region.region}
                          onClick={() => setPartnerListRegionFilter(region.region)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                            partnerListRegionFilter === region.region
                              ? isDarkMode
                                ? 'bg-white text-black'
                                : 'bg-black text-white'
                              : isDarkMode
                              ? 'bg-neutral-800 text-neutral-400 hover:text-white'
                              : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {region.region}
                          <span className={`ml-1.5 ${partnerListRegionFilter === region.region ? 'opacity-70' : 'opacity-50'}`}>
                            ({region.partnerCount})
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Partner List */}
                    <div className="space-y-3">
                      {selectedTierForDetail.partners
                        ?.filter(p => partnerListRegionFilter === 'all' || p.region === partnerListRegionFilter)
                        .map((partner) => (
                          <div
                            key={partner.id}
                            onClick={() => setSelectedPartner(partner)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all hover:shadow-md ${
                              isDarkMode ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600' : 'bg-white border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    {partner.name}
                                  </div>
                                  <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                                </div>
                                <div className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                  {partner.company}
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center gap-1">
                                    <MapPin className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                                    <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                      {partner.region}
                                    </span>
                                  </div>
                                  <span className={`text-xs ${isDarkMode ? 'text-neutral-600' : 'text-slate-300'}`}>•</span>
                                  <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                    Joined {new Date(partner.joinDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                  </span>
                                </div>
                              </div>
                              <div className="text-right ml-4">
                                <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                  Progress
                                </div>
                                <div className={`text-2xl font-bold mb-1 ${
                                  partner.progressToNextTier === 100 
                                    ? 'text-green-500' 
                                    : partner.progressToNextTier >= 75 
                                    ? 'text-yellow-500' 
                                    : partner.progressToNextTier >= 50
                                    ? 'text-blue-500'
                                    : isDarkMode ? 'text-neutral-400' : 'text-slate-500'
                                }`}>
                                  {partner.progressToNextTier}%
                                </div>
                              </div>
                            </div>

                            {/* Progress Bar */}
                            <div className={`w-full h-2 rounded-full mb-3 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                              <div
                                className={`h-full rounded-full transition-all ${
                                  partner.progressToNextTier === 100 
                                    ? 'bg-green-500' 
                                    : partner.progressToNextTier >= 75 
                                    ? 'bg-yellow-500' 
                                    : partner.progressToNextTier >= 50
                                    ? 'bg-blue-500'
                                    : 'bg-slate-400'
                                }`}
                                style={{ width: `${partner.progressToNextTier}%` }}
                              />
                            </div>

                            {/* Metrics Grid */}
                            <div className="grid grid-cols-3 gap-3">
                              <div>
                                <div className={`text-xs mb-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                  Revenue
                                </div>
                                <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                  ${(partner.revenue / 1000).toFixed(0)}K
                                </div>
                              </div>
                              <div>
                                <div className={`text-xs mb-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                  Deals
                                </div>
                                <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                  {partner.deals}
                                </div>
                              </div>
                              <div>
                                <div className={`text-xs mb-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                  Active Partners
                                </div>
                                <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                  {partner.activePartners || 0}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </>
              )}

              {/* Partner Analytics View */}
              {selectedPartner && (
                <>
                  {/* Back Button */}
                  <button
                    onClick={() => setSelectedPartner(null)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors mb-4 ${
                      isDarkMode
                        ? 'bg-neutral-800 text-neutral-300 hover:text-white'
                        : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" strokeWidth={1.5} />
                    Back to Partners
                  </button>

                  {/* Partner Header */}
                  <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className={`text-xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {selectedPartner.name}
                        </h3>
                        <div className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {selectedPartner.company}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs border ${
                            isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                          }`}>
                            <MapPin className="w-3 h-3 inline mr-1" strokeWidth={1.5} />
                            {selectedPartner.region}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-xs border ${
                            isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'
                          }`}>
                            {selectedPartner.currentTier} Partner
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Member Since
                        </div>
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {new Date(selectedPartner.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </div>
                      </div>
                    </div>

                    {/* Progress to Next Tier */}
                    <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          Progress to Next Tier
                        </span>
                        <span className={`text-2xl font-bold ${
                          selectedPartner.progressToNextTier === 100 
                            ? 'text-green-500' 
                            : selectedPartner.progressToNextTier >= 75 
                            ? 'text-yellow-500' 
                            : 'text-blue-500'
                        }`}>
                          {selectedPartner.progressToNextTier}%
                        </span>
                      </div>
                      <div className={`w-full h-3 rounded-full ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-200'}`}>
                        <div
                          className={`h-full rounded-full ${
                            selectedPartner.progressToNextTier === 100 
                              ? 'bg-green-500' 
                              : selectedPartner.progressToNextTier >= 75 
                              ? 'bg-yellow-500' 
                              : 'bg-blue-500'
                          }`}
                          style={{ width: `${selectedPartner.progressToNextTier}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div>
                    <h4 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Performance Metrics
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className={`p-5 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <DollarSign className={`w-5 h-5 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} strokeWidth={1.5} />
                          <TrendingUp className={`w-4 h-4 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} strokeWidth={1.5} />
                        </div>
                        <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Total Revenue
                        </div>
                        <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          ${(selectedPartner.revenue / 1000).toFixed(0)}K
                        </div>
                        <div className={`text-xs mt-1 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
                          +12% vs last quarter
                        </div>
                      </div>

                      <div className={`p-5 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <Target className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} strokeWidth={1.5} />
                          <TrendingUp className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} strokeWidth={1.5} />
                        </div>
                        <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Deals Closed
                        </div>
                        <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {selectedPartner.deals}
                        </div>
                        <div className={`text-xs mt-1 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                          +8% vs last quarter
                        </div>
                      </div>

                      <div className={`p-5 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <Users className={`w-5 h-5 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} strokeWidth={1.5} />
                          <TrendingUp className={`w-4 h-4 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} strokeWidth={1.5} />
                        </div>
                        <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Active Partners
                        </div>
                        <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {selectedPartner.activePartners || 0}
                        </div>
                        <div className={`text-xs mt-1 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                          +3 this quarter
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Requirements to Next Tier */}
                  {selectedPartner.progressToNextTier < 100 && (
                    <div>
                      <h4 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Requirements for Next Tier
                      </h4>
                      <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                        <div className="space-y-4">
                          {selectedPartner.nextTierRequirements.revenueNeeded > 0 && (
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <DollarSign className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    Additional Revenue Needed
                                  </span>
                                </div>
                                <span className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                  ${(selectedPartner.nextTierRequirements.revenueNeeded / 1000).toFixed(0)}K
                                </span>
                              </div>
                              <div className={`w-full h-2 rounded-full ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                                <div
                                  className="h-full rounded-full bg-green-500"
                                  style={{ 
                                    width: `${Math.min(100, (selectedPartner.revenue / (selectedPartner.revenue + selectedPartner.nextTierRequirements.revenueNeeded)) * 100)}%` 
                                  }}
                                />
                              </div>
                            </div>
                          )}

                          {selectedPartner.nextTierRequirements.dealsNeeded > 0 && (
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <Target className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    Additional Deals Needed
                                  </span>
                                </div>
                                <span className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                  {selectedPartner.nextTierRequirements.dealsNeeded}
                                </span>
                              </div>
                              <div className={`w-full h-2 rounded-full ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                                <div
                                  className="h-full rounded-full bg-blue-500"
                                  style={{ 
                                    width: `${Math.min(100, (selectedPartner.deals / (selectedPartner.deals + selectedPartner.nextTierRequirements.dealsNeeded)) * 100)}%` 
                                  }}
                                />
                              </div>
                            </div>
                          )}

                          {selectedPartner.nextTierRequirements.activePartnersNeeded && selectedPartner.nextTierRequirements.activePartnersNeeded > 0 && (
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <Users className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    Additional Active Partners Needed
                                  </span>
                                </div>
                                <span className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                  {selectedPartner.nextTierRequirements.activePartnersNeeded}
                                </span>
                              </div>
                              <div className={`w-full h-2 rounded-full ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                                <div
                                  className="h-full rounded-full bg-purple-500"
                                  style={{ 
                                    width: `${Math.min(100, ((selectedPartner.activePartners || 0) / ((selectedPartner.activePartners || 0) + selectedPartner.nextTierRequirements.activePartnersNeeded)) * 100)}%` 
                                  }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Recent Activity */}
                  <div>
                    <h4 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Recent Activity
                    </h4>
                    <div className="space-y-3">
                      <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-green-500/10' : 'bg-green-50'}`}>
                            <DollarSign className="w-4 h-4 text-green-500" strokeWidth={1.5} />
                          </div>
                          <div className="flex-1">
                            <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              Deal Closed - $45,000
                            </div>
                            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              Enterprise subscription for Acme Corp
                            </div>
                            <div className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              2 days ago
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-50'}`}>
                            <Users className="w-4 h-4 text-blue-500" strokeWidth={1.5} />
                          </div>
                          <div className="flex-1">
                            <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              New Partner Recruited
                            </div>
                            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              Added TechStart Solutions to network
                            </div>
                            <div className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              1 week ago
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-purple-500/10' : 'bg-purple-50'}`}>
                            <Award className="w-4 h-4 text-purple-500" strokeWidth={1.5} />
                          </div>
                          <div className="flex-1">
                            <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              Certification Completed
                            </div>
                            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              Advanced Sales Training Program
                            </div>
                            <div className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              2 weeks ago
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Revenue Trend Chart */}
                  <div>
                    <h4 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Revenue Trend (Last 6 Months)
                    </h4>
                    <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                      <ResponsiveContainer width="100%" height={300}>
                        <AreaChart
                          data={[
                            { month: 'Jul', revenue: Math.floor(selectedPartner.revenue * 0.65 / 1000) },
                            { month: 'Aug', revenue: Math.floor(selectedPartner.revenue * 0.72 / 1000) },
                            { month: 'Sep', revenue: Math.floor(selectedPartner.revenue * 0.78 / 1000) },
                            { month: 'Oct', revenue: Math.floor(selectedPartner.revenue * 0.85 / 1000) },
                            { month: 'Nov', revenue: Math.floor(selectedPartner.revenue * 0.92 / 1000) },
                            { month: 'Dec', revenue: Math.floor(selectedPartner.revenue / 1000) },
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
                  </div>

                  {/* Deals Closed Trend Chart */}
                  <div>
                    <h4 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Deals Closed (Last 6 Months)
                    </h4>
                    <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart
                          data={[
                            { month: 'Jul', deals: Math.floor(selectedPartner.deals * 0.68) },
                            { month: 'Aug', deals: Math.floor(selectedPartner.deals * 0.74) },
                            { month: 'Sep', deals: Math.floor(selectedPartner.deals * 0.81) },
                            { month: 'Oct', deals: Math.floor(selectedPartner.deals * 0.87) },
                            { month: 'Nov', deals: Math.floor(selectedPartner.deals * 0.93) },
                            { month: 'Dec', deals: selectedPartner.deals },
                          ]}
                          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                        >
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
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: isDarkMode ? '#262626' : '#ffffff',
                              border: `1px solid ${isDarkMode ? '#404040' : '#e2e8f0'}`,
                              borderRadius: '8px',
                              color: isDarkMode ? '#ffffff' : '#0f172a'
                            }}
                            formatter={(value: number) => [value, 'Deals']}
                            labelStyle={{ color: isDarkMode ? '#a3a3a3' : '#64748b' }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="deals" 
                            stroke="#3b82f6" 
                            strokeWidth={2}
                            dot={{ fill: '#3b82f6', r: 4 }}
                            activeDot={{ r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </>
              )}

              {/* Regional Distribution (Old Content - Hidden) */}
              <div className="hidden">
                <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Regional Distribution
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {selectedTierForDetail.regionalDistribution.map((region) => (
                    <div
                      key={region.region}
                      className={`p-4 rounded-xl border ${
                        isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <MapPin className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                          <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {region.region}
                          </span>
                        </div>
                        <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {region.partnerCount} partners
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            Revenue
                          </div>
                          <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {region.revenue}
                          </div>
                        </div>
                        <div>
                          <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            Deals Closed
                          </div>
                          <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {region.deals}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Partner Progress Tracking */}
              <div>
                <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Partner Progress Tracking
                </h3>
                <div className="space-y-3">
                  {selectedTierForDetail.partners && selectedTierForDetail.partners.length > 0 ? (
                    selectedTierForDetail.partners.map((partner) => (
                      <div
                        key={partner.id}
                        className={`p-4 rounded-xl border ${
                          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {partner.name}
                            </div>
                            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              {partner.company} • {partner.region}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              Progress to Next Tier
                            </div>
                            <div className={`text-lg font-bold ${
                              partner.progressToNextTier === 100 
                                ? 'text-green-500' 
                                : partner.progressToNextTier >= 75 
                                ? 'text-yellow-500' 
                                : isDarkMode ? 'text-white' : 'text-slate-900'
                            }`}>
                              {partner.progressToNextTier}%
                            </div>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className={`w-full h-2 rounded-full mb-3 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                          <div
                            className={`h-full rounded-full transition-all ${
                              partner.progressToNextTier === 100 
                                ? 'bg-green-500' 
                                : partner.progressToNextTier >= 75 
                                ? 'bg-yellow-500' 
                                : 'bg-blue-500'
                            }`}
                            style={{ width: `${partner.progressToNextTier}%` }}
                          />
                        </div>

                        {/* Current Performance */}
                        <div className="grid grid-cols-3 gap-3 mb-3">
                          <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                            <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              Revenue
                            </div>
                            <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              ${(partner.revenue / 1000).toFixed(0)}K
                            </div>
                          </div>
                          <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                            <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              Deals
                            </div>
                            <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {partner.deals}
                            </div>
                          </div>
                          <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                            <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              Active Partners
                            </div>
                            <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {partner.activePartners || 0}
                            </div>
                          </div>
                        </div>

                        {/* Requirements to Next Tier */}
                        {partner.progressToNextTier < 100 && (
                          <div className={`p-3 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}>
                            <div className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              NEEDED FOR NEXT TIER
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              {partner.nextTierRequirements.revenueNeeded > 0 && (
                                <div className={`flex items-center gap-1 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                  <DollarSign className="w-3 h-3" strokeWidth={1.5} />
                                  ${(partner.nextTierRequirements.revenueNeeded / 1000).toFixed(0)}K revenue
                                </div>
                              )}
                              {partner.nextTierRequirements.dealsNeeded > 0 && (
                                <div className={`flex items-center gap-1 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                  <Activity className="w-3 h-3" strokeWidth={1.5} />
                                  {partner.nextTierRequirements.dealsNeeded} deals
                                </div>
                              )}
                              {partner.nextTierRequirements.activePartnersNeeded && partner.nextTierRequirements.activePartnersNeeded > 0 && (
                                <div className={`flex items-center gap-1 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                  <Users className="w-3 h-3" strokeWidth={1.5} />
                                  {partner.nextTierRequirements.activePartnersNeeded} partners
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className={`p-8 rounded-xl border text-center ${
                      isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}>
                      <Users className={`w-12 h-12 mx-auto mb-3 ${isDarkMode ? 'text-neutral-600' : 'text-slate-300'}`} strokeWidth={1.5} />
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        No partner data available for this tier
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Tier Requirements & Benefits */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Qualification Requirements
                  </h3>
                  <div className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                          Min. Annual Revenue
                        </span>
                        <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {selectedTierForDetail.requirements.minRevenue}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                          Min. Closed Deals
                        </span>
                        <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {selectedTierForDetail.requirements.minDeals}
                        </span>
                      </div>
                      {selectedTierForDetail.requirements.minActivePartners && (
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            Min. Active Partners
                          </span>
                          <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {selectedTierForDetail.requirements.minActivePartners}
                          </span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                          Certification
                        </span>
                        <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {selectedTierForDetail.requirements.certificationRequired ? 'Required' : 'Optional'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Benefits & Perks
                  </h3>
                  <div className={`p-4 rounded-xl border ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    <div className="space-y-2">
                      {selectedTierForDetail.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${selectedTierForDetail.color.replace('bg-', 'text-')}`} strokeWidth={1.5} />
                          <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Add/Edit Tier Modal */}
      {(showAddTierModal || showEditTierModal) && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => {
              setShowAddTierModal(false);
              setShowEditTierModal(false);
            }}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl max-h-[85vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {showEditTierModal ? 'Edit Partner Tier' : 'Add New Partner Tier'}
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {showEditTierModal ? 'Update tier requirements and benefits' : 'Create a new partnership tier level'}
                </p>
              </div>
              <button
                onClick={() => {
                  setShowAddTierModal(false);
                  setShowEditTierModal(false);
                }}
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
              {/* Basic Information */}
              <div>
                <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Basic Information
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Tier Name *
                    </label>
                    <input
                      type="text"
                      value={newTier.name}
                      onChange={(e) => setNewTier({ ...newTier, name: e.target.value })}
                      placeholder="e.g., Platinum Partner, Gold Partner"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Description *
                    </label>
                    <textarea
                      value={newTier.description}
                      onChange={(e) => setNewTier({ ...newTier, description: e.target.value })}
                      placeholder="Brief description of this partner tier"
                      rows={2}
                      className={`w-full px-3 py-2 rounded-lg border text-sm resize-none ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Commission Rate *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={newTier.commissionRate}
                        onChange={(e) => setNewTier({ ...newTier, commissionRate: e.target.value })}
                        placeholder="e.g., 25%"
                        className={`w-full px-3 py-2 rounded-lg border text-sm ${
                          isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                            : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Requirements */}
              <div>
                <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Qualification Requirements
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Min. Annual Revenue
                    </label>
                    <input
                      type="text"
                      value={newTier.minRevenue}
                      onChange={(e) => setNewTier({ ...newTier, minRevenue: e.target.value })}
                      placeholder="e.g., $250K"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Min. Closed Deals
                    </label>
                    <input
                      type="number"
                      value={newTier.minDeals}
                      onChange={(e) => setNewTier({ ...newTier, minDeals: e.target.value })}
                      placeholder="e.g., 25"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Min. Active Partners
                    </label>
                    <input
                      type="number"
                      value={newTier.minActivePartners}
                      onChange={(e) => setNewTier({ ...newTier, minActivePartners: e.target.value })}
                      placeholder="Optional"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Certification
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newTier.certificationRequired}
                        onChange={(e) => setNewTier({ ...newTier, certificationRequired: e.target.checked })}
                        className={`w-4 h-4 rounded ${
                          isDarkMode
                            ? 'bg-neutral-700 border-neutral-600'
                            : 'bg-white border-slate-300'
                        }`}
                      />
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        Certification Required
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Benefits & Perks
                  </h3>
                  <button
                    onClick={handleAddBenefit}
                    className={`text-xs px-2 py-1 rounded transition-colors ${
                      isDarkMode
                        ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    + Add Benefit
                  </button>
                </div>
                <div className="space-y-2">
                  {newTier.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={benefit}
                        onChange={(e) => handleBenefitChange(index, e.target.value)}
                        placeholder={`Benefit ${index + 1}`}
                        className={`flex-1 px-3 py-2 rounded-lg border text-sm ${
                          isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                            : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        }`}
                      />
                      {newTier.benefits.length > 1 && (
                        <button
                          onClick={() => handleRemoveBenefit(index)}
                          className={`p-2 rounded-lg transition-colors ${
                            isDarkMode
                              ? 'hover:bg-red-500/10 text-neutral-400 hover:text-red-400'
                              : 'hover:bg-red-50 text-slate-500 hover:text-red-600'
                          }`}
                        >
                          <X className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowAddTierModal(false);
                    setShowEditTierModal(false);
                  }}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveTier}
                  disabled={!newTier.name || !newTier.description || !newTier.commissionRate}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    !newTier.name || !newTier.description || !newTier.commissionRate
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  {showEditTierModal ? 'Update Tier' : 'Create Tier'}
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedTier && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowDeleteModal(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className="p-6">
              <h2 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Delete Partner Tier
              </h2>
              <p className={`text-sm mb-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                Are you sure you want to delete the "{selectedTier.name}" tier? This tier has {selectedTier.partnersCount} partner(s) currently assigned to it. This action cannot be undone.
              </p>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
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
                    console.log('Deleting tier:', selectedTier.id);
                    setShowDeleteModal(false);
                  }}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20'
                      : 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                  }`}
                >
                  Delete Tier
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
