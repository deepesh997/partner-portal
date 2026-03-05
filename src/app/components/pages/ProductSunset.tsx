import { useState } from 'react';
import { ArrowLeft, AlertTriangle, Calendar, Bell, Send, X, FileText, Package, ArrowRight, CheckCircle, Clock } from 'lucide-react';
import { DatePicker } from '../DatePicker';

interface ProductSunsetProps {
  isDarkMode: boolean;
  productId: string;
  productTitle: string;
  onBack: () => void;
}

interface TransitionPlan {
  currentProduct: string;
  replacementProduct: string | null;
  sunsetDate: string;
  eolDate: string;
  status: 'planned' | 'active' | 'completed';
  affectedPartners: number;
  notificationsSent: number;
  migratedPartners: number;
}

export function ProductSunset({ isDarkMode, productId, productTitle, onBack }: ProductSunsetProps) {
  const [showInitiateSunset, setShowInitiateSunset] = useState(false);
  const [sunsetDate, setSunsetDate] = useState('');
  const [eolDate, setEolDate] = useState('');
  const [replacementProduct, setReplacementProduct] = useState('');
  const [sunsetReason, setSunsetReason] = useState('');
  const [migrationGuideUrl, setMigrationGuideUrl] = useState('');
  const [notifyPartners, setNotifyPartners] = useState(true);

  // Replacement product options
  const availableProducts = [
    { id: '1', name: 'CRM Pro v2.0', category: 'Next Generation' },
    { id: '2', name: 'Enterprise Suite', category: 'Bundled Solution' },
    { id: '3', name: 'Cloud Platform', category: 'Modern Alternative' },
  ];

  // Mock transition plans
  const transitionPlan: TransitionPlan = {
    currentProduct: productTitle,
    replacementProduct: 'CRM Pro v2.0',
    sunsetDate: '2024-06-30',
    eolDate: '2024-12-31',
    status: 'active',
    affectedPartners: 47,
    notificationsSent: 45,
    migratedPartners: 12,
  };

  const timeline = [
    {
      id: '1',
      date: '2024-01-15',
      title: 'Sunset Announced',
      description: 'Initial announcement sent to all partners',
      status: 'completed' as const,
      action: 'Email sent to 47 partners'
    },
    {
      id: '2',
      date: '2024-03-01',
      title: 'Migration Guide Released',
      description: 'Comprehensive migration documentation available',
      status: 'completed' as const,
      action: 'Guide published and shared'
    },
    {
      id: '3',
      date: '2024-06-30',
      title: 'Sunset Date (Feature Freeze)',
      description: 'No new features, security updates only',
      status: 'active' as const,
      action: '154 days remaining'
    },
    {
      id: '4',
      date: '2024-12-31',
      title: 'End of Life',
      description: 'Product fully decommissioned',
      status: 'pending' as const,
      action: '338 days remaining'
    },
  ];

  const affectedPartners = [
    {
      id: '1',
      name: 'Acme Corporation',
      tier: 'Premium',
      status: 'migrated' as const,
      migratedTo: 'CRM Pro v2.0',
      migratedDate: '2024-01-20',
      contactPerson: 'John Smith'
    },
    {
      id: '2',
      name: 'TechStart Inc',
      tier: 'Standard',
      status: 'in-progress' as const,
      targetMigrationDate: '2024-03-15',
      contactPerson: 'Sarah Johnson'
    },
    {
      id: '3',
      name: 'Global Partners Ltd',
      tier: 'Premium',
      status: 'notified' as const,
      lastNotification: '2024-01-15',
      contactPerson: 'Michael Chen'
    },
    {
      id: '4',
      name: 'Innovation Labs',
      tier: 'Basic',
      status: 'at-risk' as const,
      reason: 'No response to communications',
      contactPerson: 'Emily Davis'
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'migrated':
        return { label: 'Migrated', color: 'green', icon: CheckCircle };
      case 'in-progress':
        return { label: 'In Progress', color: 'blue', icon: Clock };
      case 'notified':
        return { label: 'Notified', color: 'orange', icon: Bell };
      case 'at-risk':
        return { label: 'At Risk', color: 'red', icon: AlertTriangle };
      default:
        return { label: status, color: 'gray', icon: Package };
    }
  };

  const handleInitiateSunset = () => {
    console.log('Initiating sunset:', {
      sunsetDate,
      eolDate,
      replacementProduct,
      reason: sunsetReason,
      migrationGuide: migrationGuideUrl,
      notifyPartners
    });
    setShowInitiateSunset(false);
  };

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Product Sunset & Transition Management
            </h1>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              {productTitle} • Manage end-of-life transition
            </p>
          </div>

          <div className="flex items-center gap-2">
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

            {transitionPlan.status === 'planned' && (
              <button
                onClick={() => setShowInitiateSunset(true)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <AlertTriangle className="w-4 h-4" strokeWidth={2} />
                Initiate Sunset
              </button>
            )}
          </div>
        </div>

        {/* Warning Banner */}
        {transitionPlan.status === 'active' && (
          <div className={`rounded-xl border p-5 mb-6 ${
            isDarkMode
              ? 'bg-orange-500/5 border-orange-500/20'
              : 'bg-orange-50 border-orange-200'
          }`}>
            <div className="flex items-start gap-4">
              <div className={`p-2.5 rounded-lg ${
                isDarkMode ? 'bg-orange-500/10 text-orange-400' : 'bg-orange-100 text-orange-600'
              }`}>
                <AlertTriangle className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className={`font-semibold mb-1 ${
                  isDarkMode ? 'text-orange-400' : 'text-orange-900'
                }`}>
                  Active Sunset Transition
                </h3>
                <p className={`text-sm ${isDarkMode ? 'text-orange-400/80' : 'text-orange-700'}`}>
                  This product is scheduled for sunset on {new Date(transitionPlan.sunsetDate).toLocaleDateString()}.
                  End of Life is {new Date(transitionPlan.eolDate).toLocaleDateString()}.
                  {transitionPlan.affectedPartners - transitionPlan.migratedPartners} partners still need to migrate.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className={`p-4 rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {transitionPlan.affectedPartners}
            </div>
            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Affected Partners
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className="text-2xl font-semibold mb-1 text-green-500">
              {transitionPlan.migratedPartners}
            </div>
            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Migrated
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className="text-2xl font-semibold mb-1 text-blue-500">
              {transitionPlan.affectedPartners - transitionPlan.migratedPartners}
            </div>
            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Pending
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className="text-2xl font-semibold mb-1 text-orange-500">
              {transitionPlan.notificationsSent}
            </div>
            <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Notifications Sent
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className={`rounded-xl border p-6 mb-6 ${
          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
        }`}>
          <h2 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Transition Timeline
          </h2>
          <div className="space-y-4">
            {timeline.map((item, index) => {
              const isLast = index === timeline.length - 1;
              return (
                <div key={item.id} className="relative">
                  <div className="flex items-start gap-4">
                    {/* Timeline dot and line */}
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        item.status === 'completed'
                          ? 'bg-green-500/10 text-green-600'
                          : item.status === 'active'
                          ? 'bg-blue-500/10 text-blue-600'
                          : isDarkMode
                          ? 'bg-neutral-700 text-neutral-400'
                          : 'bg-slate-100 text-slate-400'
                      }`}>
                        {item.status === 'completed' ? (
                          <CheckCircle className="w-5 h-5" strokeWidth={2} />
                        ) : item.status === 'active' ? (
                          <Clock className="w-5 h-5" strokeWidth={2} />
                        ) : (
                          <Calendar className="w-5 h-5" strokeWidth={2} />
                        )}
                      </div>
                      {!isLast && (
                        <div className={`w-0.5 h-16 ${
                          isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'
                        }`} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-8">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {item.title}
                          </h3>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            {new Date(item.date).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          item.status === 'completed'
                            ? 'bg-green-500/10 text-green-600'
                            : item.status === 'active'
                            ? 'bg-blue-500/10 text-blue-600'
                            : isDarkMode
                            ? 'bg-neutral-700 text-neutral-400'
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          {item.action}
                        </div>
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Replacement Product */}
        {transitionPlan.replacementProduct && (
          <div className={`rounded-xl border p-6 mb-6 ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <h2 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Migration Path
            </h2>
            <div className="flex items-center gap-4">
              <div className={`flex-1 p-4 rounded-lg border ${
                isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  Current Product
                </div>
                <div className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {transitionPlan.currentProduct}
                </div>
              </div>
              <ArrowRight className={`w-6 h-6 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`} strokeWidth={1.5} />
              <div className={`flex-1 p-4 rounded-lg border ${
                isDarkMode ? 'bg-green-500/5 border-green-500/20' : 'bg-green-50 border-green-200'
              }`}>
                <div className={`text-xs font-medium mb-1 ${
                  isDarkMode ? 'text-green-400' : 'text-green-700'
                }`}>
                  Replacement Product
                </div>
                <div className={`font-semibold ${isDarkMode ? 'text-green-400' : 'text-green-900'}`}>
                  {transitionPlan.replacementProduct}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Affected Partners */}
        <div className={`rounded-xl border p-6 ${
          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Affected Partners
            </h2>
            <button className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              isDarkMode
                ? 'bg-neutral-700 text-white hover:bg-neutral-600 border border-neutral-700'
                : 'bg-white text-slate-900 hover:bg-slate-50 border border-slate-200'
            }`}>
              <Bell className="w-3.5 h-3.5" strokeWidth={1.5} />
              Notify All
            </button>
          </div>

          <div className="space-y-3">
            {affectedPartners.map((partner) => {
              const statusBadge = getStatusBadge(partner.status);
              const StatusIcon = statusBadge.icon;

              return (
                <div
                  key={partner.id}
                  className={`p-4 rounded-lg border ${
                    isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {partner.name}
                        </h3>
                        <div className={`px-2 py-0.5 rounded-full border text-xs ${
                          isDarkMode ? 'border-neutral-600 bg-neutral-800' : 'border-slate-300 bg-white'
                        }`}>
                          <div className="flex items-center gap-1.5">
                            <div className={`w-1.5 h-1.5 rounded-full ${
                              partner.tier === 'Premium' ? 'bg-purple-500' :
                              partner.tier === 'Standard' ? 'bg-blue-500' : 'bg-slate-400'
                            }`} />
                            <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                              {partner.tier}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Contact: {partner.contactPerson}
                      </p>
                    </div>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                      <StatusIcon className={`w-3 h-3 ${
                        statusBadge.color === 'green' ? 'text-green-500' :
                        statusBadge.color === 'blue' ? 'text-blue-500' :
                        statusBadge.color === 'orange' ? 'text-orange-500' :
                        statusBadge.color === 'red' ? 'text-red-500' :
                        'text-gray-500'
                      }`} strokeWidth={2} />
                      {statusBadge.label}
                    </div>
                  </div>

                  {partner.status === 'migrated' && 'migratedTo' in partner && (
                    <div className={`flex items-center gap-2 text-sm mb-3 ${
                      isDarkMode ? 'text-neutral-300' : 'text-slate-700'
                    }`}>
                      <CheckCircle className="w-4 h-4 text-green-600" strokeWidth={1.5} />
                      Migrated to {partner.migratedTo} on {new Date(partner.migratedDate).toLocaleDateString()}
                    </div>
                  )}

                  {partner.status === 'in-progress' && 'targetMigrationDate' in partner && (
                    <div className={`flex items-center gap-2 text-sm mb-3 ${
                      isDarkMode ? 'text-neutral-300' : 'text-slate-700'
                    }`}>
                      <Clock className="w-4 h-4 text-blue-600" strokeWidth={1.5} />
                      Target migration: {new Date(partner.targetMigrationDate).toLocaleDateString()}
                    </div>
                  )}

                  {partner.status === 'notified' && 'lastNotification' in partner && (
                    <div className={`flex items-center gap-2 text-sm mb-3 ${
                      isDarkMode ? 'text-neutral-300' : 'text-slate-700'
                    }`}>
                      <Bell className="w-4 h-4 text-orange-600" strokeWidth={1.5} />
                      Last notified: {new Date(partner.lastNotification).toLocaleDateString()}
                    </div>
                  )}

                  {partner.status === 'at-risk' && 'reason' in partner && (
                    <div className={`flex items-center gap-2 text-sm mb-3 ${
                      isDarkMode ? 'text-red-400' : 'text-red-600'
                    }`}>
                      <AlertTriangle className="w-4 h-4" strokeWidth={1.5} />
                      {partner.reason}
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    {partner.status !== 'migrated' && (
                      <>
                        <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-white text-black hover:bg-neutral-200'
                            : 'bg-black text-white hover:bg-gray-800'
                        }`}>
                          <Send className="w-3.5 h-3.5" strokeWidth={1.5} />
                          Send Reminder
                        </button>
                        <button className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-neutral-700'
                            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                        }`}>
                          View Details
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Initiate Sunset Modal */}
      {showInitiateSunset && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowInitiateSunset(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Initiate Product Sunset
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {productTitle}
                </p>
              </div>
              <button
                onClick={() => setShowInitiateSunset(false)}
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
              {/* Warning */}
              <div className={`p-4 rounded-lg border ${
                isDarkMode ? 'bg-orange-500/5 border-orange-500/20' : 'bg-orange-50 border-orange-200'
              }`}>
                <div className="flex items-start gap-3">
                  <AlertTriangle className={`w-5 h-5 ${
                    isDarkMode ? 'text-orange-400' : 'text-orange-600'
                  }`} strokeWidth={1.5} />
                  <div>
                    <p className={`text-sm font-medium ${
                      isDarkMode ? 'text-orange-400' : 'text-orange-900'
                    }`}>
                      This will notify all partners using this product about the upcoming sunset.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sunset Date */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Sunset Date (Feature Freeze) *
                </label>
                <DatePicker
                  isDarkMode={isDarkMode}
                  value={sunsetDate}
                  onChange={setSunsetDate}
                  placeholder="Select sunset date"
                />
              </div>

              {/* End of Life Date */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  End of Life Date *
                </label>
                <DatePicker
                  isDarkMode={isDarkMode}
                  value={eolDate}
                  onChange={setEolDate}
                  placeholder="Select end of life date"
                />
              </div>

              {/* Replacement Product */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Replacement Product (Optional)
                </label>
                <select
                  value={replacementProduct}
                  onChange={(e) => setReplacementProduct(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white'
                      : 'bg-white border-slate-200 text-slate-900'
                  }`}
                >
                  <option value="">No replacement</option>
                  {availableProducts.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} - {product.category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Reason */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Sunset Reason *
                </label>
                <textarea
                  value={sunsetReason}
                  onChange={(e) => setSunsetReason(e.target.value)}
                  placeholder="Explain why this product is being sunset..."
                  rows={3}
                  className={`w-full px-3 py-2 rounded-lg border text-sm resize-none ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              {/* Migration Guide */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Migration Guide URL (Optional)
                </label>
                <input
                  type="url"
                  value={migrationGuideUrl}
                  onChange={(e) => setMigrationGuideUrl(e.target.value)}
                  placeholder="https://docs.example.com/migration-guide"
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              {/* Notify Partners */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={notifyPartners}
                  onChange={(e) => setNotifyPartners(e.target.checked)}
                  className="mt-1 w-4 h-4"
                />
                <div>
                  <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Notify all affected partners immediately
                  </div>
                  <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Send email notification to all partners currently using this product
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => setShowInitiateSunset(false)}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleInitiateSunset}
                  disabled={!sunsetDate || !eolDate || !sunsetReason}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    !sunsetDate || !eolDate || !sunsetReason
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4" strokeWidth={1.5} />
                  Initiate Sunset
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}