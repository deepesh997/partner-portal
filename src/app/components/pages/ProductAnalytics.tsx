import { ArrowLeft, TrendingUp, Users, Download, Eye, Share2, Clock, Calendar, ChevronRight, MapPin, Building, TrendingDown, X, BarChart3, Activity } from 'lucide-react';
import { useState } from 'react';

interface ProductAnalyticsProps {
  isDarkMode: boolean;
  productId: string;
  productTitle: string;
  onBack: () => void;
  userRole?: 'admin' | 'partner';
}

interface Partner {
  id: string;
  name: string;
  tier: 'Premium' | 'Standard' | 'Basic';
  region: string;
  country: string;
  lastAccess: string;
  downloads: number;
  shares: number;
  views: number;
}

interface MaterialDownload {
  id: string;
  material: string;
  partner: string;
  date: string;
  category: string;
}

export function ProductAnalytics({ isDarkMode, productId, productTitle, onBack, userRole = 'admin' }: ProductAnalyticsProps) {
  const [activeView, setActiveView] = useState<'admin' | 'partner'>(userRole === 'partner' ? 'partner' : 'admin');
  const [drillDownView, setDrillDownView] = useState<'partners' | 'downloads' | 'views' | 'shares' | null>(null);
  const [filterRegion, setFilterRegion] = useState<string>('all');
  const [filterTier, setFilterTier] = useState<string>('all');

  // Mock data for partners with access
  const partners: Partner[] = [
    { id: 'P001', name: 'Acme Corporation', tier: 'Premium', region: 'North America', country: 'USA', lastAccess: '2024-01-15T14:30:00', downloads: 47, shares: 12, views: 234 },
    { id: 'P002', name: 'TechStart Inc', tier: 'Standard', region: 'North America', country: 'Canada', lastAccess: '2024-01-15T09:20:00', downloads: 23, shares: 5, views: 156 },
    { id: 'P003', name: 'Global Partners Ltd', tier: 'Premium', region: 'Europe', country: 'UK', lastAccess: '2024-01-14T16:45:00', downloads: 56, shares: 18, views: 289 },
    { id: 'P004', name: 'Innovation Labs', tier: 'Standard', region: 'Asia Pacific', country: 'Singapore', lastAccess: '2024-01-14T11:30:00', downloads: 31, shares: 8, views: 178 },
    { id: 'P005', name: 'Enterprise Solutions Co', tier: 'Premium', region: 'North America', country: 'USA', lastAccess: '2024-01-13T13:15:00', downloads: 42, shares: 15, views: 267 },
    { id: 'P006', name: 'Startup Hub', tier: 'Basic', region: 'Europe', country: 'Germany', lastAccess: '2024-01-13T10:00:00', downloads: 18, shares: 3, views: 98 },
    { id: 'P007', name: 'Digital Ventures', tier: 'Standard', region: 'Asia Pacific', country: 'Australia', lastAccess: '2024-01-12T15:30:00', downloads: 28, shares: 7, views: 145 },
    { id: 'P008', name: 'CloudTech Partners', tier: 'Premium', region: 'Europe', country: 'France', lastAccess: '2024-01-12T12:00:00', downloads: 39, shares: 11, views: 223 },
  ];

  // Mock data for current partner (when viewing as partner)
  const currentPartner = partners[0]; // Acme Corporation

  // Mock data for recent downloads
  const allDownloads: MaterialDownload[] = [
    { id: 'D001', material: 'Product Catalog', partner: 'Acme Corporation', date: '2024-01-15T14:25:00', category: 'Sales Material' },
    { id: 'D002', material: 'Pricing Guide', partner: 'Global Partners Ltd', date: '2024-01-15T13:50:00', category: 'License & Pricing' },
    { id: 'D003', material: 'Demo Video', partner: 'TechStart Inc', date: '2024-01-15T09:15:00', category: 'Sales Material' },
    { id: 'D004', material: 'Product Banner', partner: 'Enterprise Solutions Co', date: '2024-01-14T16:30:00', category: 'Marketing' },
    { id: 'D005', material: 'Social Media Pack', partner: 'Innovation Labs', date: '2024-01-14T11:20:00', category: 'Marketing' },
    { id: 'D006', material: 'Product Catalog', partner: 'Acme Corporation', date: '2024-01-13T10:15:00', category: 'Sales Material' },
    { id: 'D007', material: 'Demo Video', partner: 'Acme Corporation', date: '2024-01-12T14:20:00', category: 'Sales Material' },
  ];

  // Partner-specific downloads
  const partnerDownloads = allDownloads.filter(d => d.partner === currentPartner.name);

  // Admin stats (all partners)
  const adminStats = {
    totalPartners: partners.length,
    totalDownloads: partners.reduce((sum, p) => sum + p.downloads, 0),
    totalViews: partners.reduce((sum, p) => sum + p.views, 0),
    totalShares: partners.reduce((sum, p) => sum + p.shares, 0),
  };

  // Partner stats (current partner only)
  const partnerStats = {
    myDownloads: currentPartner.downloads,
    myViews: currentPartner.views,
    myShares: currentPartner.shares,
    lastAccess: new Date(currentPartner.lastAccess).toLocaleDateString(),
  };

  const partnersByTier = [
    { tier: 'Premium', count: partners.filter(p => p.tier === 'Premium').length, percentage: Math.round((partners.filter(p => p.tier === 'Premium').length / partners.length) * 100) },
    { tier: 'Standard', count: partners.filter(p => p.tier === 'Standard').length, percentage: Math.round((partners.filter(p => p.tier === 'Standard').length / partners.length) * 100) },
    { tier: 'Basic', count: partners.filter(p => p.tier === 'Basic').length, percentage: Math.round((partners.filter(p => p.tier === 'Basic').length / partners.length) * 100) },
  ];

  const partnersByRegion = [
    { region: 'North America', count: partners.filter(p => p.region === 'North America').length },
    { region: 'Europe', count: partners.filter(p => p.region === 'Europe').length },
    { region: 'Asia Pacific', count: partners.filter(p => p.region === 'Asia Pacific').length },
  ];

  const topDownloads = [
    { name: 'Product Catalog', downloads: 342, type: 'Sales Material' },
    { name: 'Pricing Guide', downloads: 298, type: 'License & Pricing' },
    { name: 'Demo Video', downloads: 267, type: 'Sales Material' },
    { name: 'Product Banner', downloads: 189, type: 'Marketing' },
    { name: 'Social Media Pack', downloads: 156, type: 'Marketing' },
  ];

  const partnerTopDownloads = [
    { name: 'Product Catalog', downloads: 8, type: 'Sales Material' },
    { name: 'Demo Video', downloads: 6, type: 'Sales Material' },
    { name: 'Pricing Guide', downloads: 5, type: 'License & Pricing' },
  ];

  const allActivity = [
    { action: 'Material Downloaded', user: 'Acme Corp', item: 'Product Catalog', time: '5 min ago' },
    { action: 'Demo Requested', user: 'TechStart Inc', item: 'Demo Account', time: '23 min ago' },
    { action: 'Feedback Submitted', user: 'Global Partners', item: 'Feature Request', time: '1 hour ago' },
    { action: 'Product Shared', user: 'Enterprise Solutions', item: 'With Prospect', time: '2 hours ago' },
    { action: 'Material Downloaded', user: 'Innovation Labs', item: 'Pricing Guide', time: '3 hours ago' },
  ];

  const partnerActivity = [
    { action: 'Material Downloaded', item: 'Product Catalog', time: '2 days ago' },
    { action: 'Product Shared', item: 'With Prospect - ABC Corp', time: '3 days ago' },
    { action: 'Demo Requested', item: 'Full Product Demo', time: '5 days ago' },
  ];

  const demoRequests = {
    admin: { total: 47, pending: 12, approved: 31, completed: 35 },
    partner: { total: 3, pending: 1, approved: 2, completed: 1 },
  };

  // Filtered partners for drill-down
  const filteredPartners = partners.filter(p => {
    const matchesRegion = filterRegion === 'all' || p.region === filterRegion;
    const matchesTier = filterTier === 'all' || p.tier === filterTier;
    return matchesRegion && matchesTier;
  });

  // Render drill-down view (Admin only)
  if (drillDownView && activeView === 'admin') {
    return (
      <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-8 py-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {drillDownView === 'partners' && 'Partners with Access'}
                {drillDownView === 'downloads' && 'Material Downloads'}
                {drillDownView === 'views' && 'Page Views'}
                {drillDownView === 'shares' && 'Shares & Distribution'}
              </h1>
              <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                {productTitle}
              </p>
            </div>

            <button
              onClick={() => setDrillDownView(null)}
              className={`p-2.5 rounded-lg transition-colors ${
                isDarkMode
                  ? 'hover:bg-neutral-800 text-neutral-300 border border-neutral-700'
                  : 'hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Partners Drill-Down */}
          {drillDownView === 'partners' && (
            <>
              {/* Filters */}
              <div className={`rounded-xl border p-4 mb-6 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Region:
                    </span>
                    {['all', ...partnersByRegion.map(r => r.region)].map((region) => (
                      <button
                        key={region}
                        onClick={() => setFilterRegion(region)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          filterRegion === region
                            ? isDarkMode
                              ? 'bg-white text-black'
                              : 'bg-black text-white'
                            : isDarkMode
                            ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {region === 'all' ? 'All Regions' : region}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Tier:
                    </span>
                    {['all', 'Premium', 'Standard', 'Basic'].map((tier) => (
                      <button
                        key={tier}
                        onClick={() => setFilterTier(tier)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          filterTier === tier
                            ? isDarkMode
                              ? 'bg-white text-black'
                              : 'bg-black text-white'
                            : isDarkMode
                            ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {tier === 'all' ? 'All Tiers' : tier}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Partners List */}
              <div className="space-y-3">
                {filteredPartners.map((partner) => (
                  <div
                    key={partner.id}
                    className={`rounded-xl border p-5 ${
                      isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {partner.name}
                          </h3>
                          <div className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                            partner.tier === 'Premium'
                              ? 'bg-blue-500/10 text-blue-600'
                              : partner.tier === 'Standard'
                              ? 'bg-green-500/10 text-green-600'
                              : 'bg-orange-500/10 text-orange-600'
                          }`}>
                            {partner.tier}
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1.5">
                            <MapPin className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                            <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              {partner.country}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Building className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                            <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              {partner.region}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                            <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              Last access {new Date(partner.lastAccess).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-4 gap-4">
                      <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                        <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Views
                        </div>
                        <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {partner.views}
                        </div>
                      </div>
                      <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                        <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Downloads
                        </div>
                        <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {partner.downloads}
                        </div>
                      </div>
                      <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                        <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Shares
                        </div>
                        <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {partner.shares}
                        </div>
                      </div>
                      <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                        <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Engagement
                        </div>
                        <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {partner.downloads + partner.shares > 50 ? 'High' : partner.downloads + partner.shares > 25 ? 'Medium' : 'Low'}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Downloads Drill-Down */}
          {drillDownView === 'downloads' && (
            <div className="space-y-3">
              {allDownloads.map((download) => (
                <div
                  key={download.id}
                  className={`rounded-xl border p-5 ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-green-500/10 text-green-400' : 'bg-green-50 text-green-600'}`}>
                        <Download className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {download.material}
                        </h3>
                        <div className="flex items-center gap-3">
                          <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            {download.partner}
                          </span>
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                            isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {download.category}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className={`text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      {new Date(download.date).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Main Analytics View
  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Product Analytics
            </h1>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              {productTitle}
            </p>
          </div>

          <button
            onClick={onBack}
            className={`p-2.5 rounded-lg transition-colors ${
              isDarkMode
                ? 'hover:bg-neutral-800 text-neutral-300 border border-neutral-700'
                : 'hover:bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Admin/Partner View Tabs */}
        {userRole === 'admin' && (
          <div className="flex items-center gap-2 mb-6">
            <button
              onClick={() => setActiveView('admin')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                activeView === 'admin'
                  ? isDarkMode
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                  : isDarkMode
                  ? 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 border border-neutral-700'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <BarChart3 className="w-4 h-4" strokeWidth={2} />
              Admin View
              <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${
                activeView === 'admin'
                  ? isDarkMode
                    ? 'bg-black/10 text-black'
                    : 'bg-white/20 text-white'
                  : isDarkMode
                  ? 'bg-neutral-700 text-neutral-500'
                  : 'bg-slate-100 text-slate-500'
              }`}>
                All Partners
              </span>
            </button>

            <button
              onClick={() => setActiveView('partner')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                activeView === 'partner'
                  ? isDarkMode
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                  : isDarkMode
                  ? 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 border border-neutral-700'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <Activity className="w-4 h-4" strokeWidth={2} />
              Partner View
              <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${
                activeView === 'partner'
                  ? isDarkMode
                    ? 'bg-black/10 text-black'
                    : 'bg-white/20 text-white'
                  : isDarkMode
                  ? 'bg-neutral-700 text-neutral-500'
                  : 'bg-slate-100 text-slate-500'
              }`}>
                Individual
              </span>
            </button>
          </div>
        )}

        {/* ADMIN VIEW */}
        {activeView === 'admin' && (
          <>
            {/* Admin Stats Grid - Clickable for drill-down */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <button
                onClick={() => setDrillDownView('partners')}
                className={`text-left rounded-xl border p-5 transition-all cursor-pointer hover:shadow-lg ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                    <Users className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs font-medium text-green-600">
                      <TrendingUp className="w-3.5 h-3.5" strokeWidth={2} />
                      +12%
                    </div>
                    <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                  </div>
                </div>
                <div className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {adminStats.totalPartners}
                </div>
                <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Total Partners with Access
                </div>
              </button>

              <button
                onClick={() => setDrillDownView('downloads')}
                className={`text-left rounded-xl border p-5 transition-all cursor-pointer hover:shadow-lg ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${isDarkMode ? 'bg-green-500/10 text-green-400' : 'bg-green-50 text-green-600'}`}>
                    <Download className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs font-medium text-green-600">
                      <TrendingUp className="w-3.5 h-3.5" strokeWidth={2} />
                      +23%
                    </div>
                    <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                  </div>
                </div>
                <div className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {adminStats.totalDownloads}
                </div>
                <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Material Downloads (30d)
                </div>
              </button>

              <button
                onClick={() => setDrillDownView('views')}
                className={`text-left rounded-xl border p-5 transition-all cursor-pointer hover:shadow-lg ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${isDarkMode ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-50 text-purple-600'}`}>
                    <Eye className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs font-medium text-green-600">
                      <TrendingUp className="w-3.5 h-3.5" strokeWidth={2} />
                      +8%
                    </div>
                    <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                  </div>
                </div>
                <div className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {adminStats.totalViews.toLocaleString()}
                </div>
                <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Page Views (30d)
                </div>
              </button>

              <button
                onClick={() => setDrillDownView('shares')}
                className={`text-left rounded-xl border p-5 transition-all cursor-pointer hover:shadow-lg ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${isDarkMode ? 'bg-orange-500/10 text-orange-400' : 'bg-orange-50 text-orange-600'}`}>
                    <Share2 className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs font-medium text-green-600">
                      <TrendingUp className="w-3.5 h-3.5" strokeWidth={2} />
                      +45%
                    </div>
                    <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                  </div>
                </div>
                <div className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {adminStats.totalShares}
                </div>
                <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Shares (30d)
                </div>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Partners by Tier */}
              <div className={`rounded-xl border p-6 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <h2 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Partners by Tier
                </h2>
                <div className="space-y-4">
                  {partnersByTier.map((tier, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {tier.tier}
                        </span>
                        <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {tier.count} ({tier.percentage}%)
                        </span>
                      </div>
                      <div className={`h-2 rounded-full overflow-hidden ${
                        isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                      }`}>
                        <div
                          className={`h-full ${
                            index === 0
                              ? 'bg-blue-500'
                              : index === 1
                              ? 'bg-green-500'
                              : 'bg-orange-500'
                          }`}
                          style={{ width: `${tier.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Partners by Region */}
              <div className={`rounded-xl border p-6 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <h2 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Partners by Region
                </h2>
                <div className="space-y-4">
                  {partnersByRegion.map((region, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                        <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {region.region}
                        </span>
                      </div>
                      <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {region.count} partners
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Demo Requests Overview - Admin */}
            <div className={`rounded-xl border p-6 mb-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h2 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Demo Requests (All Partners)
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className={`text-3xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {demoRequests.admin.total}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Total Requests
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-semibold mb-1 text-orange-500">
                    {demoRequests.admin.pending}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Pending
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-semibold mb-1 text-green-500">
                    {demoRequests.admin.approved}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Approved
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-semibold mb-1 text-blue-500">
                    {demoRequests.admin.completed}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Completed
                  </div>
                </div>
              </div>
            </div>

            {/* Top Downloaded Materials - Admin */}
            <div className={`rounded-xl border p-6 mb-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h2 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Top Downloaded Materials (All Partners)
              </h2>
              <div className="space-y-3">
                {topDownloads.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-sm ${
                        index === 0
                          ? 'bg-yellow-500/10 text-yellow-600'
                          : index === 1
                          ? 'bg-slate-500/10 text-slate-600'
                          : index === 2
                          ? 'bg-orange-500/10 text-orange-600'
                          : isDarkMode ? 'bg-neutral-800 text-neutral-400' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {item.name}
                        </div>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                          {item.type}
                        </div>
                      </div>
                    </div>
                    <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {item.downloads} downloads
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity - Admin */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h2 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Recent Activity (All Partners)
              </h2>
              <div className="space-y-3">
                {allActivity.map((activity, index) => (
                  <div
                    key={index}
                    className={`flex items-start justify-between p-3 rounded-lg ${
                      isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Clock className={`w-4 h-4 mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                      <div>
                        <div className={`text-sm font-medium mb-0.5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {activity.action}
                        </div>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                          {activity.user} • {activity.item}
                        </div>
                      </div>
                    </div>
                    <div className={`text-xs whitespace-nowrap ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      {activity.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* PARTNER VIEW */}
        {activeView === 'partner' && (
          <>
            {/* Partner Stats Grid - Non-clickable */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div className={`rounded-xl border p-5 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${isDarkMode ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-50 text-purple-600'}`}>
                    <Eye className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-green-600">
                    <TrendingUp className="w-3.5 h-3.5" strokeWidth={2} />
                    +15%
                  </div>
                </div>
                <div className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {partnerStats.myViews}
                </div>
                <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  My Page Views (30d)
                </div>
              </div>

              <div className={`rounded-xl border p-5 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${isDarkMode ? 'bg-green-500/10 text-green-400' : 'bg-green-50 text-green-600'}`}>
                    <Download className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-green-600">
                    <TrendingUp className="w-3.5 h-3.5" strokeWidth={2} />
                    +28%
                  </div>
                </div>
                <div className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {partnerStats.myDownloads}
                </div>
                <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  My Material Downloads (30d)
                </div>
              </div>

              <div className={`rounded-xl border p-5 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${isDarkMode ? 'bg-orange-500/10 text-orange-400' : 'bg-orange-50 text-orange-600'}`}>
                    <Share2 className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-green-600">
                    <TrendingUp className="w-3.5 h-3.5" strokeWidth={2} />
                    +33%
                  </div>
                </div>
                <div className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {partnerStats.myShares}
                </div>
                <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  My Shares (30d)
                </div>
              </div>
            </div>

            {/* Partner Info Card */}
            <div className={`rounded-xl border p-6 mb-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h2 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                My Account Info
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Partner Name
                  </div>
                  <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {currentPartner.name}
                  </div>
                </div>
                <div>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Tier
                  </div>
                  <div className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-600`}>
                    {currentPartner.tier}
                  </div>
                </div>
                <div>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Region
                  </div>
                  <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {currentPartner.region}
                  </div>
                </div>
                <div>
                  <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Last Access
                  </div>
                  <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {partnerStats.lastAccess}
                  </div>
                </div>
              </div>
            </div>

            {/* Demo Requests Overview - Partner */}
            <div className={`rounded-xl border p-6 mb-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h2 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                My Demo Requests
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className={`text-3xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {demoRequests.partner.total}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Total Requests
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-semibold mb-1 text-orange-500">
                    {demoRequests.partner.pending}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Pending
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-semibold mb-1 text-green-500">
                    {demoRequests.partner.approved}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Approved
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-semibold mb-1 text-blue-500">
                    {demoRequests.partner.completed}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Completed
                  </div>
                </div>
              </div>
            </div>

            {/* Top Downloaded Materials - Partner */}
            <div className={`rounded-xl border p-6 mb-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h2 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                My Top Downloads
              </h2>
              <div className="space-y-3">
                {partnerTopDownloads.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-sm ${
                        index === 0
                          ? 'bg-yellow-500/10 text-yellow-600'
                          : index === 1
                          ? 'bg-slate-500/10 text-slate-600'
                          : index === 2
                          ? 'bg-orange-500/10 text-orange-600'
                          : isDarkMode ? 'bg-neutral-800 text-neutral-400' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {item.name}
                        </div>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                          {item.type}
                        </div>
                      </div>
                    </div>
                    <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {item.downloads} downloads
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity - Partner */}
            <div className={`rounded-xl border p-6 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h2 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                My Recent Activity
              </h2>
              <div className="space-y-3">
                {partnerActivity.map((activity, index) => (
                  <div
                    key={index}
                    className={`flex items-start justify-between p-3 rounded-lg ${
                      isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Clock className={`w-4 h-4 mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                      <div>
                        <div className={`text-sm font-medium mb-0.5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {activity.action}
                        </div>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                          {activity.item}
                        </div>
                      </div>
                    </div>
                    <div className={`text-xs whitespace-nowrap ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      {activity.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
