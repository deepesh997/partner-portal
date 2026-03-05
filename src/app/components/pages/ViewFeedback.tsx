import { ArrowLeft, MessageSquare, AlertCircle, Lightbulb, Bug, ThumbsUp, Clock, User, Send, X, CheckCircle, UserCircle, Mail } from 'lucide-react';
import { useState } from 'react';

interface ViewFeedbackProps {
  isDarkMode: boolean;
  productId: string;
  productTitle: string;
  onBack: () => void;
}

interface Feedback {
  id: string;
  partnerName: string;
  contactPerson: string;
  type: 'general' | 'feature' | 'issue' | 'suggestion';
  message: string;
  submittedDate: string;
  status: 'new' | 'reviewed' | 'in_progress' | 'implemented' | 'rejected';
  priority?: 'low' | 'medium' | 'high';
  assignedTo?: string;
  routedTo?: string;
  internalNotes?: string;
  responseMessage?: string;
  resolvedDate?: string;
}

export function ViewFeedback({ isDarkMode, productId, productTitle, onBack }: ViewFeedbackProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'general' | 'feature' | 'issue' | 'suggestion'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'reviewed' | 'in_progress' | 'implemented' | 'rejected'>('all');
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [showRoutingModal, setShowRoutingModal] = useState(false);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [routingOwner, setRoutingOwner] = useState('');
  const [routingNotes, setRoutingNotes] = useState('');
  const [responseMessage, setResponseMessage] = useState('');

  // Product owner options
  const productOwners = [
    { id: '1', name: 'Sarah Chen', role: 'Product Manager', email: 'sarah.chen@company.com' },
    { id: '2', name: 'Mike Johnson', role: 'Engineering Lead', email: 'mike.j@company.com' },
    { id: '3', name: 'Alex Rivera', role: 'UX Designer', email: 'alex.r@company.com' },
    { id: '4', name: 'Emily Davis', role: 'Support Manager', email: 'emily.d@company.com' },
  ];

  // Mock data
  const feedbackList: Feedback[] = [
    {
      id: 'FB-001',
      partnerName: 'Acme Corporation',
      contactPerson: 'John Smith',
      type: 'feature',
      message: 'It would be great to have bulk import functionality for customer data. Currently, we have to add customers one by one which is time-consuming for large datasets.',
      submittedDate: '2024-01-15T10:30:00',
      status: 'in_progress',
      priority: 'high'
    },
    {
      id: 'FB-002',
      partnerName: 'TechStart Inc',
      contactPerson: 'Sarah Johnson',
      type: 'issue',
      message: 'The export to Excel feature sometimes fails with large datasets (>10,000 rows). Getting a timeout error.',
      submittedDate: '2024-01-14T14:20:00',
      status: 'new',
      priority: 'high'
    },
    {
      id: 'FB-003',
      partnerName: 'Global Partners Ltd',
      contactPerson: 'Michael Chen',
      type: 'general',
      message: 'Overall, the product is excellent. Our team finds it very intuitive and the customer support has been outstanding.',
      submittedDate: '2024-01-13T09:15:00',
      status: 'reviewed',
      priority: 'low'
    },
    {
      id: 'FB-004',
      partnerName: 'Innovation Labs',
      contactPerson: 'Emily Davis',
      type: 'suggestion',
      message: 'The dashboard could benefit from customizable widgets. Different users have different needs and being able to rearrange or hide widgets would be helpful.',
      submittedDate: '2024-01-12T16:45:00',
      status: 'reviewed',
      priority: 'medium'
    },
    {
      id: 'FB-005',
      partnerName: 'Enterprise Solutions Co',
      contactPerson: 'Robert Wilson',
      type: 'feature',
      message: 'Multi-language support is critical for our international clients. We need at least Spanish, French, and German.',
      submittedDate: '2024-01-11T11:00:00',
      status: 'implemented',
      priority: 'high'
    },
    {
      id: 'FB-006',
      partnerName: 'Startup Hub',
      contactPerson: 'Lisa Anderson',
      type: 'issue',
      message: 'Mobile app crashes when trying to upload images larger than 5MB. This needs to be fixed or at least show a proper error message.',
      submittedDate: '2024-01-10T13:30:00',
      status: 'new',
      priority: 'medium'
    },
  ];

  const typeIcons = {
    general: { icon: MessageSquare, label: 'General Feedback', color: 'blue' },
    feature: { icon: Lightbulb, label: 'Feature Request', color: 'purple' },
    issue: { icon: Bug, label: 'Report Issue', color: 'red' },
    suggestion: { icon: ThumbsUp, label: 'Suggestion', color: 'green' },
  };

  const statusBadges = {
    new: { label: 'New', color: 'orange' },
    reviewed: { label: 'Reviewed', color: 'blue' },
    in_progress: { label: 'In Progress', color: 'purple' },
    implemented: { label: 'Implemented', color: 'green' },
    rejected: { label: 'Rejected', color: 'red' },
  };

  const priorityBadges = {
    low: { label: 'Low', color: 'slate' },
    medium: { label: 'Medium', color: 'orange' },
    high: { label: 'High', color: 'red' },
  };

  const filteredFeedback = feedbackList.filter(fb => {
    const typeMatch = activeFilter === 'all' || fb.type === activeFilter;
    const statusMatch = statusFilter === 'all' || fb.status === statusFilter;
    return typeMatch && statusMatch;
  });

  const stats = [
    { label: 'Total Feedback', value: feedbackList.length },
    { label: 'New', value: feedbackList.filter(f => f.status === 'new').length },
    { label: 'In Progress', value: feedbackList.filter(f => f.status === 'in_progress').length },
    { label: 'Implemented', value: feedbackList.filter(f => f.status === 'implemented').length },
  ];

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Product Feedback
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

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`rounded-xl border p-4 ${
                isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {stat.value}
              </div>
              <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className={`rounded-xl border p-4 mb-4 ${
          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
        }`}>
          <div className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
            Feedback Type
          </div>
          <div className="flex items-center gap-2 overflow-x-auto mb-4">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeFilter === 'all'
                  ? isDarkMode
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                  : isDarkMode
                  ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All ({feedbackList.length})
            </button>
            {Object.entries(typeIcons).map(([type, config]) => {
              const Icon = config.icon;
              const count = feedbackList.filter(f => f.type === type).length;
              return (
                <button
                  key={type}
                  onClick={() => setActiveFilter(type as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
                    activeFilter === type
                      ? isDarkMode
                        ? 'bg-white text-black'
                        : 'bg-black text-white'
                      : isDarkMode
                      ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                  {config.label} ({count})
                </button>
              );
            })}
          </div>

          <div className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
            Status
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                statusFilter === 'all'
                  ? isDarkMode
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                  : isDarkMode
                  ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All
            </button>
            {Object.entries(statusBadges).map(([status, config]) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  statusFilter === status
                    ? isDarkMode
                      ? 'bg-white text-black'
                      : 'bg-black text-white'
                    : isDarkMode
                    ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {config.label}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback List */}
        <div className="space-y-4">
          {filteredFeedback.length === 0 ? (
            <div className={`rounded-xl border p-12 text-center ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                No feedback found matching your filters
              </p>
            </div>
          ) : (
            filteredFeedback.map((feedback) => {
              const typeConfig = typeIcons[feedback.type];
              const TypeIcon = typeConfig.icon;
              const statusBadge = statusBadges[feedback.status];

              return (
                <div
                  key={feedback.id}
                  className={`rounded-xl border p-6 ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <div className={`p-2.5 rounded-lg ${
                        typeConfig.color === 'blue'
                          ? 'bg-blue-500/10 text-blue-600'
                          : typeConfig.color === 'purple'
                          ? 'bg-purple-500/10 text-purple-600'
                          : typeConfig.color === 'red'
                          ? 'bg-red-500/10 text-red-600'
                          : 'bg-green-500/10 text-green-600'
                      }`}>
                        <TypeIcon className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {typeConfig.label}
                          </h3>
                          {feedback.priority && (
                            <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                feedback.priority === 'high' ? 'bg-red-500' :
                                feedback.priority === 'medium' ? 'bg-orange-500' :
                                'bg-slate-500'
                              }`} />
                              {priorityBadges[feedback.priority].label} Priority
                            </div>
                          )}
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {feedback.id} • {feedback.partnerName}
                        </div>
                      </div>
                    </div>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                        statusBadge.color === 'orange' ? 'bg-orange-500' :
                        statusBadge.color === 'blue' ? 'bg-blue-500' :
                        statusBadge.color === 'purple' ? 'bg-purple-500' :
                        statusBadge.color === 'green' ? 'bg-green-500' :
                        'bg-red-500'
                      }`} />
                      {statusBadge.label}
                    </div>
                  </div>

                  {/* Message */}
                  <div className={`p-4 rounded-lg mb-4 ${
                    isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                  }`}>
                    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      {feedback.message}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <User className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                        <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {feedback.contactPerson}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                        <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {new Date(feedback.submittedDate).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </div>

                    {feedback.status === 'new' && (
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => {
                            setSelectedFeedback(feedback);
                            setShowRoutingModal(true);
                          }}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            isDarkMode
                              ? 'bg-white text-black hover:bg-neutral-200'
                              : 'bg-black text-white hover:bg-gray-800'
                          }`}
                        >
                          <Send className="w-3.5 h-3.5" strokeWidth={1.5} />
                          Route to Owner
                        </button>
                        <button className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-neutral-700 text-white hover:bg-neutral-600 border border-neutral-700'
                            : 'bg-white text-slate-900 hover:bg-slate-50 border border-slate-200'
                        }`}>
                          Mark as Reviewed
                        </button>
                      </div>
                    )}

                    {(feedback.status === 'reviewed' || feedback.status === 'in_progress') && (
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => {
                            setSelectedFeedback(feedback);
                            setShowResponseModal(true);
                          }}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            isDarkMode
                              ? 'bg-white text-black hover:bg-neutral-200'
                              : 'bg-black text-white hover:bg-gray-800'
                          }`}
                        >
                          <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                          Send Response
                        </button>
                        <select className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                          isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white'
                            : 'bg-white border-slate-200 text-slate-900'
                        }`}>
                          <option>Change Status</option>
                          <option>In Progress</option>
                          <option>Implemented</option>
                          <option>Rejected</option>
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Routing Modal */}
      {showRoutingModal && selectedFeedback && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowRoutingModal(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Route Feedback to Product Owner
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {selectedFeedback.id} • {selectedFeedback.partnerName}
                </p>
              </div>
              <button
                onClick={() => setShowRoutingModal(false)}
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
              {/* Feedback Preview */}
              <div className={`p-4 rounded-lg border ${
                isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  Feedback Message
                </div>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  {selectedFeedback.message}
                </p>
              </div>

              {/* Select Product Owner */}
              <div>
                <label className={`block text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Assign to Product Owner *
                </label>
                <div className="space-y-2">
                  {productOwners.map((owner) => (
                    <label
                      key={owner.id}
                      className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                        routingOwner === owner.id
                          ? isDarkMode
                            ? 'bg-white text-black border-white'
                            : 'bg-black text-white border-black'
                          : isDarkMode
                          ? 'bg-neutral-900 border-neutral-700 hover:border-neutral-600'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="productOwner"
                        value={owner.id}
                        checked={routingOwner === owner.id}
                        onChange={(e) => setRoutingOwner(e.target.value)}
                        className="w-4 h-4"
                      />
                      <div className={`p-2 rounded-lg ${
                        routingOwner === owner.id
                          ? isDarkMode
                            ? 'bg-black/10 text-black'
                            : 'bg-white/10 text-white'
                          : isDarkMode
                          ? 'bg-neutral-800 text-neutral-400'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        <UserCircle className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div className="flex-1">
                        <div className={`font-medium text-sm ${
                          routingOwner === owner.id
                            ? isDarkMode ? 'text-black' : 'text-white'
                            : isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {owner.name}
                        </div>
                        <div className={`text-xs ${
                          routingOwner === owner.id
                            ? isDarkMode ? 'text-black/60' : 'text-white/70'
                            : isDarkMode ? 'text-neutral-400' : 'text-slate-600'
                        }`}>
                          {owner.role} • {owner.email}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Internal Notes */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Internal Notes (Optional)
                </label>
                <textarea
                  value={routingNotes}
                  onChange={(e) => setRoutingNotes(e.target.value)}
                  placeholder="Add any context or notes for the product owner..."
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
                  onClick={() => setShowRoutingModal(false)}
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
                    console.log('Routing feedback', selectedFeedback.id, 'to', routingOwner);
                    setShowRoutingModal(false);
                    setRoutingOwner('');
                    setRoutingNotes('');
                  }}
                  disabled={!routingOwner}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    !routingOwner
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  <Send className="w-4 h-4" strokeWidth={1.5} />
                  Route Feedback
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Response Modal */}
      {showResponseModal && selectedFeedback && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowResponseModal(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Send Response to Partner
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {selectedFeedback.id} • {selectedFeedback.partnerName}
                </p>
              </div>
              <button
                onClick={() => setShowResponseModal(false)}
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
              {/* Feedback Preview */}
              <div className={`p-4 rounded-lg border ${
                isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  Partner's Feedback
                </div>
                <p className={`text-sm mb-3 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  {selectedFeedback.message}
                </p>
                <div className={`flex items-center gap-2 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  <span>{selectedFeedback.contactPerson}</span>
                  <span>•</span>
                  <span>{new Date(selectedFeedback.submittedDate).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Response Message */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Your Response *
                </label>
                <textarea
                  value={responseMessage}
                  onChange={(e) => setResponseMessage(e.target.value)}
                  placeholder="Write your response to the partner..."
                  rows={6}
                  className={`w-full px-3 py-2 rounded-lg border text-sm resize-none ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              {/* Update Status */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Update Status
                </label>
                <select className={`w-full px-3 py-2 rounded-lg border text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white'
                    : 'bg-white border-slate-200 text-slate-900'
                }`}>
                  <option value="in_progress">In Progress</option>
                  <option value="implemented">Implemented</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => setShowResponseModal(false)}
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
                    console.log('Sending response to', selectedFeedback.id);
                    setShowResponseModal(false);
                    setResponseMessage('');
                  }}
                  disabled={!responseMessage.trim()}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    !responseMessage.trim()
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  <Mail className="w-4 h-4" strokeWidth={1.5} />
                  Send Response
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}