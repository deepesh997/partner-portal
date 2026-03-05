import { useState } from 'react';
import { ArrowLeft, Plus, Edit, Trash2, X, Check, Calendar, Circle } from 'lucide-react';
import { DatePicker } from '../DatePicker';

interface ReleaseNotesProps {
  isDarkMode: boolean;
  productId: string;
  productTitle: string;
  onBack: () => void;
}

interface Change {
  text: string;
  type: 'bug-fix' | 'new-feature' | 'improvement' | 'security';
}

interface ReleaseNote {
  id: string;
  version: string;
  date: string;
  isNew: boolean;
  changes: Change[];
}

export function ReleaseNotes({ isDarkMode, productId, productTitle, onBack }: ReleaseNotesProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<ReleaseNote | null>(null);
  
  // Form state
  const [formData, setFormData] = useState<Partial<ReleaseNote>>({
    version: '',
    date: new Date().toISOString().split('T')[0],
    isNew: true,
    changes: []
  });
  
  const [newChange, setNewChange] = useState('');
  const [newChangeType, setNewChangeType] = useState<'bug-fix' | 'new-feature' | 'improvement' | 'security'>('new-feature');

  // Mock data - matches ProductDetail design
  const [releaseNotes, setReleaseNotes] = useState<ReleaseNote[]>([
    { 
      id: '1',
      version: 'v2.5.0', 
      date: '2024-12-20', 
      isNew: true, 
      changes: [
        { text: 'New collaboration features', type: 'new-feature' },
        { text: 'Enhanced security protocols', type: 'security' },
        { text: 'Performance improvements', type: 'improvement' }
      ]
    },
    { 
      id: '2',
      version: 'v2.4.2', 
      date: '2024-12-10', 
      isNew: false, 
      changes: [
        { text: 'Bug fixes', type: 'bug-fix' },
        { text: 'UI refinements', type: 'improvement' },
        { text: 'API updates', type: 'improvement' }
      ]
    },
    { 
      id: '3',
      version: 'v2.4.0', 
      date: '2024-11-25', 
      isNew: false, 
      changes: [
        { text: 'Mobile app launch', type: 'new-feature' },
        { text: 'Advanced analytics', type: 'new-feature' },
        { text: 'Integration with third-party tools', type: 'new-feature' }
      ]
    },
  ]);

  const getChangeTypeLabel = (type: string) => {
    switch (type) {
      case 'bug-fix': return 'Bug Fix';
      case 'new-feature': return 'New Feature';
      case 'improvement': return 'Improvement';
      case 'security': return 'Security';
      default: return type;
    }
  };

  const getChangeTypeDotColor = (type: string) => {
    switch (type) {
      case 'bug-fix': return '#ef4444';
      case 'new-feature': return '#3b82f6';
      case 'improvement': return '#10b981';
      case 'security': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const handleOpenAddDialog = () => {
    setFormData({
      version: '',
      date: new Date().toISOString().split('T')[0],
      isNew: true,
      changes: []
    });
    setEditingNote(null);
    setIsAddDialogOpen(true);
  };

  const handleOpenEditDialog = (note: ReleaseNote) => {
    setFormData(note);
    setEditingNote(note);
    setIsAddDialogOpen(true);
  };

  const handleAddChange = () => {
    if (newChange.trim()) {
      setFormData({
        ...formData,
        changes: [...(formData.changes || []), { text: newChange.trim(), type: newChangeType }]
      });
      setNewChange('');
    }
  };

  const handleRemoveChange = (index: number) => {
    setFormData({
      ...formData,
      changes: formData.changes?.filter((_, i) => i !== index) || []
    });
  };

  const handleSaveNote = () => {
    if (!formData.version || !formData.date || !formData.changes || formData.changes.length === 0) {
      alert('Please fill in version, date, and at least one change');
      return;
    }

    if (editingNote) {
      // Update existing
      setReleaseNotes(releaseNotes.map(n => 
        n.id === editingNote.id 
          ? { ...formData, id: n.id } as ReleaseNote
          : n
      ));
    } else {
      // Add new
      const newNote: ReleaseNote = {
        ...formData,
        id: Date.now().toString(),
      } as ReleaseNote;
      setReleaseNotes([newNote, ...releaseNotes]);
    }
    
    setIsAddDialogOpen(false);
  };

  const handleDeleteNote = (id: string) => {
    if (confirm('Are you sure you want to delete this release note?')) {
      setReleaseNotes(releaseNotes.filter(n => n.id !== id));
    }
  };

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-4xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Release Notes
            </h1>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              {productTitle} - Manage product releases and updates
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenAddDialog}
              className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center gap-2 ${
                isDarkMode
                  ? 'bg-white text-black hover:bg-neutral-200'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              <Plus className="w-4 h-4" strokeWidth={1.5} />
              Add Release
            </button>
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
        </div>

        {/* Description */}
        <p className={`mb-6 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
          Stay updated with the latest product releases and improvements
        </p>

        {/* Release Notes List */}
        <div className="space-y-4">
          {releaseNotes.map((release) => (
            <div
              key={release.id}
              className={`p-5 rounded-xl border group ${
                isDarkMode
                  ? 'bg-neutral-800 border-neutral-700'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {release.version}
                  </h4>
                  <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Released on {release.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {release.isNew && (
                    <span className="px-2.5 py-1 bg-blue-500 text-white text-xs font-semibold rounded-full">
                      New
                    </span>
                  )}
                  <button
                    onClick={() => handleOpenEditDialog(release)}
                    className={`p-2 rounded-lg transition-opacity opacity-0 group-hover:opacity-100 ${
                      isDarkMode
                        ? 'hover:bg-neutral-700 text-neutral-400'
                        : 'hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Edit className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button
                    onClick={() => handleDeleteNote(release.id)}
                    className={`p-2 rounded-lg transition-opacity opacity-0 group-hover:opacity-100 ${
                      isDarkMode
                        ? 'hover:bg-red-500/10 text-red-400'
                        : 'hover:bg-red-50 text-red-600'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
              <ul className="space-y-2">
                {release.changes.map((change, changeIndex) => (
                  <li key={changeIndex} className="flex items-start gap-2">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      isDarkMode ? 'bg-neutral-500' : 'bg-slate-400'
                    }`} />
                    <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      {change.text}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 ml-2 px-2 py-1 text-xs font-medium rounded-full border ${
                      isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                    }`}>
                      <Circle className="w-1.5 h-1.5" fill={getChangeTypeDotColor(change.type)} color={getChangeTypeDotColor(change.type)} />
                      {getChangeTypeLabel(change.type)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {releaseNotes.length === 0 && (
          <div className={`text-center py-12 rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <Calendar className={`w-12 h-12 mx-auto mb-4 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`} strokeWidth={1.5} />
            <p className={`mb-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              No release notes yet
            </p>
            <button
              onClick={handleOpenAddDialog}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode
                  ? 'bg-white text-black hover:bg-neutral-200'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              Add First Release
            </button>
          </div>
        )}
      </div>

      {/* Add/Edit Release Dialog */}
      {isAddDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-2xl max-h-[90vh] overflow-auto rounded-xl shadow-2xl ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 px-6 py-4 border-b flex items-center justify-between ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {editingNote ? 'Edit Release' : 'Add New Release'}
              </h2>
              <button
                onClick={() => setIsAddDialogOpen(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Version and Date */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Version *
                  </label>
                  <input
                    type="text"
                    value={formData.version}
                    onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                    placeholder="e.g., v2.5.0"
                    className={`w-full px-3 py-2 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                        : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <DatePicker
                    value={formData.date || ''}
                    onChange={(date) => setFormData({ ...formData, date })}
                    isDarkMode={isDarkMode}
                    required
                  />
                </div>
              </div>

              {/* Mark as New */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isNew}
                  onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                  className="w-4 h-4 rounded border-slate-300"
                />
                <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Mark as "New" (will show blue badge)
                </span>
              </label>

              {/* Changes */}
              <div>
                <label className={`block text-sm font-medium mb-3 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  What's Changed *
                </label>
                
                {/* Existing Changes */}
                {formData.changes && formData.changes.length > 0 && (
                  <ul className="space-y-2 mb-3">
                    {formData.changes.map((change, index) => (
                      <li key={index} className={`flex items-start gap-2 p-2.5 rounded-lg ${
                        isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                      }`}>
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          isDarkMode ? 'bg-neutral-500' : 'bg-slate-400'
                        }`} />
                        <span className={`flex-1 text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                          {change.text}
                        </span>
                        <span className={`inline-flex items-center gap-1.5 ml-2 px-2 py-1 text-xs font-medium rounded-full border ${
                          isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                        }`}>
                          <Circle className="w-1.5 h-1.5" fill={getChangeTypeDotColor(change.type)} color={getChangeTypeDotColor(change.type)} />
                          {getChangeTypeLabel(change.type)}
                        </span>
                        <button
                          onClick={() => handleRemoveChange(index)}
                          className={`p-1 rounded transition-colors ${
                            isDarkMode ? 'hover:bg-neutral-800 text-neutral-500' : 'hover:bg-slate-200 text-slate-400'
                          }`}
                        >
                          <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Add New Change */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newChange}
                    onChange={(e) => setNewChange(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddChange()}
                    placeholder="Describe what changed..."
                    className={`flex-1 px-3 py-2 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                        : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                  <select
                    value={newChangeType}
                    onChange={(e) => setNewChangeType(e.target.value as 'bug-fix' | 'new-feature' | 'improvement' | 'security')}
                    className={`px-3 py-2 pr-8 rounded-lg border text-sm appearance-none bg-no-repeat bg-right ${
                      isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white'
                        : 'bg-white border-slate-300 text-slate-900'
                    }`}
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23${isDarkMode ? '9ca3af' : '64748b'}' d='M6 8L2 4h8z'/%3E%3C/svg%3E")`,
                      backgroundPosition: 'right 0.75rem center'
                    }}
                  >
                    <option value="new-feature">New Feature</option>
                    <option value="bug-fix">Bug Fix</option>
                    <option value="improvement">Improvement</option>
                    <option value="security">Security</option>
                  </select>
                  <button
                    onClick={handleAddChange}
                    className={`p-2.5 rounded-lg transition-colors ${
                      isDarkMode
                        ? 'bg-neutral-700 text-white hover:bg-neutral-600 border border-neutral-600'
                        : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                    }`}
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>

            {/* Dialog Actions */}
            <div className={`sticky bottom-0 px-6 py-4 border-t flex items-center justify-end gap-3 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <button
                onClick={() => setIsAddDialogOpen(false)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-700 text-neutral-300'
                    : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNote}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Check className="w-4 h-4" strokeWidth={1.5} />
                {editingNote ? 'Update Release' : 'Add Release'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}