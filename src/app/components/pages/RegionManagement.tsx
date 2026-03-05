import { useState } from 'react';
import { Globe, Plus, Search, Filter, MapPin, Users, TrendingUp, Building2, Mail, Phone, UserCircle, Edit, X, ChevronDown, User, MoreVertical, Eye, Trash2 } from 'lucide-react';
import { PageHeader } from '../common/PageHeader';
import { PartnerManagementMenu } from '../common/PartnerManagementMenu';

interface RegionManagementProps {
  isDarkMode: boolean;
  onNavigate?: (page: string) => void;
}

interface RegionManager {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'Region Head' | 'Account Manager' | 'Success Manager';
  assignedDate?: string;
}

interface Region {
  id: string;
  name: string;
  code: string;
  countries: string[];
  totalPartners: number;
  activePartners: number;
  revenue: string;
  growth: string;
  regionHead?: RegionManager;
  accountManagers: RegionManager[];
  successManagers: RegionManager[];
}

interface AppliedFilter {
  id: string;
  whereId: string;
  whereLabel: string;
  whatId: string;
  whatLabel: string;
}

export function RegionManagement({ isDarkMode, onNavigate }: RegionManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedFilters, setAppliedFilters] = useState<AppliedFilter[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [showAddRegionModal, setShowAddRegionModal] = useState(false);
  const [showAddManagerModal, setShowAddManagerModal] = useState(false);
  const [selectedManagerType, setSelectedManagerType] = useState<'Region Head' | 'Account Manager' | 'Success Manager'>('Region Head');
  const [openCardMenu, setOpenCardMenu] = useState<string | null>(null);
  const [showTeamPanel, setShowTeamPanel] = useState(false);
  const [selectedTeamType, setSelectedTeamType] = useState<'account' | 'success' | null>(null);

  // Mock regions data
  const regions: Region[] = [
    {
      id: 'R-001',
      name: 'North America',
      code: 'NA',
      countries: ['United States', 'Canada', 'Mexico'],
      totalPartners: 45,
      activePartners: 38,
      revenue: '$2.5M',
      growth: '+12%',
      regionHead: {
        id: 'M-001',
        name: 'John Smith',
        email: 'john.smith@company.com',
        phone: '+1 (555) 123-4567',
        role: 'Region Head',
        assignedDate: 'Jan 2024'
      },
      accountManagers: [
        {
          id: 'M-002',
          name: 'Sarah Johnson',
          email: 'sarah.j@company.com',
          phone: '+1 (555) 234-5678',
          role: 'Account Manager',
          assignedDate: 'Feb 2024'
        },
        {
          id: 'M-003',
          name: 'Mike Davis',
          email: 'mike.d@company.com',
          phone: '+1 (555) 345-6789',
          role: 'Account Manager',
          assignedDate: 'Mar 2024'
        }
      ],
      successManagers: [
        {
          id: 'M-004',
          name: 'Emily Chen',
          email: 'emily.c@company.com',
          phone: '+1 (555) 456-7890',
          role: 'Success Manager',
          assignedDate: 'Jan 2024'
        }
      ]
    },
    {
      id: 'R-002',
      name: 'Europe',
      code: 'EU',
      countries: ['United Kingdom', 'Germany', 'France', 'Spain', 'Italy', 'Netherlands', 'Belgium'],
      totalPartners: 62,
      activePartners: 55,
      revenue: '$3.2M',
      growth: '+18%',
      regionHead: {
        id: 'M-005',
        name: 'Michael Brown',
        email: 'michael.b@company.com',
        phone: '+44 20 1234 5678',
        role: 'Region Head',
        assignedDate: 'Dec 2023'
      },
      accountManagers: [
        {
          id: 'M-006',
          name: 'Sophie Martin',
          email: 'sophie.m@company.com',
          phone: '+33 1 2345 6789',
          role: 'Account Manager',
          assignedDate: 'Jan 2024'
        },
        {
          id: 'M-011',
          name: 'Klaus Weber',
          email: 'klaus.w@company.com',
          phone: '+49 30 9876 5432',
          role: 'Account Manager',
          assignedDate: 'Feb 2024'
        }
      ],
      successManagers: [
        {
          id: 'M-007',
          name: 'Hans Mueller',
          email: 'hans.m@company.com',
          phone: '+49 30 1234 5678',
          role: 'Success Manager',
          assignedDate: 'Dec 2023'
        },
        {
          id: 'M-008',
          name: 'Maria Garcia',
          email: 'maria.g@company.com',
          phone: '+34 91 234 5678',
          role: 'Success Manager',
          assignedDate: 'Jan 2024'
        }
      ]
    },
    {
      id: 'R-003',
      name: 'Asia Pacific',
      code: 'APAC',
      countries: ['Singapore', 'Australia', 'Japan', 'India'],
      totalPartners: 38,
      activePartners: 32,
      revenue: '$1.8M',
      growth: '+25%',
      regionHead: {
        id: 'M-009',
        name: 'David Park',
        email: 'david.p@company.com',
        phone: '+65 1234 5678',
        role: 'Region Head',
        assignedDate: 'Nov 2023'
      },
      accountManagers: [
        {
          id: 'M-010',
          name: 'Yuki Tanaka',
          email: 'yuki.t@company.com',
          phone: '+81 3 1234 5678',
          role: 'Account Manager',
          assignedDate: 'Dec 2023'
        }
      ],
      successManagers: []
    }
  ];

  const filteredRegions = regions.filter(region => {
    const matchesSearch = region.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         region.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         region.countries.some(country => country.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  const stats = {
    totalRegions: regions.length,
    totalPartners: regions.reduce((sum, r) => sum + r.totalPartners, 0),
    activePartners: regions.reduce((sum, r) => sum + r.activePartners, 0),
    totalRevenue: '$7.5M'
  };

  const handleAddFilter = (filter: AppliedFilter) => {
    setAppliedFilters([...appliedFilters, filter]);
  };

  const handleRemoveFilter = (filterId: string) => {
    setAppliedFilters(appliedFilters.filter(filter => filter.id !== filterId));
  };

  const handleClearAllFilters = () => {
    setAppliedFilters([]);
  };

  const filterDimensions = [
    {
      id: 'growth',
      label: 'Growth',
      values: [
        { id: 'high', label: 'High (>20%)' },
        { id: 'medium', label: 'Medium (10-20%)' },
        { id: 'low', label: 'Low (<10%)' }
      ]
    }
  ];

  const handleViewTeam = (region: Region, type: 'account' | 'success') => {
    setSelectedRegion(region);
    setSelectedTeamType(type);
    setShowTeamPanel(true);
  };

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <PageHeader
          title="Region Management"
          description="Manage regions, assign regional heads, and track performance"
          isDarkMode={isDarkMode}
          showStats={true}
          stats={[
            { id: 'regions', label: 'Total Regions', value: stats.totalRegions },
            { id: 'partners', label: 'Total Partners', value: stats.totalPartners, color: '#3b82f6' },
            { id: 'active', label: 'Active Partners', value: stats.activePartners, color: '#22c55e' },
            { id: 'revenue', label: 'Total Revenue', value: stats.totalRevenue, color: '#f97316' }
          ]}
          showSearch={true}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="Search regions..."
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
                currentPage="region-management"
              />
              <button
                onClick={() => setShowAddRegionModal(true)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
                Add Region
              </button>
            </div>
          }
        />

        {/* Regions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredRegions.map((region) => (
            <div
              key={region.id}
              className={`rounded-xl border p-6 transition-all ${
                isDarkMode
                  ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Region Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'}`}>
                    <Globe className={`w-6 h-6 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {region.name}
                      </h3>
                      <div className={`px-2 py-0.5 rounded text-xs font-medium ${
                        isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {region.code}
                      </div>
                    </div>
                    {/* Countries as badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {region.countries.slice(0, 3).map((country, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-0.5 rounded-md text-xs border ${
                            isDarkMode 
                              ? 'border-neutral-600 text-neutral-400 bg-neutral-900' 
                              : 'border-slate-200 text-slate-600 bg-slate-50'
                          }`}
                        >
                          {country}
                        </span>
                      ))}
                      {region.countries.length > 3 && (
                        <span
                          className={`px-2 py-0.5 rounded-md text-xs border ${
                            isDarkMode 
                              ? 'border-neutral-600 text-neutral-400 bg-neutral-900' 
                              : 'border-slate-200 text-slate-600 bg-slate-50'
                          }`}
                        >
                          +{region.countries.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                {/* Vertical Menu */}
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenCardMenu(openCardMenu === region.id ? null : region.id);
                    }}
                    className={`p-2 rounded-lg transition-colors ${
                      isDarkMode
                        ? 'hover:bg-neutral-700 text-neutral-400'
                        : 'hover:bg-slate-100 text-slate-500'
                    }`}
                  >
                    <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  
                  {/* Dropdown Menu */}
                  {openCardMenu === region.id && (
                    <>
                      <div 
                        className="fixed inset-0 z-10"
                        onClick={() => setOpenCardMenu(null)}
                      />
                      <div className={`absolute right-0 top-full mt-1 w-48 rounded-lg shadow-lg border py-1 z-20 ${
                        isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                      }`}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenCardMenu(null);
                            setSelectedRegion(region);
                            setShowTeamPanel(true);
                          }}
                          className={`w-full px-3 py-2 text-left text-sm flex items-center gap-2 transition-colors ${
                            isDarkMode ? 'hover:bg-neutral-700 text-neutral-200' : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <Eye className="w-4 h-4" strokeWidth={1.5} />
                          View Details
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenCardMenu(null);
                            setSelectedRegion(region);
                            setShowAddRegionModal(true);
                          }}
                          className={`w-full px-3 py-2 text-left text-sm flex items-center gap-2 transition-colors ${
                            isDarkMode ? 'hover:bg-neutral-700 text-neutral-200' : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <Edit className="w-4 h-4" strokeWidth={1.5} />
                          Edit Region
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenCardMenu(null);
                            setSelectedRegion(region);
                            setShowTeamPanel(true);
                          }}
                          className={`w-full px-3 py-2 text-left text-sm flex items-center gap-2 transition-colors ${
                            isDarkMode ? 'hover:bg-neutral-700 text-neutral-200' : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <Users className="w-4 h-4" strokeWidth={1.5} />
                          Manage Team
                        </button>
                        <div className={`my-1 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`} />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenCardMenu(null);
                            console.log('Delete region:', region.id);
                          }}
                          className={`w-full px-3 py-2 text-left text-sm flex items-center gap-2 transition-colors ${
                            isDarkMode ? 'hover:bg-neutral-700 text-red-400' : 'hover:bg-slate-50 text-red-600'
                          }`}
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          Delete Region
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Partners
                  </div>
                  <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {region.totalPartners}
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Active
                  </div>
                  <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {region.activePartners}
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Revenue
                  </div>
                  <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {region.revenue}
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Growth
                  </div>
                  <div className={`text-lg font-semibold text-green-600`}>
                    {region.growth}
                  </div>
                </div>
              </div>

              {/* Region Head - Simplified */}
              {region.regionHead && (
                <div className={`p-3 rounded-lg mb-3 ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className={`text-xs font-medium ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      Region Head
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* User Avatar */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                      isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {region.regionHead.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {region.regionHead.name}
                      </div>
                      <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'} truncate`}>
                        {region.regionHead.email}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Team Summary - Clickable */}
              <div className="flex items-center gap-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewTeam(region, 'account');
                  }}
                  className={`flex items-center gap-2 text-sm transition-colors ${
                    isDarkMode 
                      ? 'text-neutral-400 hover:text-white' 
                      : 'text-slate-600 hover:text-black'
                  }`}
                >
                  <Users className="w-4 h-4" strokeWidth={1.5} />
                  <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>
                    {region.accountManagers.length}
                  </span>
                  <span>Account Managers</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewTeam(region, 'success');
                  }}
                  className={`flex items-center gap-2 text-sm transition-colors ${
                    isDarkMode 
                      ? 'text-neutral-400 hover:text-white' 
                      : 'text-slate-600 hover:text-black'
                  }`}
                >
                  <Users className="w-4 h-4" strokeWidth={1.5} />
                  <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>
                    {region.successManagers.length}
                  </span>
                  <span>Success Managers</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Team Detail Panel */}
        {showTeamPanel && selectedRegion && (
          <>
            <div 
              className="fixed inset-0 bg-black/50 z-40" 
              onClick={() => {
                setShowTeamPanel(false);
                setSelectedTeamType(null);
              }}
            />
            <div className={`fixed right-0 top-0 h-full w-full max-w-2xl z-50 shadow-2xl overflow-auto ${
              isDarkMode ? 'bg-neutral-800' : 'bg-white'
            }`}>
              {/* Panel Header */}
              <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div>
                  <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {selectedRegion.name}
                  </h2>
                  <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Manage team and assignments
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowTeamPanel(false);
                    setSelectedTeamType(null);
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

              <div className="p-6 space-y-6">
                {/* Region Head Section */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Region Head
                    </h3>
                    {!selectedRegion.regionHead && (
                      <button
                        onClick={() => {
                          setSelectedManagerType('Region Head');
                          setShowAddManagerModal(true);
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-white text-black hover:bg-neutral-200'
                            : 'bg-black text-white hover:bg-gray-800'
                        }`}
                      >
                        <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                        Assign Region Head
                      </button>
                    )}
                  </div>

                  {selectedRegion.regionHead ? (
                    <div className={`p-4 rounded-lg border ${
                      isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                    }`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {selectedRegion.regionHead.name}
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Mail className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                              <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                {selectedRegion.regionHead.email}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                              <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                {selectedRegion.regionHead.phone}
                              </span>
                            </div>
                            {selectedRegion.regionHead.assignedDate && (
                              <div className={`text-xs mt-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                Assigned: {selectedRegion.regionHead.assignedDate}
                              </div>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedManagerType('Region Head');
                            setShowAddManagerModal(true);
                          }}
                          className={`ml-3 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            isDarkMode
                              ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          Change
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className={`p-8 rounded-lg border border-dashed text-center ${
                      isDarkMode ? 'border-neutral-700' : 'border-slate-300'
                    }`}>
                      <UserCircle className={`w-12 h-12 mx-auto mb-3 ${
                        isDarkMode ? 'text-neutral-600' : 'text-slate-400'
                      }`} strokeWidth={1.5} />
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        No region head assigned
                      </p>
                    </div>
                  )}
                </div>

                {/* Account Managers Section */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Account Managers ({selectedRegion.accountManagers.length})
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedManagerType('Account Manager');
                        setShowAddManagerModal(true);
                      }}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        isDarkMode
                          ? 'bg-white text-black hover:bg-neutral-200'
                          : 'bg-black text-white hover:bg-gray-800'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                      Add Manager
                    </button>
                  </div>

                  {selectedRegion.accountManagers.length > 0 ? (
                    <div className="space-y-3">
                      {selectedRegion.accountManagers.map((manager) => (
                        <div
                          key={manager.id}
                          className={`p-4 rounded-lg border ${
                            isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                {manager.name}
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <Mail className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                                  <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                    {manager.email}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Phone className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                                  <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                    {manager.phone}
                                  </span>
                                </div>
                                {manager.assignedDate && (
                                  <div className={`text-xs mt-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                    Assigned: {manager.assignedDate}
                                  </div>
                                )}
                              </div>
                            </div>
                            <button
                              className={`ml-3 p-2 rounded-lg transition-colors ${
                                isDarkMode
                                  ? 'hover:bg-neutral-800 text-neutral-400'
                                  : 'hover:bg-slate-100 text-slate-500'
                              }`}
                            >
                              <Edit className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className={`p-8 rounded-lg border border-dashed text-center ${
                      isDarkMode ? 'border-neutral-700' : 'border-slate-300'
                    }`}>
                      <Users className={`w-12 h-12 mx-auto mb-3 ${
                        isDarkMode ? 'text-neutral-600' : 'text-slate-400'
                      }`} strokeWidth={1.5} />
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        No account managers assigned
                      </p>
                    </div>
                  )}
                </div>

                {/* Success Managers Section */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Success Managers ({selectedRegion.successManagers.length})
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedManagerType('Success Manager');
                        setShowAddManagerModal(true);
                      }}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        isDarkMode
                          ? 'bg-white text-black hover:bg-neutral-200'
                          : 'bg-black text-white hover:bg-gray-800'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                      Add Manager
                    </button>
                  </div>

                  {selectedRegion.successManagers.length > 0 ? (
                    <div className="space-y-3">
                      {selectedRegion.successManagers.map((manager) => (
                        <div
                          key={manager.id}
                          className={`p-4 rounded-lg border ${
                            isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                {manager.name}
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <Mail className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                                  <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                    {manager.email}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Phone className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                                  <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                    {manager.phone}
                                  </span>
                                </div>
                                {manager.assignedDate && (
                                  <div className={`text-xs mt-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                    Assigned: {manager.assignedDate}
                                  </div>
                                )}
                              </div>
                            </div>
                            <button
                              className={`ml-3 p-2 rounded-lg transition-colors ${
                                isDarkMode
                                  ? 'hover:bg-neutral-800 text-neutral-400'
                                  : 'hover:bg-slate-100 text-slate-500'
                              }`}
                            >
                              <Edit className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className={`p-8 rounded-lg border border-dashed text-center ${
                      isDarkMode ? 'border-neutral-700' : 'border-slate-300'
                    }`}>
                      <Users className={`w-12 h-12 mx-auto mb-3 ${
                        isDarkMode ? 'text-neutral-600' : 'text-slate-400'
                      }`} strokeWidth={1.5} />
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        No success managers assigned
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Add/Edit Region Modal */}
        {showAddRegionModal && (
          <>
            <div 
              className="fixed inset-0 bg-black/50 z-50" 
              onClick={() => setShowAddRegionModal(false)}
            />
            <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[85vh] overflow-auto rounded-xl shadow-2xl z-50 ${
              isDarkMode ? 'bg-neutral-800' : 'bg-white'
            }`}>
              <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div>
                  <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {selectedRegion ? 'Edit Region' : 'Add New Region'}
                  </h2>
                  <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Configure region details and coverage
                  </p>
                </div>
                <button
                  onClick={() => setShowAddRegionModal(false)}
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
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Region Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., North America"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Region Code *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., NA"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Countries Covered *
                  </label>
                  <textarea
                    placeholder="Enter countries, separated by commas"
                    rows={3}
                    className={`w-full px-3 py-2 rounded-lg border text-sm resize-none ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <button
                    onClick={() => setShowAddRegionModal(false)}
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
                      console.log('Saving region...');
                      setShowAddRegionModal(false);
                    }}
                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                      isDarkMode
                        ? 'bg-white text-black hover:bg-neutral-200'
                        : 'bg-black text-white hover:bg-gray-800'
                    }`}
                  >
                    {selectedRegion ? 'Save Changes' : 'Add Region'}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Add Manager Modal */}
        {showAddManagerModal && selectedRegion && (
          <>
            <div 
              className="fixed inset-0 bg-black/50 z-50" 
              onClick={() => setShowAddManagerModal(false)}
            />
            <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[85vh] overflow-auto rounded-xl shadow-2xl z-50 ${
              isDarkMode ? 'bg-neutral-800' : 'bg-white'
            }`}>
              <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div>
                  <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {selectedManagerType === 'Region Head' ? 'Change' : 'Add'} {selectedManagerType}
                  </h2>
                  <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    {selectedRegion.name}
                  </p>
                </div>
                <button
                  onClick={() => setShowAddManagerModal(false)}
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
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter full name"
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
                      Role
                    </label>
                    <input
                      type="text"
                      value={selectedManagerType}
                      disabled
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-900 border-neutral-700 text-neutral-400'
                          : 'bg-slate-100 border-slate-200 text-slate-500'
                      }`}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <button
                    onClick={() => setShowAddManagerModal(false)}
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
                      console.log('Adding manager...');
                      setShowAddManagerModal(false);
                    }}
                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                      isDarkMode
                        ? 'bg-white text-black hover:bg-neutral-200'
                        : 'bg-black text-white hover:bg-gray-800'
                    }`}
                  >
                    {selectedManagerType === 'Region Head' ? 'Change' : 'Add'} {selectedManagerType}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}