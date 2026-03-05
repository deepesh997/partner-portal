import { useState } from 'react';
import { Plus, Edit2, Trash2, CheckCircle, AlertCircle, Search, Filter, FolderTree } from 'lucide-react';
import { PageHeader } from '../common/PageHeader';

interface CategoryManagementProps {
    isDarkMode: boolean;
}

interface Category {
    id: string;
    title: string;
    order: number;
    tab: 'Sales & Marketing' | 'Licensing and Pricing' | 'Knowledge Base' | 'Technical';
    status: 'active' | 'inactive';
    createdDate: string;
}

export function CategoryManagement({ isDarkMode }: CategoryManagementProps) {
    const [showAddModal, setShowAddModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // New category form state
    const [newCategory, setNewCategory] = useState({
        title: '',
        order: 1,
        tab: 'Sales & Marketing' as Category['tab'],
    });

    // Mock categories
    const [categories, setCategories] = useState<Category[]>([
        {
            id: 'c1',
            title: 'Digital Marketing',
            order: 1,
            tab: 'Sales & Marketing',
            status: 'active',
            createdDate: '2024-01-15'
        },
        {
            id: 'c2',
            title: 'Enterprise Licenses',
            order: 1,
            tab: 'Licensing and Pricing',
            status: 'active',
            createdDate: '2024-01-20'
        },
        {
            id: 'c3',
            title: 'Installation Guides',
            order: 1,
            tab: 'Knowledge Base',
            status: 'active',
            createdDate: '2024-02-10'
        },
        {
            id: 'c4',
            title: 'API Documentation',
            order: 2,
            tab: 'Technical',
            status: 'active',
            createdDate: '2024-02-15'
        }
    ]);

    const filteredCategories = categories.filter(category => {
        return searchQuery === '' ||
            category.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            category.tab.toLowerCase().includes(searchQuery.toLowerCase());
    });

    const handleAddCategory = () => {
        console.log('Adding category:', newCategory);

        // Create new category entry
        const newEntry: Category = {
            id: `c${categories.length + 1}`,
            title: newCategory.title,
            order: newCategory.order,
            tab: newCategory.tab,
            status: 'active',
            createdDate: new Date().toISOString().split('T')[0]
        };

        setCategories([...categories, newEntry]);
        setShowAddModal(false);
        setNewCategory({ title: '', order: categories.length + 2, tab: 'Sales & Marketing' });
    };

    const handleDeleteCategory = (id: string) => {
        setCategories(categories.filter(c => c.id !== id));
    };

    const getStatusBadge = (status: Category['status']) => {
        switch (status) {
            case 'active':
                return { label: 'Active', color: 'green', icon: CheckCircle };
            case 'inactive':
                return { label: 'Inactive', color: 'gray', icon: AlertCircle };
        }
    };

    return (
        <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
            <div className="max-w-7xl mx-auto px-8 py-6">
                {/* Page Header */}
                <PageHeader
                    title="Category Management"
                    description="Manage product categories and documentation taxonomy"
                    isDarkMode={isDarkMode}
                    showSearch={true}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    searchPlaceholder="Search categories..."
                    actionButtons={
                        <button
                            onClick={() => setShowAddModal(true)}
                            className={`p-2.5 rounded-lg transition-colors flex items-center gap-2 ${isDarkMode
                                    ? 'bg-white text-black hover:bg-neutral-200'
                                    : 'bg-black text-white hover:bg-gray-800'
                                }`}
                        >
                            <Plus className="w-4 h-4" strokeWidth={1.5} />
                            <span className="text-sm font-medium">Add Category</span>
                        </button>
                    }
                />

                {/* Categories List */}
                <div className={`mt-6 rounded-xl border overflow-hidden ${isDarkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-slate-200'}`}>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className={`border-b text-xs uppercase tracking-wider ${isDarkMode ? 'border-neutral-800 text-neutral-500 bg-neutral-900/50' : 'border-slate-200 text-slate-500 bg-slate-50'}`}>
                                    <th className="px-6 py-4 font-medium">Title</th>
                                    <th className="px-6 py-4 font-medium">Tab Section</th>
                                    <th className="px-6 py-4 font-medium">Order Number</th>
                                    <th className="px-6 py-4 font-medium">Status</th>
                                    <th className="px-6 py-4 font-medium">Created Date</th>
                                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className={`divide-y text-sm ${isDarkMode ? 'divide-neutral-800 text-neutral-300' : 'divide-slate-200 text-slate-700'}`}>
                                {filteredCategories.map((category) => {
                                    const status = getStatusBadge(category.status);
                                    const StatusIcon = status.icon;

                                    return (
                                        <tr key={category.id} className={`transition-colors ${isDarkMode ? 'hover:bg-neutral-800/50' : 'hover:bg-slate-50'}`}>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-100'}`}>
                                                        <FolderTree className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                                                    </div>
                                                    <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{category.title}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${isDarkMode ? 'bg-neutral-800 text-neutral-300' : 'bg-slate-100 text-slate-700'
                                                    }`}>
                                                    {category.tab}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">{category.order}</td>
                                            <td className="px-6 py-4">
                                                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.color === 'green'
                                                        ? isDarkMode ? 'bg-green-500/10 text-green-400' : 'bg-emerald-50 text-emerald-700'
                                                        : isDarkMode ? 'bg-neutral-800 text-neutral-400' : 'bg-slate-100 text-slate-600'
                                                    }`}>
                                                    <StatusIcon className="w-3.5 h-3.5" strokeWidth={2} />
                                                    {status.label}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-xs">{category.createdDate}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button className={`p-1.5 rounded transition-colors ${isDarkMode ? 'hover:bg-neutral-800 text-neutral-400 hover:text-white' : 'hover:bg-slate-100 text-slate-400 hover:text-slate-900'}`}>
                                                        <Edit2 className="w-4 h-4" strokeWidth={1.5} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteCategory(category.id)}
                                                        className={`p-1.5 rounded transition-colors ${isDarkMode ? 'hover:bg-red-500/10 text-red-400' : 'hover:bg-red-50 text-red-600'}`}
                                                    >
                                                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>

                        {filteredCategories.length === 0 && (
                            <div className="px-6 py-8 text-center">
                                <FolderTree className={`w-8 h-8 mx-auto mb-3 ${isDarkMode ? 'text-neutral-600' : 'text-slate-300'}`} strokeWidth={1.5} />
                                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>No categories found</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Add Category Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div
                        className={`absolute inset-0 transition-opacity ${isDarkMode ? 'bg-black/50 backdrop-blur-sm' : 'bg-slate-900/20 backdrop-blur-sm'}`}
                        onClick={() => setShowAddModal(false)}
                    />
                    <div className={`relative w-full max-w-lg rounded-xl shadow-2xl p-6 transition-all ${isDarkMode ? 'bg-neutral-900 border border-neutral-800' : 'bg-white border border-slate-200'}`}>
                        <h3 className={`text-lg font-semibold mb-6 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Add New Category</h3>

                        <form onSubmit={(e) => { e.preventDefault(); handleAddCategory(); }} className="space-y-4">
                            <div>
                                <label className={`block text-sm font-medium mb-1.5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                    Title <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={newCategory.title}
                                    onChange={(e) => setNewCategory({ ...newCategory, title: e.target.value })}
                                    className={`w-full px-3 py-2 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${isDarkMode
                                            ? 'bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-blue-500'
                                            : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500'
                                        }`}
                                    placeholder="e.g. Documentation"
                                />
                            </div>

                            <div>
                                <label className={`block text-sm font-medium mb-1.5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                    Tab <span className="text-red-500">*</span>
                                </label>
                                <select
                                    required
                                    value={newCategory.tab}
                                    onChange={(e) => setNewCategory({ ...newCategory, tab: e.target.value as Category['tab'] })}
                                    className={`w-full px-3 py-2 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${isDarkMode
                                            ? 'bg-neutral-800 border-neutral-700 text-white focus:border-blue-500'
                                            : 'bg-white border-slate-200 text-slate-900 focus:border-blue-500'
                                        }`}
                                >
                                    <option value="Sales & Marketing">Sales & Marketing</option>
                                    <option value="Licensing and Pricing">Licensing and Pricing</option>
                                    <option value="Knowledge Base">Knowledge Base</option>
                                    <option value="Technical">Technical</option>
                                </select>
                            </div>

                            <div>
                                <label className={`block text-sm font-medium mb-1.5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                                    Order Number <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    required
                                    min="1"
                                    value={newCategory.order}
                                    onChange={(e) => setNewCategory({ ...newCategory, order: parseInt(e.target.value) || 1 })}
                                    className={`w-full px-3 py-2 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${isDarkMode
                                            ? 'bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-blue-500'
                                            : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500'
                                        }`}
                                    placeholder="e.g. 1"
                                />
                            </div>

                            <div className="flex gap-3 pt-4 mt-6 border-t border-slate-200 dark:border-neutral-800">
                                <button
                                    type="button"
                                    onClick={() => setShowAddModal(false)}
                                    className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${isDarkMode
                                            ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                        }`}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${isDarkMode
                                            ? 'bg-white text-black hover:bg-neutral-200'
                                            : 'bg-black text-white hover:bg-gray-800'
                                        }`}
                                >
                                    Create Category
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
