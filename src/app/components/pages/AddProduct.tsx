import { useState } from 'react';
import { ArrowLeft, Upload, X, Plus, Link as LinkIcon, FileText, Video, Image, ExternalLink, Info, Circle, Users, CheckCircle, ChevronDown } from 'lucide-react';
import { LifecycleSelector } from '../LifecycleSelector';
import { DatePicker } from '../DatePicker';
import { AddResourceModal, ResourceData } from '../common/AddResourceModal';

interface AddProductProps {
  isDarkMode: boolean;
  onBack: () => void;
}

interface FileUpload {
  id: string;
  name: string;
  type: string;
  url?: string;
}

interface MaterialSection {
  catalog?: FileUpload[];
  brochure?: FileUpload[];
  presentation?: FileUpload[];
  promoVideo?: string;
  licensePricing?: FileUpload[];
  banners?: FileUpload[];
  socialMedia?: FileUpload[];
  helpCenter?: string;
  faq?: FileUpload[];
  youtubeVideos?: string[];
  demoAccountInfo?: string;
  productTourUrl?: string;
  supaDemoUrl?: string;
  additionalResources?: ResourceData[];
}

export function AddProduct({ isDarkMode, onBack }: AddProductProps) {
  const [activeTab, setActiveTab] = useState<'basic' | 'sales-marketing' | 'license' | 'knowledge' | 'demo' | 'tour' | 'access'>('basic');

  // Basic Information
  const [productName, setProductName] = useState('');
  const [productCategory, setProductCategory] = useState<'suites' | 'solutions' | 'utility' | 'special'>('suites');
  const [shortDescription, setShortDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [productLifecycle, setProductLifecycle] = useState<'draft' | 'internal' | 'partner' | 'live' | 'deprecated' | 'retired'>('draft');
  const [productLogo, setProductLogo] = useState<FileUpload | null>(null);
  const [productPageUrl, setProductPageUrl] = useState('');
  const [showPublishMenu, setShowPublishMenu] = useState(false);

  // Date Fields
  const [plannedLaunchDate, setPlannedLaunchDate] = useState('');
  const [availabilityDate, setAvailabilityDate] = useState('');

  // Admin Reference Fields (not shown to partners)
  const [productVersion, setProductVersion] = useState('');
  const [productOwner, setProductOwner] = useState('');
  const [supportContact, setSupportContact] = useState('');

  // Access & Entitlement Rules
  const [allowedPartnerTiers, setAllowedPartnerTiers] = useState<string[]>(['Premium', 'Standard', 'Basic']);
  const [allowedRegions, setAllowedRegions] = useState<string[]>(['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East & Africa']);
  const [allowedRoles, setAllowedRoles] = useState<string[]>(['Partner', 'Reseller', 'Distributor', 'System Integrator']);
  const [accessRestrictionEnabled, setAccessRestrictionEnabled] = useState(false);

  // Lifecycle & Approval Workflow
  const [initialLifecycleStage, setInitialLifecycleStage] = useState<'draft' | 'internal' | 'partner' | 'live'>('draft');
  const [requiresApproval, setRequiresApproval] = useState(true);
  const [approvers, setApprovers] = useState<string[]>([]);
  const [notifyOnPublish, setNotifyOnPublish] = useState(true);

  // Lifecycle stages with colors
  const lifecycleStages = [
    { id: 'draft', name: 'Draft', description: 'Product is in development', color: '#6b7280' },
    { id: 'internal', name: 'Internal Only', description: 'Visible to internal team', color: '#3b82f6' },
    { id: 'partner', name: 'Partner Enabled', description: 'Available to partners', color: '#8b5cf6' },
    { id: 'live', name: 'Customer Live', description: 'Live for customers', color: '#10b981' }
  ];

  // Category Management
  const [categories, setCategories] = useState([
    { id: 'suites', label: 'Suites', isBundled: true },
    { id: 'solutions', label: 'Solutions', isBundled: false },
    { id: 'utility', label: 'Utility', isBundled: false },
    { id: 'special', label: 'Special Solution', isBundled: false }
  ]);
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryType, setNewCategoryType] = useState<'bundled' | 'individual'>('individual');
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [isRegionDropdownOpen, setIsRegionDropdownOpen] = useState(false);

  // Product Linking for Bundled Categories
  const [linkedProducts, setLinkedProducts] = useState<string[]>([]);
  const [linkedProductsTab, setLinkedProductsTab] = useState<string>('suites');

  // Mock existing products (in real app, fetch from API)
  const existingProducts = [
    { id: 'prod-1', name: 'CRM Pro', category: 'solutions', description: 'Complete customer relationship management solution' },
    { id: 'prod-2', name: 'Sales Analytics', category: 'solutions', description: 'Advanced sales reporting and forecasting tools' },
    { id: 'prod-3', name: 'Customer Portal', category: 'solutions', description: 'Self-service portal for customer management' },
    { id: 'prod-4', name: 'Email Marketing Tool', category: 'utility', description: 'Automated email campaigns and templates' },
    { id: 'prod-5', name: 'Reporting Dashboard', category: 'utility', description: 'Real-time business intelligence dashboard' },
  ];

  // Materials
  const [materials, setMaterials] = useState<MaterialSection>({
    catalog: [],
    brochure: [],
    presentation: [],
    promoVideo: '',
    licensePricing: [],
    banners: [],
    socialMedia: [],
    helpCenter: '',
    faq: [],
    youtubeVideos: [],
    demoAccountInfo: '',
    productTourUrl: '',
    supaDemoUrl: '',
    additionalResources: []
  });

  const [newYoutubeUrl, setNewYoutubeUrl] = useState('');

  // Add Resource Modal State
  const [isAddResourceOpen, setIsAddResourceOpen] = useState(false);
  const [addResourceTab, setAddResourceTab] = useState<'sales-marketing' | 'license' | 'knowledge' | 'demo' | 'tour'>('sales-marketing');

  const handleFileUploadDirect = (field: keyof MaterialSection, data: ResourceData) => {
    const newFile: FileUpload = {
      id: data.id,
      name: data.title,
      type: data.type === 'file' ? (data.fileName || 'FILE') : 'URL',
      url: data.url
    };
    setMaterials(prev => ({
      ...prev,
      [field]: [...(prev[field] as FileUpload[] || []), newFile]
    }));
  };

  const handleAddResource = (data: ResourceData) => {
    if (addResourceTab === 'sales-marketing') {
      if (['banner', 'brochure', 'infographic'].includes(data.category)) {
        if (data.category === 'banner') {
          handleFileUploadDirect('banners', data);
        } else if (data.category === 'brochure') {
          handleFileUploadDirect('brochure', data);
        } else {
          setMaterials(prev => ({ ...prev, additionalResources: [...(prev.additionalResources || []), data] }));
        }
      } else {
        setMaterials(prev => ({ ...prev, additionalResources: [...(prev.additionalResources || []), data] }));
      }
    } else if (addResourceTab === 'license') {
      handleFileUploadDirect('licensePricing', data);
    } else if (addResourceTab === 'knowledge') {
      if (data.category === 'faq') {
        handleFileUploadDirect('faq', data);
      } else if (data.category === 'tutorial' && data.type === 'url' && data.url?.includes('youtube.com')) {
        setMaterials(prev => ({ ...prev, youtubeVideos: [...(prev.youtubeVideos || []), data.url!] }));
      } else {
        setMaterials(prev => ({ ...prev, additionalResources: [...(prev.additionalResources || []), data] }));
      }
    } else {
      setMaterials(prev => ({ ...prev, additionalResources: [...(prev.additionalResources || []), data] }));
    }
  };

  const handleFileUpload = (field: keyof MaterialSection, file: File) => {
    const newFile: FileUpload = {
      id: Date.now().toString(),
      name: file.name,
      type: file.type,
      url: URL.createObjectURL(file)
    };

    const currentFiles = materials[field] as FileUpload[] || [];
    setMaterials({
      ...materials,
      [field]: [...currentFiles, newFile]
    });
  };

  const handleRemoveFile = (field: keyof MaterialSection, fileId: string) => {
    const currentFiles = materials[field] as FileUpload[] || [];
    setMaterials({
      ...materials,
      [field]: currentFiles.filter((f: FileUpload) => f.id !== fileId)
    });
  };

  const handleAddYoutubeVideo = () => {
    if (newYoutubeUrl.trim()) {
      setMaterials({
        ...materials,
        youtubeVideos: [...(materials.youtubeVideos || []), newYoutubeUrl]
      });
      setNewYoutubeUrl('');
    }
  };

  const handleRemoveYoutubeVideo = (index: number) => {
    const videos = materials.youtubeVideos || [];
    setMaterials({
      ...materials,
      youtubeVideos: videos.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = () => {
    // Handle form submission
    console.log('Product Data:', {
      name: productName,
      category: productCategory,
      shortDescription,
      longDescription,
      lifecycle: productLifecycle,
      materials
    });
    // After successful submission, go back
    onBack();
  };

  const tabs = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'access', label: 'Access & Entitlement' },
    { id: 'sales-marketing', label: 'Sales & Marketing' },
    { id: 'license', label: 'License & Pricing' },
    { id: 'knowledge', label: 'Knowledge Base' },
    { id: 'demo', label: 'Demo Account' },
    { id: 'tour', label: 'Product Tour' },
  ];

  const FileUploadSection = ({
    title,
    field,
    accept = "*/*",
    multiple = true
  }: {
    title: string;
    field: keyof MaterialSection;
    accept?: string;
    multiple?: boolean;
  }) => {
    const files = materials[field] as FileUpload[] || [];

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {title}
          </h3>
          <label className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${isDarkMode
            ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-neutral-700'
            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}>
            <Upload className="w-3.5 h-3.5" strokeWidth={1.5} />
            Upload
            <input
              type="file"
              accept={accept}
              multiple={multiple}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileUpload(field, file);
              }}
            />
          </label>
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((file) => (
              <div
                key={file.id}
                className={`flex items-center justify-between p-3 rounded-lg border ${isDarkMode
                  ? 'bg-neutral-800 border-neutral-700'
                  : 'bg-slate-50 border-slate-200'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <FileText className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    {file.name}
                  </span>
                </div>
                <button
                  onClick={() => handleRemoveFile(field, file.id)}
                  className={`p-1 rounded transition-colors ${isDarkMode
                    ? 'hover:bg-neutral-700 text-neutral-400'
                    : 'hover:bg-slate-200 text-slate-500'
                    }`}
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      {/* Add Category Dialog */}
      {isAddCategoryOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => {
              setIsAddCategoryOpen(false);
              setNewCategoryName('');
            }}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className={`w-full max-w-md rounded-xl border shadow-lg ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
              {/* Dialog Header */}
              <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Add New Category
                </h2>
              </div>

              {/* Dialog Content */}
              <div className="px-6 py-4">
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Category Name *
                </label>
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Enter category name"
                  autoFocus
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && newCategoryName.trim()) {
                      const categoryId = newCategoryName.toLowerCase().replace(/\s+/g, '-');
                      setCategories([...categories, { id: categoryId, label: newCategoryName, isBundled: newCategoryType === 'bundled' }]);
                      setProductCategory(categoryId as any);
                      setIsAddCategoryOpen(false);
                      setNewCategoryName('');
                    }
                  }}
                />
                <div className="mt-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <label className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Product Type
                    </label>
                    <div className="relative group">
                      <Info className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-400'}`} strokeWidth={1.5} />
                      <div className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-3 py-2 rounded-lg text-xs whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none z-10 shadow-lg ${isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-800 text-white'
                        }`}>
                        Bundled products require linking individual products to create a package
                        <div className={`absolute left-1/2 -translate-x-1/2 top-full w-2 h-2 rotate-45 -mt-1 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-800'
                          }`} />
                      </div>
                    </div>
                  </div>
                  <div className={`inline-flex items-center rounded-lg p-1 ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-100'
                    }`}>
                    <button
                      type="button"
                      onClick={() => setNewCategoryType('individual')}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${newCategoryType === 'individual'
                        ? isDarkMode
                          ? 'bg-white text-black shadow-sm'
                          : 'bg-white text-slate-900 shadow-sm'
                        : isDarkMode
                          ? 'text-neutral-400 hover:text-neutral-200'
                          : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                      Individual
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewCategoryType('bundled')}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${newCategoryType === 'bundled'
                        ? isDarkMode
                          ? 'bg-white text-black shadow-sm'
                          : 'bg-white text-slate-900 shadow-sm'
                        : isDarkMode
                          ? 'text-neutral-400 hover:text-neutral-200'
                          : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                      Bundled
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <label className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Available Regions *
                    </label>
                    <div className="relative group">
                      <Info className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-400'}`} strokeWidth={1.5} />
                      <div className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-3 py-2 rounded-lg text-xs whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none z-10 shadow-lg ${isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-800 text-white'
                        }`}>
                        Select regions where this category will be available
                        <div className={`absolute left-1/2 -translate-x-1/2 top-full w-2 h-2 rotate-45 -mt-1 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-800'
                          }`} />
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsRegionDropdownOpen(!isRegionDropdownOpen)}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm text-left flex items-center justify-between ${isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white'
                        : 'bg-white border-slate-200 text-slate-900'
                        } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                        }`}
                    >
                      <div className="flex-1 flex flex-wrap gap-1.5">
                        {selectedRegions.length === 0 ? (
                          <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-400'}>
                            Select regions...
                          </span>
                        ) : (
                          selectedRegions.map((region) => (
                            <span
                              key={region}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${isDarkMode
                                ? 'bg-neutral-800 text-neutral-200'
                                : 'bg-slate-100 text-slate-700'
                                }`}
                            >
                              {region}
                              <X
                                className="w-3 h-3 cursor-pointer hover:opacity-70"
                                strokeWidth={2}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedRegions(selectedRegions.filter(r => r !== region));
                                }}
                              />
                            </span>
                          ))
                        )}
                      </div>
                      <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${isRegionDropdownOpen ? 'rotate-180' : ''} ${isDarkMode ? 'text-neutral-400' : 'text-slate-400'
                        }`} strokeWidth={1.5} />
                    </button>

                    {isRegionDropdownOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-10"
                          onClick={() => setIsRegionDropdownOpen(false)}
                        />
                        <div className={`absolute top-full left-0 right-0 mt-1 rounded-lg border shadow-lg z-20 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                          }`}>
                          <div className="p-2 max-h-60 overflow-y-auto">
                            {['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East & Africa', 'Global'].map((region) => {
                              const isSelected = selectedRegions.includes(region);
                              return (
                                <label
                                  key={region}
                                  className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors ${isDarkMode
                                    ? 'hover:bg-neutral-900'
                                    : 'hover:bg-slate-50'
                                    }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => {
                                      if (isSelected) {
                                        setSelectedRegions(selectedRegions.filter(r => r !== region));
                                      } else {
                                        setSelectedRegions([...selectedRegions, region]);
                                      }
                                    }}
                                    className="w-4 h-4 rounded"
                                  />
                                  <span className={`text-sm flex-1 ${isSelected
                                    ? isDarkMode ? 'text-white font-medium' : 'text-slate-900 font-medium'
                                    : isDarkMode ? 'text-neutral-300' : 'text-slate-700'
                                    }`}>
                                    {region}
                                  </span>
                                  {isSelected && (
                                    <CheckCircle className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} strokeWidth={2} />
                                  )}
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  <div className={`mt-2 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    {selectedRegions.length === 0 ? 'Select at least one region' : `${selectedRegions.length} region${selectedRegions.length !== 1 ? 's' : ''} selected`}
                  </div>
                </div>
              </div>

              {/* Dialog Actions */}
              <div className={`px-6 py-4 border-t flex items-center justify-end gap-2 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                }`}>
                <button
                  onClick={() => {
                    setIsAddCategoryOpen(false);
                    setNewCategoryName('');
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isDarkMode
                    ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (newCategoryName.trim()) {
                      const categoryId = newCategoryName.toLowerCase().replace(/\s+/g, '-');
                      setCategories([...categories, { id: categoryId, label: newCategoryName, isBundled: newCategoryType === 'bundled' }]);
                      setProductCategory(categoryId as any);
                      setIsAddCategoryOpen(false);
                      setNewCategoryName('');
                    }
                  }}
                  disabled={!newCategoryName.trim()}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${!newCategoryName.trim()
                    ? isDarkMode
                      ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                    }`}
                >
                  Add Category
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Add New Product
            </h1>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Create a new product with all necessary materials and documentation
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 relative">
            <button
              onClick={onBack}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${isDarkMode
                ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-neutral-700'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                }`}
            >
              Cancel
            </button>
            <button
              onClick={() => {
                setProductLifecycle('draft');
                handleSubmit();
              }}
              disabled={!productName.trim()}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${!productName.trim()
                ? isDarkMode
                  ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : isDarkMode
                  ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-neutral-700'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                }`}
            >
              Save as Draft
            </button>
            <button
              onClick={() => setShowPublishMenu(!showPublishMenu)}
              disabled={!productName.trim()}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${!productName.trim()
                ? isDarkMode
                  ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : isDarkMode
                  ? 'bg-white text-black hover:bg-neutral-200'
                  : 'bg-black text-white hover:bg-gray-800'
                }`}
            >
              Publish
            </button>

            {/* Publish Dropdown Menu */}
            {showPublishMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowPublishMenu(false)}
                />
                <div className={`absolute top-full right-0 mt-2 w-64 rounded-lg border shadow-lg z-50 overflow-hidden ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                  <button
                    onClick={() => {
                      setProductLifecycle('internal');
                      setShowPublishMenu(false);
                      handleSubmit();
                    }}
                    className={`w-full px-4 py-3 text-left text-sm transition-colors border-b ${isDarkMode
                      ? 'hover:bg-neutral-700 border-neutral-700'
                      : 'hover:bg-slate-50 border-slate-200'
                      }`}
                  >
                    <div className={`font-medium mb-0.5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Internal Only
                    </div>
                    <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                      Visible to internal teams
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      setProductLifecycle('partner');
                      setShowPublishMenu(false);
                      handleSubmit();
                    }}
                    className={`w-full px-4 py-3 text-left text-sm transition-colors border-b ${isDarkMode
                      ? 'hover:bg-neutral-700 border-neutral-700'
                      : 'hover:bg-slate-50 border-slate-200'
                      }`}
                  >
                    <div className={`font-medium mb-0.5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Partner Enabled
                    </div>
                    <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                      Available to selected partners
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      setProductLifecycle('live');
                      setShowPublishMenu(false);
                      handleSubmit();
                    }}
                    className={`w-full px-4 py-3 text-left text-sm transition-colors ${isDarkMode
                      ? 'hover:bg-neutral-700'
                      : 'hover:bg-slate-50'
                      }`}
                  >
                    <div className={`font-medium mb-0.5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Customer Live
                    </div>
                    <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                      Approved for customer-facing use
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className={`mb-6 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'} overflow-x-auto`}>
          <div className="flex items-center gap-1 min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === tab.id
                  ? isDarkMode
                    ? 'text-white'
                    : 'text-slate-900'
                  : isDarkMode
                    ? 'text-neutral-500 hover:text-neutral-300'
                    : 'text-slate-500 hover:text-slate-700'
                  }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className={`rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          } p-6`}>

          {/* Basic Information Tab */}
          {activeTab === 'basic' && (
            <div className="space-y-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Product Name *
                </label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="Enter product name"
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                />
              </div>

              {/* Product Logo Upload */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Product Logo
                </label>
                <div className="flex items-start gap-4">
                  {/* Logo Preview */}
                  <div className={`w-24 h-24 rounded-lg flex items-center justify-center border-2 border-dashed ${isDarkMode ? 'border-neutral-700 bg-neutral-900' : 'border-slate-300 bg-slate-50'
                    }`}>
                    {productLogo && productLogo.url ? (
                      <img
                        src={productLogo.url}
                        alt="Product logo"
                        className="w-full h-full object-contain rounded-lg p-2"
                      />
                    ) : (
                      <Image className={`w-8 h-8 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`} strokeWidth={1.5} />
                    )}
                  </div>

                  {/* Upload Button and Info */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <label className={`cursor-pointer px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${isDarkMode
                        ? 'bg-neutral-700 text-white hover:bg-neutral-600 border border-neutral-600'
                        : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                        }`}>
                        <Upload className="w-4 h-4" strokeWidth={1.5} />
                        {productLogo ? 'Change Logo' : 'Upload Logo'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const newLogo: FileUpload = {
                                id: Date.now().toString(),
                                name: file.name,
                                type: file.type,
                                url: URL.createObjectURL(file)
                              };
                              setProductLogo(newLogo);
                            }
                          }}
                        />
                      </label>

                      {productLogo && (
                        <button
                          onClick={() => setProductLogo(null)}
                          className={`p-2 rounded-lg transition-colors ${isDarkMode
                            ? 'hover:bg-neutral-700 text-neutral-400'
                            : 'hover:bg-slate-100 text-slate-500'
                            }`}
                        >
                          <X className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      )}
                    </div>

                    <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      Recommended: Square image (PNG, JPG, SVG) • Max 2MB
                    </p>

                    {productLogo && (
                      <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        {productLogo.name}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Category *
                </label>
                <div className="flex items-center gap-2">
                  <select
                    value={productCategory}
                    onChange={(e) => setProductCategory(e.target.value as any)}
                    className={`flex-1 px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                      ? 'bg-neutral-900 border-neutral-700 text-white'
                      : 'bg-white border-slate-200 text-slate-900'
                      } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                      }`}
                  >
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>{category.label}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => setIsAddCategoryOpen(true)}
                    className={`p-2.5 rounded-lg transition-colors flex items-center justify-center ${isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600 border border-neutral-600'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                      }`}
                    title="Add new category"
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Short Description
                </label>
                <textarea
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Enter a brief description of the product"
                  rows={2}
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm resize-none ${isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Long Description
                </label>
                <textarea
                  value={longDescription}
                  onChange={(e) => setLongDescription(e.target.value)}
                  placeholder="Enter a detailed description of the product"
                  rows={4}
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm resize-none ${isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Product Page URL
                </label>
                <input
                  type="url"
                  value={productPageUrl}
                  onChange={(e) => setProductPageUrl(e.target.value)}
                  placeholder="https://example.com/product"
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                />
              </div>

              {/* Date Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DatePicker
                  value={plannedLaunchDate}
                  onChange={(date) => setPlannedLaunchDate(date)}
                  isDarkMode={isDarkMode}
                  label="Planned Launch Date"
                  placeholder="Select launch date"
                />

                <DatePicker
                  value={availabilityDate}
                  onChange={(date) => setAvailabilityDate(date)}
                  isDarkMode={isDarkMode}
                  label="Availability Date"
                  placeholder="Select availability date"
                />
              </div>

              {/* Admin Reference Fields - Divider */}
              <div className={`border-t pt-6 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                <div className={`mb-4 p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                  <p className={`text-xs font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Admin Reference Only (not visible to partners)
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Product Version
                    </label>
                    <input
                      type="text"
                      value={productVersion}
                      onChange={(e) => setProductVersion(e.target.value)}
                      placeholder="e.g., 2.5.0"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                        }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Product Owner
                    </label>
                    <input
                      type="text"
                      value={productOwner}
                      onChange={(e) => setProductOwner(e.target.value)}
                      placeholder="e.g., John Doe"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                        }`}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Support Contact
                    </label>
                    <input
                      type="email"
                      value={supportContact}
                      onChange={(e) => setSupportContact(e.target.value)}
                      placeholder="support@example.com"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                        }`}
                    />
                  </div>
                </div>
              </div>

              {/* Lifecycle & Approval Workflow */}
              <LifecycleSelector
                isDarkMode={isDarkMode}
                selectedStage={initialLifecycleStage}
                onStageChange={setInitialLifecycleStage}
                requiresApproval={requiresApproval}
                onRequiresApprovalChange={setRequiresApproval}
                approvers={approvers}
                onApproversChange={setApprovers}
                notifyOnPublish={notifyOnPublish}
                onNotifyOnPublishChange={setNotifyOnPublish}
              />

              {/* Linked Products - Only show for bundled categories */}
              {categories.find(c => c.id === productCategory)?.isBundled && (
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Linked Products {categories.find(c => c.id === productCategory)?.isBundled && '*'}
                  </label>
                  <p className={`text-xs mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                    Select individual products from different categories to include in this bundle
                  </p>

                  {/* Selected Products Summary */}
                  {linkedProducts.length > 0 && (
                    <div className={`mb-4 p-4 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                      }`}>
                      <div className="flex items-center justify-between mb-3">
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          Selected Products ({linkedProducts.length})
                        </div>
                        <button
                          onClick={() => setLinkedProducts([])}
                          className={`text-xs font-medium transition-colors ${isDarkMode
                            ? 'text-neutral-400 hover:text-white'
                            : 'text-slate-500 hover:text-slate-900'
                            }`}
                        >
                          Clear All
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {linkedProducts.map((productId) => {
                          const product = existingProducts.find(p => p.id === productId);
                          if (!product) return null;
                          const category = categories.find(c => c.id === product.category);

                          return (
                            <div
                              key={productId}
                              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm ${isDarkMode
                                ? 'bg-neutral-800 border-neutral-600 text-white'
                                : 'bg-white border-slate-300 text-slate-900'
                                }`}
                            >
                              <LinkIcon className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                              <span className="font-medium">{product.name}</span>
                              <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                • {category?.label}
                              </span>
                              <button
                                onClick={() => setLinkedProducts(linkedProducts.filter(id => id !== productId))}
                                className={`ml-1 p-0.5 rounded transition-colors ${isDarkMode
                                  ? 'hover:bg-neutral-700 text-neutral-400 hover:text-white'
                                  : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
                                  }`}
                              >
                                <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Category Tabs */}
                  <div className={`mb-3 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'} overflow-x-auto`}>
                    <div className="flex items-center gap-1 min-w-max">
                      {categories.filter(cat => !cat.isBundled).map((category) => {
                        const categoryProductCount = existingProducts.filter(p => p.category === category.id).length;
                        const selectedCount = linkedProducts.filter(id =>
                          existingProducts.find(p => p.id === id)?.category === category.id
                        ).length;

                        return (
                          <button
                            key={category.id}
                            onClick={() => setLinkedProductsTab(category.id)}
                            className={`px-4 py-2.5 text-sm font-medium transition-colors relative whitespace-nowrap flex items-center gap-2 ${linkedProductsTab === category.id
                              ? isDarkMode
                                ? 'text-white'
                                : 'text-slate-900'
                              : isDarkMode
                                ? 'text-neutral-500 hover:text-neutral-300'
                                : 'text-slate-500 hover:text-slate-700'
                              }`}
                          >
                            {category.label}
                            {categoryProductCount > 0 && (
                              <span className={`text-xs px-1.5 py-0.5 rounded-full ${linkedProductsTab === category.id
                                ? isDarkMode
                                  ? 'bg-white text-black'
                                  : 'bg-black text-white'
                                : isDarkMode
                                  ? 'bg-neutral-700 text-neutral-400'
                                  : 'bg-slate-200 text-slate-600'
                                }`}>
                                {selectedCount > 0 ? `${selectedCount}/${categoryProductCount}` : categoryProductCount}
                              </span>
                            )}
                            {linkedProductsTab === category.id && (
                              <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Product List */}
                  <div className={`rounded-lg border ${isDarkMode ? 'border-neutral-700 bg-neutral-900' : 'border-slate-200 bg-white'
                    } max-h-64 overflow-y-auto`}>
                    {existingProducts.filter(p => p.category === linkedProductsTab).length === 0 ? (
                      <div className={`px-4 py-8 text-center text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                        }`}>
                        No products available in this category
                      </div>
                    ) : (
                      existingProducts
                        .filter(p => p.category === linkedProductsTab)
                        .map((product) => (
                          <label
                            key={product.id}
                            className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors border-b last:border-b-0 ${isDarkMode
                              ? 'border-neutral-700 hover:bg-neutral-800'
                              : 'border-slate-200 hover:bg-slate-50'
                              }`}
                          >
                            <input
                              type="checkbox"
                              checked={linkedProducts.includes(product.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setLinkedProducts([...linkedProducts, product.id]);
                                } else {
                                  setLinkedProducts(linkedProducts.filter(id => id !== product.id));
                                }
                              }}
                              className={`w-4 h-4 rounded border ${isDarkMode
                                ? 'border-neutral-600 bg-neutral-800'
                                : 'border-slate-300 bg-white'
                                }`}
                            />
                            <div className="flex-1">
                              <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                {product.name}
                              </div>
                              <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                                {product.description}
                              </div>
                            </div>
                            <LinkIcon className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                          </label>
                        ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Sales & Marketing Tab */}
          {activeTab === 'sales-marketing' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Sales & Marketing Materials
                  </h3>
                  <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Upload brochures, presentations, banners, and social media content
                  </p>
                </div>
                <button
                  onClick={() => {
                    setAddResourceTab('sales-marketing');
                    setIsAddResourceOpen(true);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${isDarkMode
                    ? 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20'
                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                    }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={2} />
                  Add Resource
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <FileUploadSection title="Brochures" field="brochure" />
                </div>
                <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <FileUploadSection title="Presentations" field="presentation" />
                </div>
                <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <FileUploadSection title="Banners" field="banners" accept="image/*" />
                </div>
                <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <FileUploadSection title="Product Catalog" field="catalog" />
                </div>
              </div>

              {/* Dynamic Added Resources */}
              {(materials.additionalResources || []).filter(r => r.category === 'social' || ['sales', 'marketing', 'brochure', 'banner', 'infographic'].includes(r.category)).length > 0 && (
                <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <h4 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Additional Sales & Marketing Materials
                  </h4>
                  <div className="space-y-2">
                    {(materials.additionalResources || []).filter(r => r.category === 'social' || ['sales', 'marketing', 'brochure', 'banner', 'infographic'].includes(r.category)).map((resource) => (
                      <div key={resource.id} className={`flex items-center justify-between p-3 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="flex items-center gap-3">
                          {resource.type === 'file' ? (
                            <FileText className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                          ) : (
                            <LinkIcon className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                          )}
                          <div>
                            <span className={`text-sm font-medium block ${isDarkMode ? 'text-neutral-200' : 'text-slate-800'}`}>
                              {resource.title}
                            </span>
                            <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              {resource.category} • {resource.type === 'file' ? 'File' : 'URL'}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => setMaterials(prev => ({ ...prev, additionalResources: (prev.additionalResources || []).filter(r => r.id !== resource.id) }))}
                          className={`p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-200 text-slate-500'}`}
                        >
                          <X className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* License & Pricing Tab */}
          {activeTab === 'license' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    License & Pricing Materials
                  </h3>
                  <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Upload pricing guides, license terms, and related documents
                  </p>
                </div>
                <button
                  onClick={() => {
                    setAddResourceTab('license');
                    setIsAddResourceOpen(true);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${isDarkMode
                    ? 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20'
                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                    }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={2} />
                  Add Resource
                </button>
              </div>

              <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                <FileUploadSection title="Pricing & License Documents" field="licensePricing" />
              </div>

              {/* Dynamic Added Resources */}
              {(materials.additionalResources || []).filter(r => r.category === 'pricing' || r.category === 'license').length > 0 && (
                <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <h4 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Additional Licensing Materials
                  </h4>
                  <div className="space-y-2">
                    {(materials.additionalResources || []).filter(r => r.category === 'pricing' || r.category === 'license').map((resource) => (
                      <div key={resource.id} className={`flex items-center justify-between p-3 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="flex items-center gap-3">
                          {resource.type === 'file' ? (
                            <FileText className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                          ) : (
                            <LinkIcon className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                          )}
                          <div>
                            <span className={`text-sm font-medium block ${isDarkMode ? 'text-neutral-200' : 'text-slate-800'}`}>
                              {resource.title}
                            </span>
                            <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              {resource.category} • {resource.type === 'file' ? 'File' : 'URL'}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => setMaterials(prev => ({ ...prev, additionalResources: (prev.additionalResources || []).filter(r => r.id !== resource.id) }))}
                          className={`p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-200 text-slate-500'}`}
                        >
                          <X className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Knowledge Base Tab */}
          {activeTab === 'knowledge' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Knowledge Base Materials
                  </h3>
                  <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Add FAQs, help center links, tutorials, and documentation
                  </p>
                </div>
                <button
                  onClick={() => {
                    setAddResourceTab('knowledge');
                    setIsAddResourceOpen(true);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${isDarkMode
                    ? 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20'
                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                    }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={2} />
                  Add Resource
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`p-5 rounded-xl border space-y-4 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <h4 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Help Center Link
                  </h4>
                  <input
                    type="url"
                    value={materials.helpCenter}
                    onChange={(e) => setMaterials({ ...materials, helpCenter: e.target.value })}
                    placeholder="https://help.example.com"
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                      ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'}`}
                  />
                </div>
                <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <FileUploadSection title="FAQ Documents" field="faq" />
                </div>
              </div>

              <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                <h4 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  YouTube Tutorials
                </h4>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={newYoutubeUrl}
                    onChange={(e) => setNewYoutubeUrl(e.target.value)}
                    placeholder="https://youtube.com/watch?v=..."
                    className={`flex-1 px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                      ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'}`}
                  />
                  <button
                    onClick={handleAddYoutubeVideo}
                    disabled={!newYoutubeUrl.trim()}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${!newYoutubeUrl.trim()
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500'
                        : 'bg-slate-100 text-slate-400'
                      : isDarkMode
                        ? 'bg-white text-black hover:bg-neutral-200'
                        : 'bg-black text-white hover:bg-gray-800'
                      }`}
                  >
                    Add Video
                  </button>
                </div>
                {materials.youtubeVideos && materials.youtubeVideos.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {materials.youtubeVideos.map((url, index) => (
                      <div key={index} className={`flex items-center justify-between p-3 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="flex items-center gap-3 overflow-hidden">
                          <Video className={`w-4 h-4 flex-shrink-0 ${isDarkMode ? 'text-red-400' : 'text-red-500'}`} strokeWidth={1.5} />
                          <span className={`text-sm truncate ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {url}
                          </span>
                        </div>
                        <button
                          onClick={() => handleRemoveYoutubeVideo(index)}
                          className={`p-1 rounded flex-shrink-0 transition-colors ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-200 text-slate-500'}`}
                        >
                          <X className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Dynamic Added Resources */}
              {(materials.additionalResources || []).filter(r => r.category === 'tutorial' || r.category === 'documentation' || (!['social', 'sales', 'marketing', 'brochure', 'banner', 'infographic', 'pricing', 'license'].includes(r.category))).length > 0 && (
                <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <h4 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Additional Knowledge Base Materials
                  </h4>
                  <div className="space-y-2">
                    {(materials.additionalResources || []).filter(r => r.category === 'tutorial' || r.category === 'documentation' || (!['social', 'sales', 'marketing', 'brochure', 'banner', 'infographic', 'pricing', 'license'].includes(r.category))).map((resource) => (
                      <div key={resource.id} className={`flex items-center justify-between p-3 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="flex items-center gap-3">
                          {resource.type === 'file' ? (
                            <FileText className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                          ) : (
                            <LinkIcon className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                          )}
                          <div>
                            <span className={`text-sm font-medium block ${isDarkMode ? 'text-neutral-200' : 'text-slate-800'}`}>
                              {resource.title}
                            </span>
                            <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              {resource.category} • {resource.type === 'file' ? 'File' : 'URL'}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => setMaterials(prev => ({ ...prev, additionalResources: (prev.additionalResources || []).filter(r => r.id !== resource.id) }))}
                          className={`p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-200 text-slate-500'}`}
                        >
                          <X className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Access & Entitlement Tab */}
          {activeTab === 'access' && (
            <div className="space-y-6">
              {/* Access Restriction Toggle */}
              <div className={`p-5 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                }`}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className={`text-sm font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Enable Access Restrictions
                    </h3>
                    <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Control which partners can view and access this product based on tier, region, and role
                    </p>
                  </div>
                  <button
                    onClick={() => setAccessRestrictionEnabled(!accessRestrictionEnabled)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${accessRestrictionEnabled
                      ? 'bg-green-500'
                      : isDarkMode ? 'bg-neutral-700' : 'bg-slate-300'
                      }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${accessRestrictionEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                    />
                  </button>
                </div>
                {accessRestrictionEnabled && (
                  <div className={`text-xs px-3 py-2 rounded-lg ${isDarkMode ? 'bg-orange-500/10 text-orange-400' : 'bg-orange-50 text-orange-600'
                    }`}>
                    ⚠️ Partners not matching the criteria below will not see this product
                  </div>
                )}
              </div>

              {/* Partner Tier Selection */}
              <div>
                <label className={`block text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Allowed Partner Tiers
                </label>
                <p className={`text-xs mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Select which partner tiers can access this product
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['Premium', 'Standard', 'Basic', 'Trial'].map((tier) => {
                    const isSelected = allowedPartnerTiers.includes(tier);
                    return (
                      <button
                        key={tier}
                        onClick={() => {
                          if (isSelected) {
                            setAllowedPartnerTiers(allowedPartnerTiers.filter(t => t !== tier));
                          } else {
                            setAllowedPartnerTiers([...allowedPartnerTiers, tier]);
                          }
                        }}
                        disabled={!accessRestrictionEnabled}
                        className={`p-4 rounded-lg border text-left transition-all ${!accessRestrictionEnabled
                          ? isDarkMode
                            ? 'bg-neutral-800 border-neutral-700 opacity-50 cursor-not-allowed'
                            : 'bg-slate-100 border-slate-200 opacity-50 cursor-not-allowed'
                          : isSelected
                            ? isDarkMode
                              ? 'bg-white text-black border-white'
                              : 'bg-black text-white border-black'
                            : isDarkMode
                              ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                      >
                        <div className={`text-sm font-medium mb-1 ${!accessRestrictionEnabled
                          ? isDarkMode ? 'text-neutral-600' : 'text-slate-400'
                          : isSelected
                            ? isDarkMode ? 'text-black' : 'text-white'
                            : isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}>
                          {tier}
                        </div>
                        <div className={`text-xs ${!accessRestrictionEnabled
                          ? isDarkMode ? 'text-neutral-600' : 'text-slate-400'
                          : isSelected
                            ? isDarkMode ? 'text-black/60' : 'text-white/70'
                            : isDarkMode ? 'text-neutral-400' : 'text-slate-500'
                          }`}>
                          {isSelected ? '✓ Allowed' : 'Not allowed'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Region Selection */}
              <div>
                <label className={`block text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Allowed Regions
                </label>
                <p className={`text-xs mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Select which geographic regions can access this product
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East & Africa'].map((region) => {
                    const isSelected = allowedRegions.includes(region);
                    return (
                      <button
                        key={region}
                        onClick={() => {
                          if (isSelected) {
                            setAllowedRegions(allowedRegions.filter(r => r !== region));
                          } else {
                            setAllowedRegions([...allowedRegions, region]);
                          }
                        }}
                        disabled={!accessRestrictionEnabled}
                        className={`p-3 rounded-lg border text-left transition-all ${!accessRestrictionEnabled
                          ? isDarkMode
                            ? 'bg-neutral-800 border-neutral-700 opacity-50 cursor-not-allowed'
                            : 'bg-slate-100 border-slate-200 opacity-50 cursor-not-allowed'
                          : isSelected
                            ? isDarkMode
                              ? 'bg-white text-black border-white'
                              : 'bg-black text-white border-black'
                            : isDarkMode
                              ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                      >
                        <div className={`text-sm font-medium ${!accessRestrictionEnabled
                          ? isDarkMode ? 'text-neutral-600' : 'text-slate-400'
                          : isSelected
                            ? isDarkMode ? 'text-black' : 'text-white'
                            : isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}>
                          {region}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Role Selection */}
              <div>
                <label className={`block text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Allowed Partner Roles
                </label>
                <p className={`text-xs mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Select which partner roles can access this product
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['Partner', 'Reseller', 'Distributor', 'System Integrator'].map((role) => {
                    const isSelected = allowedRoles.includes(role);
                    return (
                      <button
                        key={role}
                        onClick={() => {
                          if (isSelected) {
                            setAllowedRoles(allowedRoles.filter(r => r !== role));
                          } else {
                            setAllowedRoles([...allowedRoles, role]);
                          }
                        }}
                        disabled={!accessRestrictionEnabled}
                        className={`p-3 rounded-lg border text-left transition-all ${!accessRestrictionEnabled
                          ? isDarkMode
                            ? 'bg-neutral-800 border-neutral-700 opacity-50 cursor-not-allowed'
                            : 'bg-slate-100 border-slate-200 opacity-50 cursor-not-allowed'
                          : isSelected
                            ? isDarkMode
                              ? 'bg-white text-black border-white'
                              : 'bg-black text-white border-black'
                            : isDarkMode
                              ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                      >
                        <div className={`text-sm font-medium ${!accessRestrictionEnabled
                          ? isDarkMode ? 'text-neutral-600' : 'text-slate-400'
                          : isSelected
                            ? isDarkMode ? 'text-black' : 'text-white'
                            : isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}>
                          {role}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Summary */}
              {accessRestrictionEnabled && (
                <div className={`p-5 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                  }`}>
                  <h3 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Access Summary
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className={isDarkMode ? 'text-neutral-300' : 'text-slate-700'}>
                      • <strong>{allowedPartnerTiers.length}</strong> partner tier(s) allowed
                    </div>
                    <div className={isDarkMode ? 'text-neutral-300' : 'text-slate-700'}>
                      • <strong>{allowedRegions.length}</strong> region(s) allowed
                    </div>
                    <div className={isDarkMode ? 'text-neutral-300' : 'text-slate-700'}>
                      • <strong>{allowedRoles.length}</strong> role(s) allowed
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Demo Account Tab */}
          {activeTab === 'demo' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Demo Account Information
                </h3>
                <textarea
                  value={materials.demoAccountInfo}
                  onChange={(e) => setMaterials({ ...materials, demoAccountInfo: e.target.value })}
                  placeholder="Enter demo account credentials, access instructions, or any relevant information..."
                  rows={6}
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm resize-none ${isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                />
              </div>
            </div>
          )}

          {/* Product Tour Tab */}
          {activeTab === 'tour' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Product Tour URL
                </h3>
                <input
                  type="url"
                  value={materials.productTourUrl}
                  onChange={(e) => setMaterials({ ...materials, productTourUrl: e.target.value })}
                  placeholder="https://tour.example.com"
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    } focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                />
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Add Resource Modal */}
      <AddResourceModal
        isOpen={isAddResourceOpen}
        onClose={() => setIsAddResourceOpen(false)}
        onAdd={handleAddResource}
        productTitle={productName}
        defaultTab={addResourceTab}
        isDarkMode={isDarkMode}
      />
    </div>
  );
}