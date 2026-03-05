import { useState } from 'react';
import { ArrowLeft, Plus, Edit, Trash2, Save, X, Circle } from 'lucide-react';

interface ProductLifecycleProps {
  isDarkMode: boolean;
  onBack: () => void;
}

interface LifecycleStage {
  id: string;
  name: string;
  description: string;
  color: string;
  order: number;
  isActive: boolean;
}

export function ProductLifecycle({ isDarkMode, onBack }: ProductLifecycleProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingStage, setEditingStage] = useState<LifecycleStage | null>(null);
  
  // Form state
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formColor, setFormColor] = useState('#3b82f6');

  const [lifecycleStages, setLifecycleStages] = useState<LifecycleStage[]>([
    {
      id: '1',
      name: 'Draft',
      description: 'Product is in development and not visible to anyone',
      color: '#6b7280',
      order: 1,
      isActive: true
    },
    {
      id: '2',
      name: 'Internal Only',
      description: 'Visible to internal team members only',
      color: '#3b82f6',
      order: 2,
      isActive: true
    },
    {
      id: '3',
      name: 'Partner Enabled',
      description: 'Available to selected partners',
      color: '#8b5cf6',
      order: 3,
      isActive: true
    },
    {
      id: '4',
      name: 'Customer Live',
      description: 'Live and available to all customers',
      color: '#10b981',
      order: 4,
      isActive: true
    },
    {
      id: '5',
      name: 'Deprecated',
      description: 'No longer recommended, but still available',
      color: '#f59e0b',
      order: 5,
      isActive: true
    },
    {
      id: '6',
      name: 'Retired',
      description: 'No longer available',
      color: '#ef4444',
      order: 6,
      isActive: true
    }
  ]);

  const handleOpenAdd = () => {
    setFormName('');
    setFormDescription('');
    setFormColor('#3b82f6');
    setEditingStage(null);
    setIsAddDialogOpen(true);
  };

  const handleOpenEdit = (stage: LifecycleStage) => {
    setFormName(stage.name);
    setFormDescription(stage.description);
    setFormColor(stage.color);
    setEditingStage(stage);
    setIsAddDialogOpen(true);
  };

  const handleSave = () => {
    if (!formName.trim()) return;

    if (editingStage) {
      // Edit existing
      setLifecycleStages(prev => prev.map(stage => 
        stage.id === editingStage.id
          ? { ...stage, name: formName, description: formDescription, color: formColor }
          : stage
      ));
    } else {
      // Add new
      const newStage: LifecycleStage = {
        id: Date.now().toString(),
        name: formName,
        description: formDescription,
        color: formColor,
        order: lifecycleStages.length + 1,
        isActive: true
      };
      setLifecycleStages(prev => [...prev, newStage]);
    }

    setIsAddDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this lifecycle stage?')) {
      setLifecycleStages(prev => prev.filter(stage => stage.id !== id));
    }
  };

  const handleToggleActive = (id: string) => {
    setLifecycleStages(prev => prev.map(stage =>
      stage.id === id ? { ...stage, isActive: !stage.isActive } : stage
    ));
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`border-b ${isDarkMode ? 'border-neutral-800 bg-neutral-950' : 'border-slate-200 bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-800 text-neutral-400 hover:text-white'
                    : 'hover:bg-slate-100 text-slate-600 hover:text-black'
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>
                  Product Lifecycle Management
                </h1>
                <p className={`text-sm mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Manage product lifecycle stages and their properties
                </p>
              </div>
            </div>
            <button
              onClick={handleOpenAdd}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isDarkMode
                  ? 'bg-white text-black hover:bg-neutral-200'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              <Plus className="w-4 h-4" />
              Add Lifecycle Stage
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Lifecycle Stages Grid */}
        <div className="grid gap-4">
          {lifecycleStages.sort((a, b) => a.order - b.order).map((stage) => (
            <div
              key={stage.id}
              className={`p-6 rounded-lg border ${
                isDarkMode
                  ? 'bg-neutral-950 border-neutral-800'
                  : 'bg-white border-slate-200'
              } ${!stage.isActive ? 'opacity-50' : ''}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  {/* Color Preview */}
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${stage.color}20` }}
                  >
                    <Circle
                      className="w-6 h-6"
                      fill={stage.color}
                      color={stage.color}
                    />
                  </div>

                  {/* Stage Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>
                        {stage.name}
                      </h3>
                      {/* Preview Badge with new pattern */}
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${
                        isDarkMode
                          ? 'border-neutral-700 text-neutral-400'
                          : 'border-slate-300 text-slate-600'
                      }`}>
                        <Circle className="w-2 h-2" fill={stage.color} color={stage.color} />
                        {stage.name}
                      </div>
                    </div>
                    <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      {stage.description}
                    </p>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Order:
                        </span>
                        <span className={`text-xs font-medium ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                          {stage.order}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Status:
                        </span>
                        <span className={`text-xs font-medium ${stage.isActive ? 'text-green-500' : 'text-red-500'}`}>
                          {stage.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleActive(stage.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isDarkMode
                        ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {stage.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    onClick={() => handleOpenEdit(stage)}
                    className={`p-2 rounded-lg transition-colors ${
                      isDarkMode
                        ? 'hover:bg-neutral-800 text-neutral-400 hover:text-white'
                        : 'hover:bg-slate-100 text-slate-600 hover:text-black'
                    }`}
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(stage.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      isDarkMode
                        ? 'hover:bg-red-500/10 text-neutral-400 hover:text-red-400'
                        : 'hover:bg-red-50 text-slate-600 hover:text-red-600'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add/Edit Dialog */}
      {isAddDialogOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsAddDialogOpen(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-900 border border-neutral-800' : 'bg-white border border-slate-200'
          }`}>
            {/* Dialog Header */}
            <div className={`flex items-center justify-between p-6 border-b ${
              isDarkMode ? 'border-neutral-800' : 'border-slate-200'
            }`}>
              <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>
                {editingStage ? 'Edit Lifecycle Stage' : 'Add New Lifecycle Stage'}
              </h2>
              <button
                onClick={() => setIsAddDialogOpen(false)}
                className={`p-1 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-800 text-neutral-400 hover:text-white'
                    : 'hover:bg-slate-100 text-slate-600 hover:text-black'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Dialog Content */}
            <div className="p-6 space-y-4">
              {/* Name */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Stage Name *
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g., Beta Testing"
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-950 border-neutral-700 text-white placeholder:text-neutral-500'
                      : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'
                  } focus:outline-none focus:ring-2 ${
                    isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                  }`}
                />
              </div>

              {/* Description */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Description
                </label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Describe this lifecycle stage..."
                  rows={3}
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-950 border-neutral-700 text-white placeholder:text-neutral-500'
                      : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'
                  } focus:outline-none focus:ring-2 ${
                    isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                  }`}
                />
              </div>

              {/* Color Picker */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Badge Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={formColor}
                    onChange={(e) => setFormColor(e.target.value)}
                    className="w-12 h-12 rounded-lg cursor-pointer border-2 border-neutral-700"
                  />
                  <input
                    type="text"
                    value={formColor}
                    onChange={(e) => setFormColor(e.target.value)}
                    className={`flex-1 px-4 py-2.5 rounded-lg border text-sm font-mono ${
                      isDarkMode
                        ? 'bg-neutral-950 border-neutral-700 text-white'
                        : 'bg-white border-slate-200 text-slate-900'
                    } focus:outline-none focus:ring-2 ${
                      isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                  />
                  {/* Preview */}
                  <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium border ${
                    isDarkMode
                      ? 'border-neutral-700 text-neutral-400'
                      : 'border-slate-300 text-slate-600'
                  }`}>
                    <Circle className="w-2 h-2" fill={formColor} color={formColor} />
                    Preview
                  </div>
                </div>
              </div>
            </div>

            {/* Dialog Footer */}
            <div className={`flex items-center justify-end gap-3 p-6 border-t ${
              isDarkMode ? 'border-neutral-800' : 'border-slate-200'
            }`}>
              <button
                onClick={() => setIsAddDialogOpen(false)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!formName.trim()}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  !formName.trim()
                    ? 'opacity-50 cursor-not-allowed'
                    : ''
                } ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Save className="w-4 h-4" />
                {editingStage ? 'Save Changes' : 'Add Stage'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
