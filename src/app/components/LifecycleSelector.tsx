import { Circle, CheckCircle, Users } from 'lucide-react';

interface LifecycleSelectorProps {
  isDarkMode: boolean;
  selectedStage: 'draft' | 'internal' | 'partner' | 'live';
  onStageChange: (stage: 'draft' | 'internal' | 'partner' | 'live') => void;
  requiresApproval: boolean;
  onRequiresApprovalChange: (requires: boolean) => void;
  approvers: string[];
  onApproversChange: (approvers: string[]) => void;
  notifyOnPublish: boolean;
  onNotifyOnPublishChange: (notify: boolean) => void;
}

const lifecycleStages = [
  { id: 'draft', name: 'Draft', description: 'Product is in development', color: '#6b7280' },
  { id: 'internal', name: 'Internal Only', description: 'Visible to internal team', color: '#3b82f6' },
  { id: 'partner', name: 'Partner Enabled', description: 'Available to partners', color: '#8b5cf6' },
  { id: 'live', name: 'Customer Live', description: 'Live for customers', color: '#10b981' }
];

export function LifecycleSelector({
  isDarkMode,
  selectedStage,
  onStageChange,
  requiresApproval,
  onRequiresApprovalChange,
  approvers,
  onApproversChange,
  notifyOnPublish,
  onNotifyOnPublishChange
}: LifecycleSelectorProps) {
  return (
    <div className={`border-t pt-6 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
      <div className={`mb-4 p-3 rounded-lg ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-50'}`}>
        <p className={`text-xs font-medium ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
          <Circle className="w-3 h-3 inline mr-1.5" />
          Lifecycle & Approval Settings
        </p>
      </div>

      {/* Initial Lifecycle Stage */}
      <div className="mb-6">
        <label className={`block text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          Initial Lifecycle Stage *
        </label>
        <p className={`text-xs mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
          Select the starting stage for this product
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {lifecycleStages.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => onStageChange(stage.id as any)}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                selectedStage === stage.id
                  ? isDarkMode
                    ? 'border-white bg-neutral-700'
                    : 'border-black bg-slate-50'
                  : isDarkMode
                  ? 'border-neutral-700 hover:border-neutral-600 bg-neutral-900'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <Circle 
                  className="w-4 h-4" 
                  fill={stage.color} 
                  color={stage.color}
                />
                <span className={`font-medium text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {stage.name}
                </span>
                {selectedStage === stage.id && (
                  <CheckCircle className={`w-4 h-4 ml-auto ${isDarkMode ? 'text-white' : 'text-black'}`} strokeWidth={2} />
                )}
              </div>
              <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                {stage.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Approval Workflow */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Approval Workflow
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={requiresApproval}
              onChange={(e) => onRequiresApprovalChange(e.target.checked)}
              className={`w-4 h-4 rounded border ${
                isDarkMode
                  ? 'border-neutral-600 bg-neutral-800'
                  : 'border-slate-300 bg-white'
              }`}
            />
            <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
              Require approval before publishing
            </span>
          </label>
        </div>

        {requiresApproval && (
          <div className={`p-4 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-start gap-3 mb-4">
              <Users className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
              <div className="flex-1">
                <p className={`text-sm font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Approvers
                </p>
                <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Select team members who can approve this product for publication
                </p>
              </div>
            </div>
            
            <select
              multiple
              value={approvers}
              onChange={(e) => {
                const selected = Array.from(e.target.selectedOptions, option => option.value);
                onApproversChange(selected);
              }}
              className={`w-full px-4 py-2.5 rounded-lg border text-sm min-h-[100px] ${
                isDarkMode
                  ? 'bg-neutral-900 border-neutral-700 text-white'
                  : 'bg-white border-slate-200 text-slate-900'
              } focus:outline-none focus:ring-2 ${
                isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
              }`}
            >
              <option value="john.doe@company.com">John Doe (Product Manager)</option>
              <option value="jane.smith@company.com">Jane Smith (Marketing Director)</option>
              <option value="bob.wilson@company.com">Bob Wilson (Sales Lead)</option>
              <option value="alice.johnson@company.com">Alice Johnson (VP of Products)</option>
            </select>
            
            <p className={`text-xs mt-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
              Hold Ctrl/Cmd to select multiple approvers
            </p>
          </div>
        )}
      </div>

      {/* Notifications */}
      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={notifyOnPublish}
            onChange={(e) => onNotifyOnPublishChange(e.target.checked)}
            className={`w-4 h-4 rounded border ${
              isDarkMode
                ? 'border-neutral-600 bg-neutral-800'
                : 'border-slate-300 bg-white'
            }`}
          />
          <div>
            <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Notify partners on publish
            </span>
            <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Send email notifications to partners when product goes live
            </p>
          </div>
        </label>
      </div>
    </div>
  );
}
