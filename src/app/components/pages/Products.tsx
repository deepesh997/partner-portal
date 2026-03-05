// Products page - Updated to use ReleaseNotes component
import { useState, useRef, useEffect } from 'react';
import { Package, Grid3x3, List, Search, Filter, Download, Plus, X, MoreVertical, Eye, Edit, Activity, BarChart3, MessageSquare, HelpCircle, Bell, BellOff, Share2, Upload, FileText, Image as ImageIcon, Video, BookOpen, History, Users, Play, Circle } from 'lucide-react';
import { ProductDetail } from './ProductDetail';
import { AddProduct } from './AddProduct';
import { ProductAnalytics } from './ProductAnalytics';
import { DemoRequests } from './DemoRequests';
import { ViewFeedback } from './ViewFeedback';
import { ReleaseNotes } from './ReleaseNotes';
import { ActivityLog } from './ActivityLog';
import { DatePicker } from '../DatePicker';
import { AddResourceModal, ResourceData } from '../common/AddResourceModal';

interface ProductsProps {
  isDarkMode: boolean;
}

interface ProductCard {
  id: string;
  title: string;
  description?: string;
  icon?: any;
  keyFeatures?: string[];
  shortDescription?: string;
  logo?: string;
  productPageUrl?: string;
  lifecycle?: 'draft' | 'internal' | 'partner-enabled' | 'customer-live' | 'deprecated' | 'retired';
  linkedProducts?: Array<{
    id: string;
    name: string;
    logo?: string;
  }>;
}

interface FilterOption {
  id: string;
  label: string;
  value: string;
}

interface AdvancedFilter {
  id: string;
  where: string;
  whereLabel: string;
  what: string;
  whatLabel: string;
}

interface FilterDimension {
  id: string;
  label: string;
  values: Array<{ id: string; label: string; }>;
}

export function Products({ isDarkMode }: ProductsProps) {
  const [activeTab, setActiveTab] = useState<'suites' | 'solutions' | 'utility' | 'special'>('suites');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<AdvancedFilter[]>([]);
  const [selectedWhere, setSelectedWhere] = useState<FilterDimension | null>(null);
  const [showWhereDropdown, setShowWhereDropdown] = useState(false);
  const [showWhatDropdown, setShowWhatDropdown] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductCard | null>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [activeAdminPage, setActiveAdminPage] = useState<'analytics' | 'demoRequests' | 'feedback' | 'releaseNotes' | 'activityLog' | null>(null);
  const [adminPageProduct, setAdminPageProduct] = useState<ProductCard | null>(null);
  const [infoPopoverId, setInfoPopoverId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [watchedProducts, setWatchedProducts] = useState<string[]>([]);
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const [shareProduct, setShareProduct] = useState<ProductCard | null>(null);
  const [selectedShareItems, setSelectedShareItems] = useState<string[]>([]);
  const [prospectEmail, setProspectEmail] = useState('');
  const [prospectName, setProspectName] = useState('');
  const [shareMessage, setShareMessage] = useState('');
  const [isFeedbackDialogOpen, setIsFeedbackDialogOpen] = useState(false);
  const [feedbackProduct, setFeedbackProduct] = useState<ProductCard | null>(null);
  const [feedbackType, setFeedbackType] = useState<'general' | 'feature' | 'issue' | 'suggestion'>('general');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [uploadProduct, setUploadProduct] = useState<ProductCard | null>(null);
  const [uploadType, setUploadType] = useState<'sales' | 'marketing' | 'knowledge' | 'demo'>('sales');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadDescription, setUploadDescription] = useState('');
  const [uploadCategory, setUploadCategory] = useState('');
  const [isRequestDemoOpen, setIsRequestDemoOpen] = useState(false);
  const [demoProduct, setDemoProduct] = useState<ProductCard | null>(null);
  const [demoPurpose, setDemoPurpose] = useState('');
  const [demoAudience, setDemoAudience] = useState('');
  const [demoPreferredDate, setDemoPreferredDate] = useState('');
  const [isRequestSupportOpen, setIsRequestSupportOpen] = useState(false);
  const [supportProduct, setSupportProduct] = useState<ProductCard | null>(null);
  const [supportType, setSupportType] = useState<'technical' | 'sales' | 'general'>('general');
  const [supportMessage, setSupportMessage] = useState('');
  const [editProduct, setEditProduct] = useState<ProductCard | null>(null);
  const [menuPosition, setMenuPosition] = useState<'bottom' | 'top'>('bottom');
  const [submenuPosition, setSubmenuPosition] = useState<'bottom' | 'top'>('bottom');
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };

    if (openMenuId) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [openMenuId]);

  // Smart menu positioning - detect if menu should open upward
  useEffect(() => {
    if (openMenuId && menuButtonRef.current[openMenuId]) {
      const button = menuButtonRef.current[openMenuId];
      if (button) {
        const rect = button.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const spaceBelow = viewportHeight - rect.bottom;
        const spaceAbove = rect.top;

        // Menu needs ~500px for main dropdown with all options
        const menuHeight = 500;
        const submenuHeight = 280;

        // If not enough space below, open upward
        const shouldOpenUp = spaceBelow < menuHeight && spaceAbove > spaceBelow;
        const shouldSubmenuOpenUp = spaceBelow < submenuHeight && spaceAbove > spaceBelow;

        setMenuPosition(shouldOpenUp ? 'top' : 'bottom');
        setSubmenuPosition(shouldSubmenuOpenUp ? 'top' : 'bottom');
      }
    }
  }, [openMenuId]);

  // Filter Dimensions (WHERE options)
  const filterDimensions: FilterDimension[] = [
    {
      id: 'lifecycle',
      label: 'Lifecycle Stage',
      values: [
        { id: 'draft', label: 'Draft' },
        { id: 'internal', label: 'Internal Only' },
        { id: 'partner-enabled', label: 'Partner Enabled' },
        { id: 'customer-live', label: 'Customer Live' },
        { id: 'deprecated', label: 'Deprecated' },
        { id: 'retired', label: 'Retired' },
      ]
    },
    {
      id: 'productType',
      label: 'Product Type',
      values: [
        { id: 'suites', label: 'Suites' },
        { id: 'solutions', label: 'Solutions' },
        { id: 'utility', label: 'Utility' },
        { id: 'special', label: 'Special Solution' },
      ]
    },
    {
      id: 'status',
      label: 'Status',
      values: [
        { id: 'active', label: 'Active' },
        { id: 'inactive', label: 'Inactive' },
      ]
    },
    {
      id: 'watching',
      label: 'Watching Status',
      values: [
        { id: 'watched', label: 'Watched' },
        { id: 'not-watched', label: 'Not Watched' },
      ]
    },
    {
      id: 'linkedProducts',
      label: 'Product Bundles',
      values: [
        { id: 'has-linked', label: 'Has Linked Products' },
        { id: 'no-linked', label: 'No Linked Products' },
      ]
    },
  ];

  const handleSelectWhere = (dimension: FilterDimension) => {
    setSelectedWhere(dimension);
    setShowWhereDropdown(false);
    setShowWhatDropdown(true);
  };

  const handleSelectWhat = (value: { id: string; label: string; }) => {
    if (selectedWhere) {
      const newFilter: AdvancedFilter = {
        id: `${selectedWhere.id}-${value.id}-${Date.now()}`,
        where: selectedWhere.id,
        whereLabel: selectedWhere.label,
        what: value.id,
        whatLabel: value.label,
      };
      setAppliedFilters([...appliedFilters, newFilter]);
      setShowWhatDropdown(false);
      setSelectedWhere(null);
      setIsFilterOpen(false);
    }
  };

  const handleRemoveFilter = (filterId: string) => {
    setAppliedFilters(appliedFilters.filter(f => f.id !== filterId));
  };

  const handleClearAllFilters = () => {
    setAppliedFilters([]);
  };

  const handleOpenFilterPanel = () => {
    setIsFilterOpen(true);
    setShowWhereDropdown(true);
    setShowWhatDropdown(false);
    setSelectedWhere(null);
  };

  const handleCloseFilterPanel = () => {
    setIsFilterOpen(false);
    setShowWhereDropdown(false);
    setShowWhatDropdown(false);
    setSelectedWhere(null);
  };

  // Get category label based on active tab
  const getCategoryLabel = () => {
    switch (activeTab) {
      case 'suites':
        return 'Suite';
      case 'solutions':
        return 'Solution';
      case 'utility':
        return 'Utility';
      case 'special':
        return 'Special Solution';
      default:
        return 'Product';
    }
  };

  // Get lifecycle badge config
  const getLifecycleBadge = (lifecycle?: string) => {
    if (!lifecycle) return null;

    switch (lifecycle) {
      case 'draft':
        return { label: 'Draft', dotColor: '#6b7280' };
      case 'internal':
        return { label: 'Internal Only', dotColor: '#3b82f6' };
      case 'partner-enabled':
        return { label: 'Partner Enabled', dotColor: '#8b5cf6' };
      case 'customer-live':
        return { label: 'Customer Live', dotColor: '#10b981' };
      case 'deprecated':
        return { label: 'Deprecated', dotColor: '#f59e0b' };
      case 'retired':
        return { label: 'Retired', dotColor: '#ef4444' };
      default:
        return null;
    }
  };

  const suites: ProductCard[] = [
    {
      id: 'oil-gas',
      title: 'Oil & Gas Downs Stream',
      description: 'Comprehensive solution for downstream oil and gas operations',
      shortDescription: 'Complete downstream oil & gas management',
      lifecycle: 'customer-live',
      keyFeatures: [
        'Terminal & depot management',
        'Inventory & tank monitoring',
        'Distribution & logistics tracking',
        'Compliance & regulatory reporting'
      ],
      productPageUrl: 'https://example.com/products/oil-gas-downstream',
      linkedProducts: [
        { id: 'sales-distribution', name: 'Sales & Distribution [Oil & Gas]' },
        { id: 'fluid-terminal', name: 'Fluid Terminal Management' },
        { id: 'smart-station', name: 'Smart Station' },
        { id: 'inventory', name: 'Inventory & Warehouse' }
      ]
    },
    {
      id: 'manufacturing',
      title: 'Manufacturing Suite',
      description: 'End-to-end manufacturing management solution',
      shortDescription: 'Full manufacturing lifecycle control',
      lifecycle: 'partner-enabled',
      keyFeatures: [
        'Production planning & scheduling',
        'Quality control & assurance',
        'Inventory & materials management',
        'Real-time shop floor tracking'
      ],
      linkedProducts: [
        { id: 'production', name: 'Production' },
        { id: 'inventory', name: 'Inventory & Warehouse' },
        { id: 'procurement', name: 'Procurement' },
        { id: 'maintenance', name: 'Maintenance & Service' }
      ]
    },
    {
      id: 'business',
      title: 'Business Suite',
      description: 'Complete business management platform',
      shortDescription: 'All-in-one business operations',
      lifecycle: 'internal',
      keyFeatures: [
        'Financial accounting & reporting',
        'CRM & sales management',
        'HR & payroll processing',
        'Project & task management'
      ],
      linkedProducts: [
        { id: 'financial', name: 'Financial Accounting' },
        { id: 'hr', name: 'Human Resource' },
        { id: 'sales-invoicing', name: 'Sales & Invoicing' },
        { id: 'procurement', name: 'Procurement' }
      ]
    },
    {
      id: 'supply-chain',
      title: 'Supply Chain Suite',
      description: 'Integrated supply chain management system',
      shortDescription: 'End-to-end supply chain visibility',
      lifecycle: 'draft',
      keyFeatures: [
        'Demand forecasting & planning',
        'Warehouse & inventory optimization',
        'Logistics & transportation',
        'Supplier relationship management'
      ],
      linkedProducts: [
        { id: 'inventory', name: 'Inventory & Warehouse' },
        { id: 'transport', name: 'Transport Management' },
        { id: 'procurement', name: 'Procurement' }
      ]
    },
  ];

  const solutions: ProductCard[] = [
    {
      id: 'financial',
      title: 'Financial Accounting',
      description: 'Complete financial management solution',
      shortDescription: 'Comprehensive financial control',
      keyFeatures: [
        'General ledger & journal entries',
        'Accounts payable & receivable',
        'Multi-currency support',
        'Financial reporting & analytics'
      ]
    },
    {
      id: 'hr',
      title: 'Human Resource',
      description: 'Comprehensive HR management system',
      shortDescription: 'Complete HR lifecycle management',
      keyFeatures: [
        'Employee database & profiles',
        'Payroll processing',
        'Leave & attendance tracking',
        'Performance management'
      ]
    },
    {
      id: 'procurement',
      title: 'Procurement',
      description: 'Streamlined procurement processes',
      shortDescription: 'Smart procurement automation',
      keyFeatures: [
        'Purchase requisition & approval',
        'Vendor management',
        'RFQ & quotation comparison',
        'Contract management'
      ]
    },
    {
      id: 'inventory',
      title: 'Inventory & Warehouse',
      description: 'Advanced inventory management',
      shortDescription: 'Real-time inventory control',
      keyFeatures: [
        'Multi-location inventory',
        'Barcode & RFID tracking',
        'Stock level alerts',
        'Warehouse space optimization'
      ]
    },
    {
      id: 'production',
      title: 'Production',
      description: 'Production planning and control',
      shortDescription: 'Efficient production management',
      keyFeatures: [
        'Work order management',
        'Bill of materials (BOM)',
        'Capacity planning',
        'Production scheduling'
      ]
    },
    {
      id: 'transport',
      title: 'Transport Management',
      description: 'Fleet and logistics management',
      shortDescription: 'Complete fleet operations',
      keyFeatures: [
        'Vehicle tracking & routing',
        'Driver management',
        'Fuel & maintenance tracking',
        'Delivery scheduling'
      ]
    },
    {
      id: 'sales-invoicing',
      title: 'Sales & Invoicing',
      description: 'Sales and billing automation',
      shortDescription: 'Streamlined sales process',
      keyFeatures: [
        'Quote & order management',
        'Automated invoicing',
        'Payment tracking',
        'Sales analytics & reports'
      ]
    },
    {
      id: 'maintenance',
      title: 'Maintenance & Service',
      description: 'Asset maintenance and service management',
      shortDescription: 'Proactive asset care',
      keyFeatures: [
        'Preventive maintenance scheduling',
        'Work order tracking',
        'Asset lifecycle management',
        'Service request handling'
      ]
    },
    {
      id: 'commerce',
      title: 'Multi Vendor Commerce',
      description: 'Multi-vendor marketplace platform',
      shortDescription: 'Full-featured marketplace',
      keyFeatures: [
        'Vendor onboarding & management',
        'Product catalog management',
        'Order & commission tracking',
        'Customer reviews & ratings'
      ]
    },
    {
      id: 'sales-distribution',
      title: 'Sales & Distribution [Oil & Gas]',
      description: 'Oil & gas sales and distribution',
      shortDescription: 'Specialized O&G distribution',
      keyFeatures: [
        'Fuel distribution tracking',
        'Pricing & margin management',
        'Customer contract management',
        'Delivery & logistics'
      ]
    },
    {
      id: 'fluid-terminal',
      title: 'Fluid Terminal Management',
      description: 'Terminal operations management',
      shortDescription: 'Terminal operations control',
      keyFeatures: [
        'Tank inventory management',
        'Loading & unloading operations',
        'Quality testing & compliance',
        'Terminal scheduling'
      ]
    },
    {
      id: 'smart-station',
      title: 'Smart Station',
      description: 'Intelligent station management system',
      shortDescription: 'Smart fuel station operations',
      keyFeatures: [
        'Pump monitoring & control',
        'Sales & shift management',
        'Fuel reconciliation',
        'Loyalty program integration'
      ]
    },
  ];

  const utilities: ProductCard[] = [
    {
      id: 'vehicle',
      title: 'Vehicle Tracking',
      description: 'Real-time vehicle tracking and monitoring',
      shortDescription: 'Live GPS vehicle tracking',
      keyFeatures: [
        'Real-time GPS location',
        'Route history & playback',
        'Geofencing & alerts',
        'Driver behavior monitoring'
      ]
    },
    {
      id: 'remote',
      title: 'Remote Assist',
      description: 'Remote assistance and support platform',
      shortDescription: 'Virtual support & collaboration',
      keyFeatures: [
        'Video call & screen sharing',
        'AR-powered guidance',
        'Session recording',
        'Expert knowledge base'
      ]
    },
    {
      id: 'document',
      title: 'Document Management',
      description: 'Digital document management system',
      shortDescription: 'Centralized document control',
      keyFeatures: [
        'Document storage & versioning',
        'Access control & permissions',
        'Full-text search',
        'Workflow automation'
      ]
    },
    {
      id: 'attendance',
      title: 'Attendance Management',
      description: 'Employee attendance tracking',
      shortDescription: 'Automated attendance tracking',
      keyFeatures: [
        'Biometric integration',
        'Shift scheduling',
        'Leave management',
        'Overtime calculation'
      ]
    },
    {
      id: 'visitor',
      title: 'Visitor Management',
      description: 'Visitor check-in and management',
      shortDescription: 'Smart visitor registration',
      keyFeatures: [
        'Self-service kiosk check-in',
        'Badge printing',
        'Host notifications',
        'Visitor history & analytics'
      ]
    },
    {
      id: 'asset',
      title: 'Asset Management',
      description: 'Asset tracking and lifecycle management',
      shortDescription: 'Complete asset lifecycle',
      keyFeatures: [
        'Asset tagging & tracking',
        'Depreciation calculation',
        'Maintenance scheduling',
        'Asset transfer management'
      ]
    },
    {
      id: 'contract',
      title: 'Contract Management',
      description: 'Contract lifecycle management',
      shortDescription: 'End-to-end contract control',
      keyFeatures: [
        'Contract creation & templates',
        'Approval workflows',
        'Renewal reminders',
        'Compliance tracking'
      ]
    },
  ];

  const specialSolutions: ProductCard[] = [];

  const getCurrentData = () => {
    switch (activeTab) {
      case 'suites':
        return suites;
      case 'solutions':
        return solutions;
      case 'utility':
        return utilities;
      case 'special':
        return specialSolutions;
      default:
        return [];
    }
  };

  // Get the raw data based on active tab
  const rawData = getCurrentData();

  // Apply search and filter
  const currentData = rawData.filter((item) => {
    // Search filter
    const matchesSearch = searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));

    // Advanced filters
    if (appliedFilters.length === 0) {
      return matchesSearch;
    }

    const matchesFilters = appliedFilters.every((filter) => {
      switch (filter.where) {
        case 'lifecycle':
          return item.lifecycle === filter.what;

        case 'productType':
          return activeTab === filter.what;

        case 'status':
          // Assume active means has lifecycle 'customer-live' or 'partner-enabled'
          if (filter.what === 'active') {
            return item.lifecycle === 'customer-live' || item.lifecycle === 'partner-enabled';
          } else if (filter.what === 'inactive') {
            return item.lifecycle === 'draft' || item.lifecycle === 'internal' || item.lifecycle === 'deprecated' || item.lifecycle === 'retired';
          }
          return true;

        case 'watching':
          const isWatched = watchedProducts.includes(item.id);
          if (filter.what === 'watched') {
            return isWatched;
          } else if (filter.what === 'not-watched') {
            return !isWatched;
          }
          return true;

        case 'linkedProducts':
          if (filter.what === 'has-linked') {
            return item.linkedProducts && item.linkedProducts.length > 0;
          } else if (filter.what === 'no-linked') {
            return !item.linkedProducts || item.linkedProducts.length === 0;
          }
          return true;

        default:
          return true;
      }
    });

    return matchesSearch && matchesFilters;
  });

  // If a product is selected, show detail page
  if (selectedProduct) {
    return (
      <ProductDetail
        isDarkMode={isDarkMode}
        productId={selectedProduct.id}
        productName={selectedProduct.title}
        productPageUrl={selectedProduct.productPageUrl}
        onBack={() => setSelectedProduct(null)}
      />
    );
  }

  // If showing add product page
  if (showAddProduct) {
    return (
      <AddProduct
        isDarkMode={isDarkMode}
        onBack={() => setShowAddProduct(false)}
      />
    );
  }

  // If editing a product
  if (editProduct) {
    return (
      <AddProduct
        isDarkMode={isDarkMode}
        onBack={() => setEditProduct(null)}
        editMode={true}
        productData={editProduct}
      />
    );
  }

  // Admin Pages
  if (activeAdminPage && adminPageProduct) {
    switch (activeAdminPage) {
      case 'analytics':
        return (
          <ProductAnalytics
            isDarkMode={isDarkMode}
            productId={adminPageProduct.id}
            productTitle={adminPageProduct.title}
            userRole="admin"
            onBack={() => {
              setActiveAdminPage(null);
              setAdminPageProduct(null);
            }}
          />
        );
      case 'demoRequests':
        return (
          <DemoRequests
            isDarkMode={isDarkMode}
            productId={adminPageProduct.id}
            productTitle={adminPageProduct.title}
            onBack={() => {
              setActiveAdminPage(null);
              setAdminPageProduct(null);
            }}
          />
        );
      case 'feedback':
        return (
          <ViewFeedback
            isDarkMode={isDarkMode}
            productId={adminPageProduct.id}
            productTitle={adminPageProduct.title}
            onBack={() => {
              setActiveAdminPage(null);
              setAdminPageProduct(null);
            }}
          />
        );
      case 'releaseNotes':
        return (
          <ReleaseNotes
            isDarkMode={isDarkMode}
            productId={adminPageProduct.id}
            productTitle={adminPageProduct.title}
            onBack={() => {
              setActiveAdminPage(null);
              setAdminPageProduct(null);
            }}
          />
        );
      case 'activityLog':
        return (
          <ActivityLog
            isDarkMode={isDarkMode}
            productId={adminPageProduct.id}
            productTitle={adminPageProduct.title}
            onBack={() => {
              setActiveAdminPage(null);
              setAdminPageProduct(null);
            }}
          />
        );
    }
  }

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Products
            </h1>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Browse and manage your product portfolio
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Search - Icon only or expanded search box */}
            {!isSearchOpen ? (
              <div className="relative group">
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className={`p-2.5 h-10 rounded-lg transition-colors ${isDarkMode
                    ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                    }`}
                >
                  <Search className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 ${isDarkMode ? 'bg-neutral-700 text-neutral-200' : 'bg-slate-800 text-white'
                  }`}>
                  Search products
                </div>
              </div>
            ) : (
              <div className="relative">
                <div className={`flex items-center gap-2 px-3 h-10 rounded-lg border ${isDarkMode
                  ? 'bg-neutral-800 border-neutral-700'
                  : 'bg-white border-slate-200'
                  }`}>
                  <Search className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    autoFocus
                    className={`w-64 bg-transparent outline-none text-sm ${isDarkMode ? 'text-white placeholder-neutral-500' : 'text-slate-900 placeholder-slate-400'
                      }`}
                  />
                  <div className="flex items-center gap-1">
                    <div className="relative">
                      <button
                        onClick={handleOpenFilterPanel}
                        className={`p-1.5 rounded transition-colors ${isDarkMode
                          ? 'hover:bg-neutral-700 text-neutral-400'
                          : 'hover:bg-slate-100 text-slate-500'
                          }`}
                      >
                        <Filter className="w-4 h-4" strokeWidth={1.5} />
                      </button>

                      {/* Advanced Filter Dropdown - WHERE & WHAT */}
                      {isFilterOpen && (
                        <>
                          <div
                            className="fixed inset-0 z-10"
                            onClick={handleCloseFilterPanel}
                          />
                          <div className={`absolute right-0 top-full mt-2 w-64 rounded-lg shadow-lg border z-20 ${isDarkMode
                            ? 'bg-neutral-800 border-neutral-700'
                            : 'bg-white border-slate-200'
                            }`}>
                            {/* Header */}
                            <div className={`p-3 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                              <div className="flex items-center justify-between">
                                <p className={`text-xs font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                                  Add Filter
                                </p>
                                <button
                                  onClick={handleCloseFilterPanel}
                                  className={`p-0.5 rounded transition-colors ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                                    }`}
                                >
                                  <X className="w-3.5 h-3.5" strokeWidth={2} />
                                </button>
                              </div>
                            </div>

                            {/* WHERE Dropdown */}
                            {showWhereDropdown && (
                              <div className="p-2 max-h-72 overflow-y-auto">
                                <p className={`text-[10px] font-medium uppercase tracking-wider px-2 py-1.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                  Where (Select Category)
                                </p>
                                {filterDimensions.map((dimension) => (
                                  <button
                                    key={dimension.id}
                                    onClick={() => handleSelectWhere(dimension)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                      ? 'text-neutral-300 hover:bg-neutral-700'
                                      : 'text-slate-700 hover:bg-slate-100'
                                      }`}
                                  >
                                    {dimension.label}
                                  </button>
                                ))}
                              </div>
                            )}

                            {/* WHAT Dropdown */}
                            {showWhatDropdown && selectedWhere && (
                              <div className="p-2 max-h-72 overflow-y-auto">
                                <div className="flex items-center gap-2 px-2 py-1.5 mb-1">
                                  <button
                                    onClick={() => {
                                      setShowWhatDropdown(false);
                                      setShowWhereDropdown(true);
                                      setSelectedWhere(null);
                                    }}
                                    className={`text-xs ${isDarkMode ? 'text-neutral-400 hover:text-neutral-200' : 'text-slate-500 hover:text-slate-700'}`}
                                  >
                                    ← Back
                                  </button>
                                </div>
                                <p className={`text-[10px] font-medium uppercase tracking-wider px-2 py-1.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                  What ({selectedWhere.label})
                                </p>
                                {selectedWhere.values.map((value) => (
                                  <button
                                    key={value.id}
                                    onClick={() => handleSelectWhat(value)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                      ? 'text-neutral-300 hover:bg-neutral-700'
                                      : 'text-slate-700 hover:bg-slate-100'
                                      }`}
                                  >
                                    {value.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearchQuery('');
                        setIsFilterOpen(false);
                      }}
                      className={`p-1.5 rounded transition-colors ${isDarkMode
                        ? 'hover:bg-neutral-700 text-neutral-400'
                        : 'hover:bg-slate-100 text-slate-500'
                        }`}
                    >
                      <X className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="relative group">
              <button
                onClick={() => setShowAddProduct(true)}
                className={`p-2.5 rounded-lg transition-colors flex items-center gap-2 ${isDarkMode
                  ? 'bg-white text-black hover:bg-neutral-200'
                  : 'bg-black text-white hover:bg-gray-800'
                  }`}
              >
                <Plus className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-sm font-medium">Add New</span>
              </button>
              <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 ${isDarkMode ? 'bg-neutral-700 text-neutral-200' : 'bg-slate-800 text-white'
                }`}>
                Add new product
              </div>
            </div>
          </div>
        </div>

        {/* Applied Filters Row */}
        {appliedFilters.length > 0 && (
          <div className={`flex items-center gap-2 mb-4 pb-3 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
            <span className={`text-xs font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Filters:
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {appliedFilters.map((filter) => (
                <div
                  key={filter.id}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs ${isDarkMode
                    ? 'bg-neutral-800 text-neutral-300 border border-neutral-700'
                    : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                >
                  <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-500'}>
                    {filter.whereLabel}:
                  </span>
                  <span className="font-medium">{filter.whatLabel}</span>
                  <button
                    onClick={() => handleRemoveFilter(filter.id)}
                    className={`hover:opacity-70 transition-opacity ml-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'
                      }`}
                  >
                    <X className="w-3 h-3" strokeWidth={2} />
                  </button>
                </div>
              ))}
              <button
                onClick={handleClearAllFilters}
                className={`text-xs font-medium px-2 py-1 rounded transition-colors ${isDarkMode
                  ? 'text-neutral-400 hover:text-neutral-200'
                  : 'text-slate-500 hover:text-slate-700'
                  }`}
              >
                Clear all
              </button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className={`flex items-center justify-between mb-6 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('suites')}
              className={`px-4 py-3 text-sm font-medium transition-colors relative ${activeTab === 'suites'
                ? isDarkMode
                  ? 'text-white'
                  : 'text-slate-900'
                : isDarkMode
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              Suites
              {activeTab === 'suites' && (
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
              )}
            </button>

            <button
              onClick={() => setActiveTab('solutions')}
              className={`px-4 py-3 text-sm font-medium transition-colors relative ${activeTab === 'solutions'
                ? isDarkMode
                  ? 'text-white'
                  : 'text-slate-900'
                : isDarkMode
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              Solutions
              {activeTab === 'solutions' && (
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
              )}
            </button>

            <button
              onClick={() => setActiveTab('utility')}
              className={`px-4 py-3 text-sm font-medium transition-colors relative ${activeTab === 'utility'
                ? isDarkMode
                  ? 'text-white'
                  : 'text-slate-900'
                : isDarkMode
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              Utility
              {activeTab === 'utility' && (
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
              )}
            </button>

            <button
              onClick={() => setActiveTab('special')}
              className={`px-4 py-3 text-sm font-medium transition-colors relative ${activeTab === 'special'
                ? isDarkMode
                  ? 'text-white'
                  : 'text-slate-900'
                : isDarkMode
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              Special Solution
              {activeTab === 'special' && (
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
              )}
            </button>
          </div>

          {/* View Toggle */}
          <div className={`flex items-center gap-1 p-1 rounded-lg ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-100'}`}>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded transition-colors ${viewMode === 'grid'
                ? isDarkMode
                  ? 'bg-neutral-700 text-white'
                  : 'bg-white text-slate-900'
                : isDarkMode
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              <Grid3x3 className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded transition-colors ${viewMode === 'list'
                ? isDarkMode
                  ? 'bg-neutral-700 text-white'
                  : 'bg-white text-slate-900'
                : isDarkMode
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              <List className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div>
          {currentData.length === 0 ? (
            <div className={`flex flex-col items-center justify-center py-16 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`}>
              <Package className="w-12 h-12 mb-4 opacity-50" strokeWidth={1.5} />
              <p className="text-sm">No products available in this category</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {currentData.map((item) => {
                const lifecycleBadge = getLifecycleBadge(item.lifecycle);
                const isWatched = watchedProducts.includes(item.id);

                return (
                  <div
                    key={item.id}
                    className={`relative p-5 rounded-xl border transition-all cursor-pointer group ${isDarkMode
                      ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600 hover:bg-neutral-750'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                      }`}
                  >
                    {/* Lifecycle Badge & Menu Button */}
                    <div className="flex items-start justify-between mb-4">
                      {lifecycleBadge && (
                        <span className={`inline-flex items-center gap-1.5 text-[10px] font-medium px-2 py-0.5 rounded-full border ${isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                          }`}>
                          <Circle className="w-1.5 h-1.5" fill={lifecycleBadge.dotColor} color={lifecycleBadge.dotColor} />
                          {lifecycleBadge.label}
                        </span>
                      )}
                      <div className={`${!lifecycleBadge ? 'ml-auto' : ''}`}>
                        <button
                          ref={(el) => { menuButtonRef.current[item.id] = el; }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(openMenuId === item.id ? null : item.id);
                          }}
                          className={`p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity ${isDarkMode
                            ? 'hover:bg-neutral-700 text-neutral-400'
                            : 'hover:bg-slate-100 text-slate-600'
                            }`}
                        >
                          <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>

                    {/* Product Logo */}
                    <div
                      onClick={() => setSelectedProduct(item)}
                      className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                        }`}
                    >
                      {item.logo ? (
                        <img src={item.logo} alt={item.title} className="w-8 h-8 object-contain" />
                      ) : (
                        <Package className={`w-6 h-6 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                      )}
                    </div>

                    <div onClick={() => setSelectedProduct(item)}>
                      <h3 className={`font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className={`text-sm mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {item.description}
                        </p>
                      )}

                      {/* Linked Products - Card View */}
                      {item.linkedProducts && item.linkedProducts.length > 0 && (
                        <div className="flex items-center gap-1.5 mt-4 flex-wrap">
                          {item.linkedProducts.slice(0, 4).map((linkedProduct) => (
                            <div
                              key={linkedProduct.id}
                              className="relative group/icon"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className={`w-7 h-7 rounded-md flex items-center justify-center ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                                }`}>
                                {linkedProduct.logo ? (
                                  <img src={linkedProduct.logo} alt={linkedProduct.name} className="w-4 h-4 object-contain" />
                                ) : (
                                  <Package className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                                )}
                              </div>

                              {/* Tooltip */}
                              <div className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2 py-1 rounded text-xs whitespace-nowrap pointer-events-none opacity-0 group-hover/icon:opacity-100 transition-opacity z-50 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-800'
                                }`}>
                                <span className="text-white">{linkedProduct.name}</span>
                                <div className={`absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent ${isDarkMode ? 'border-t-neutral-700' : 'border-t-slate-800'
                                  }`} />
                              </div>
                            </div>
                          ))}
                          {item.linkedProducts.length > 4 && (
                            <div className={`text-xs font-medium px-1.5 py-0.5 rounded-md ${isDarkMode ? 'bg-neutral-700 text-neutral-400' : 'bg-slate-100 text-slate-600'
                              }`}>
                              +{item.linkedProducts.length - 4}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Context Menu Dropdown */}
                    {openMenuId === item.id && (
                      <>
                        <div
                          className="fixed inset-0 z-30"
                          onClick={() => setOpenMenuId(null)}
                        />
                        <div
                          ref={menuRef}
                          className={`absolute right-2 w-56 rounded-lg shadow-xl border z-40 ${menuPosition === 'top' ? 'bottom-12' : 'top-12'
                            } ${isDarkMode
                              ? 'bg-neutral-800 border-neutral-700'
                              : 'bg-white border-slate-200'
                            }`}
                        >
                          {/* Primary Actions */}
                          <div className="p-1.5">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProduct(item);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Eye className="w-4 h-4" strokeWidth={1.5} />
                              <span>View Details</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAdminPageProduct(item);
                                setActiveAdminPage('analytics');
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <BarChart3 className="w-4 h-4" strokeWidth={1.5} />
                              <span>Analytics</span>
                            </button>
                          </div>

                          <div className={`border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`} />

                          {/* Quick Actions */}
                          <div className="p-1.5">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setShareProduct(item);
                                setIsShareDialogOpen(true);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Share2 className="w-4 h-4" strokeWidth={1.5} />
                              <span>Share</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (isWatched) {
                                  setWatchedProducts(watchedProducts.filter(id => id !== item.id));
                                } else {
                                  setWatchedProducts([...watchedProducts, item.id]);
                                }
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              {isWatched ? (
                                <>
                                  <BellOff className="w-4 h-4" strokeWidth={1.5} />
                                  <span>Unwatch Product</span>
                                </>
                              ) : (
                                <>
                                  <Bell className="w-4 h-4" strokeWidth={1.5} />
                                  <span>Watch Product</span>
                                </>
                              )}
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setDemoProduct(item);
                                setIsRequestDemoOpen(true);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Play className="w-4 h-4" strokeWidth={1.5} />
                              <span>Request Demo</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setFeedbackProduct(item);
                                setIsFeedbackDialogOpen(true);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                              <span>Feedback</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSupportProduct(item);
                                setIsRequestSupportOpen(true);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <HelpCircle className="w-4 h-4" strokeWidth={1.5} />
                              <span>Support</span>
                            </button>
                          </div>

                          <div className={`border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`} />

                          {/* Admin Only Section */}
                          <div className="p-1.5">
                            <div className={`px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                              }`}>
                              Admin Actions
                            </div>

                            {/* Upload Materials Submenu */}
                            <div className="relative group/upload">
                              <button
                                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                  ? 'text-neutral-200 hover:bg-neutral-700'
                                  : 'text-slate-700 hover:bg-slate-100'
                                  }`}
                              >
                                <Upload className="w-4 h-4" strokeWidth={1.5} />
                                <span>Upload Materials</span>
                                <span className="ml-auto text-xs">›</span>
                              </button>

                              {/* Submenu */}
                              <div className={`absolute left-full ml-1 w-48 rounded-lg shadow-xl border opacity-0 invisible group-hover/upload:opacity-100 group-hover/upload:visible transition-all ${submenuPosition === 'top' ? 'bottom-0' : 'top-0'
                                } ${isDarkMode
                                  ? 'bg-neutral-800 border-neutral-700'
                                  : 'bg-white border-slate-200'
                                }`}>
                                <div className="p-1.5">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setUploadProduct(item);
                                      setUploadType('sales');
                                      setIsUploadDialogOpen(true);
                                      setOpenMenuId(null);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                      ? 'text-neutral-200 hover:bg-neutral-700'
                                      : 'text-slate-700 hover:bg-slate-100'
                                      }`}
                                  >
                                    <FileText className="w-4 h-4" strokeWidth={1.5} />
                                    <span>Sales Material</span>
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setUploadProduct(item);
                                      setUploadType('marketing');
                                      setIsUploadDialogOpen(true);
                                      setOpenMenuId(null);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                      ? 'text-neutral-200 hover:bg-neutral-700'
                                      : 'text-slate-700 hover:bg-slate-100'
                                      }`}
                                  >
                                    <ImageIcon className="w-4 h-4" strokeWidth={1.5} />
                                    <span>Marketing Material</span>
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setUploadProduct(item);
                                      setUploadType('marketing');
                                      setUploadCategory('social');
                                      setIsUploadDialogOpen(true);
                                      setOpenMenuId(null);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                      ? 'text-neutral-200 hover:bg-neutral-700'
                                      : 'text-slate-700 hover:bg-slate-100'
                                      }`}
                                  >
                                    <ImageIcon className="w-4 h-4" strokeWidth={1.5} />
                                    <span>Social Media</span>
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setUploadProduct(item);
                                      setUploadType('knowledge');
                                      setIsUploadDialogOpen(true);
                                      setOpenMenuId(null);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                      ? 'text-neutral-200 hover:bg-neutral-700'
                                      : 'text-slate-700 hover:bg-slate-100'
                                      }`}
                                  >
                                    <BookOpen className="w-4 h-4" strokeWidth={1.5} />
                                    <span>Knowledge Base</span>
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setUploadProduct(item);
                                      setUploadType('demo');
                                      setIsUploadDialogOpen(true);
                                      setOpenMenuId(null);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                      ? 'text-neutral-200 hover:bg-neutral-700'
                                      : 'text-slate-700 hover:bg-slate-100'
                                      }`}
                                  >
                                    <Video className="w-4 h-4" strokeWidth={1.5} />
                                    <span>Demo & Tours</span>
                                  </button>
                                </div>
                              </div>
                            </div>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAdminPageProduct(item);
                                setActiveAdminPage('releaseNotes');
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <History className="w-4 h-4" strokeWidth={1.5} />
                              <span>Release Notes</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAdminPageProduct(item);
                                setActiveAdminPage('feedback');
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                              <span>View Feedback</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAdminPageProduct(item);
                                setActiveAdminPage('demoRequests');
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Users className="w-4 h-4" strokeWidth={1.5} />
                              <span>Demo Requests</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditProduct(item);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Edit className="w-4 h-4" strokeWidth={1.5} />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAdminPageProduct(item);
                                setActiveAdminPage('activityLog');
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Activity className="w-4 h-4" strokeWidth={1.5} />
                              <span>Activity Log</span>
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              {currentData.map((item) => {
                const lifecycleBadge = getLifecycleBadge(item.lifecycle);
                const isWatched = watchedProducts.includes(item.id);

                return (
                  <div
                    key={item.id}
                    className={`relative p-4 rounded-xl border transition-all cursor-pointer group flex items-center gap-4 ${isDarkMode
                      ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600 hover:bg-neutral-750'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                      }`}
                  >
                    {/* Product Logo - Left */}
                    <div
                      onClick={() => setSelectedProduct(item)}
                      className={`w-14 h-14 flex-shrink-0 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                        }`}
                    >
                      {item.logo ? (
                        <img src={item.logo} alt={item.title} className="w-8 h-8 object-contain" />
                      ) : (
                        <Package className={`w-6 h-6 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                      )}
                    </div>

                    {/* Title, Description & Badge - Middle */}
                    <div onClick={() => setSelectedProduct(item)} className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {item.title}
                        </h3>
                        {lifecycleBadge && (
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-medium px-2 py-0.5 rounded-full border ${isDarkMode ? 'border-neutral-700 text-neutral-400' : 'border-slate-300 text-slate-600'
                            }`}>
                            <Circle className="w-1.5 h-1.5" fill={lifecycleBadge.dotColor} color={lifecycleBadge.dotColor} />
                            {lifecycleBadge.label}
                          </span>
                        )}
                      </div>
                      {item.description && (
                        <p className={`text-sm line-clamp-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {item.description}
                        </p>
                      )}
                    </div>

                    {/* Linked Product Icons - Right */}
                    {item.linkedProducts && item.linkedProducts.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        {item.linkedProducts.slice(0, 4).map((linkedProduct) => (
                          <div
                            key={linkedProduct.id}
                            className="relative group/icon"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors ${isDarkMode
                              ? 'bg-neutral-700 hover:bg-neutral-600 border border-neutral-600'
                              : 'bg-slate-100 hover:bg-slate-200 border border-slate-200'
                              }`}>
                              {linkedProduct.logo ? (
                                <img src={linkedProduct.logo} alt={linkedProduct.name} className="w-4 h-4 object-contain" />
                              ) : (
                                <Package className={`w-3.5 h-3.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                              )}
                            </div>
                            {/* Tooltip */}
                            <div className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 invisible group-hover/icon:opacity-100 group-hover/icon:visible transition-all pointer-events-none z-10 shadow-lg ${isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-800 text-white'
                              }`}>
                              {linkedProduct.name}
                              <div className={`absolute left-1/2 -translate-x-1/2 top-full w-2 h-2 rotate-45 -mt-1 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-800'
                                }`} />
                            </div>
                          </div>
                        ))}
                        {item.linkedProducts.length > 4 && (
                          <div className={`text-xs font-medium px-1.5 py-0.5 rounded-md ${isDarkMode ? 'bg-neutral-700 text-neutral-400' : 'bg-slate-100 text-slate-600'
                            }`}>
                            +{item.linkedProducts.length - 4}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Menu Button */}
                    <div className="flex-shrink-0">
                      <button
                        ref={(el) => { menuButtonRef.current[item.id] = el; }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(openMenuId === item.id ? null : item.id);
                        }}
                        className={`p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity ${isDarkMode
                          ? 'hover:bg-neutral-700 text-neutral-400'
                          : 'hover:bg-slate-100 text-slate-600'
                          }`}
                      >
                        <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>

                    {/* Context Menu Dropdown for List View */}
                    {openMenuId === item.id && (
                      <>
                        <div
                          className="fixed inset-0 z-30"
                          onClick={() => setOpenMenuId(null)}
                        />
                        <div
                          ref={menuRef}
                          className={`absolute right-2 w-56 rounded-lg shadow-xl border z-40 ${menuPosition === 'top' ? 'bottom-12' : 'top-12'
                            } ${isDarkMode
                              ? 'bg-neutral-800 border-neutral-700'
                              : 'bg-white border-slate-200'
                            }`}
                        >
                          {/* Primary Actions */}
                          <div className="p-1.5">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProduct(item);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Eye className="w-4 h-4" strokeWidth={1.5} />
                              <span>View Details</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAdminPageProduct(item);
                                setActiveAdminPage('analytics');
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <BarChart3 className="w-4 h-4" strokeWidth={1.5} />
                              <span>Analytics</span>
                            </button>
                          </div>

                          <div className={`border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`} />

                          {/* Quick Actions */}
                          <div className="p-1.5">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setShareProduct(item);
                                setIsShareDialogOpen(true);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Share2 className="w-4 h-4" strokeWidth={1.5} />
                              <span>Share</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (isWatched) {
                                  setWatchedProducts(watchedProducts.filter(id => id !== item.id));
                                } else {
                                  setWatchedProducts([...watchedProducts, item.id]);
                                }
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              {isWatched ? (
                                <>
                                  <BellOff className="w-4 h-4" strokeWidth={1.5} />
                                  <span>Unwatch</span>
                                </>
                              ) : (
                                <>
                                  <Bell className="w-4 h-4" strokeWidth={1.5} />
                                  <span>Watch</span>
                                </>
                              )}
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setDemoProduct(item);
                                setIsRequestDemoOpen(true);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Play className="w-4 h-4" strokeWidth={1.5} />
                              <span>Request Demo</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSupportProduct(item);
                                setIsRequestSupportOpen(true);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <HelpCircle className="w-4 h-4" strokeWidth={1.5} />
                              <span>Request Support</span>
                            </button>
                          </div>

                          <div className={`border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`} />

                          {/* Admin Only Section */}
                          <div className="p-1.5">
                            <div className={`px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                              }`}>
                              Admin Actions
                            </div>

                            {/* Upload Materials Submenu */}
                            <div className="relative group/upload">
                              <button
                                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                  ? 'text-neutral-200 hover:bg-neutral-700'
                                  : 'text-slate-700 hover:bg-slate-100'
                                  }`}
                              >
                                <Upload className="w-4 h-4" strokeWidth={1.5} />
                                <span>Upload Materials</span>
                                <span className="ml-auto text-xs">›</span>
                              </button>

                              {/* Submenu */}
                              <div className={`absolute left-full ml-1 w-48 rounded-lg shadow-xl border opacity-0 invisible group-hover/upload:opacity-100 group-hover/upload:visible transition-all ${submenuPosition === 'top' ? 'bottom-0' : 'top-0'
                                } ${isDarkMode
                                  ? 'bg-neutral-800 border-neutral-700'
                                  : 'bg-white border-slate-200'
                                }`}>
                                <div className="p-1.5">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setUploadProduct(item);
                                      setUploadType('sales-marketing');
                                      setIsUploadDialogOpen(true);
                                      setOpenMenuId(null);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                      ? 'text-neutral-200 hover:bg-neutral-700'
                                      : 'text-slate-700 hover:bg-slate-100'
                                      }`}
                                  >
                                    <FileText className="w-4 h-4" strokeWidth={1.5} />
                                    <span>Sales & Marketing Material</span>
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setUploadProduct(item);
                                      setUploadType('marketing');
                                      setUploadCategory('social');
                                      setIsUploadDialogOpen(true);
                                      setOpenMenuId(null);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                      ? 'text-neutral-200 hover:bg-neutral-700'
                                      : 'text-slate-700 hover:bg-slate-100'
                                      }`}
                                  >
                                    <ImageIcon className="w-4 h-4" strokeWidth={1.5} />
                                    <span>Social Media</span>
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setUploadProduct(item);
                                      setUploadType('knowledge');
                                      setIsUploadDialogOpen(true);
                                      setOpenMenuId(null);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                      ? 'text-neutral-200 hover:bg-neutral-700'
                                      : 'text-slate-700 hover:bg-slate-100'
                                      }`}
                                  >
                                    <BookOpen className="w-4 h-4" strokeWidth={1.5} />
                                    <span>Knowledge Base</span>
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setUploadProduct(item);
                                      setUploadType('demo');
                                      setIsUploadDialogOpen(true);
                                      setOpenMenuId(null);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                      ? 'text-neutral-200 hover:bg-neutral-700'
                                      : 'text-slate-700 hover:bg-slate-100'
                                      }`}
                                  >
                                    <Video className="w-4 h-4" strokeWidth={1.5} />
                                    <span>Demo & Tours</span>
                                  </button>
                                </div>
                              </div>
                            </div>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAdminPageProduct(item);
                                setActiveAdminPage('releaseNotes');
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <History className="w-4 h-4" strokeWidth={1.5} />
                              <span>Release Notes</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAdminPageProduct(item);
                                setActiveAdminPage('feedback');
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                              <span>View Feedback</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAdminPageProduct(item);
                                setActiveAdminPage('demoRequests');
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Users className="w-4 h-4" strokeWidth={1.5} />
                              <span>Demo Requests</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditProduct(item);
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Edit className="w-4 h-4" strokeWidth={1.5} />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAdminPageProduct(item);
                                setActiveAdminPage('activityLog');
                                setOpenMenuId(null);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isDarkMode
                                ? 'text-neutral-200 hover:bg-neutral-700'
                                : 'text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              <Activity className="w-4 h-4" strokeWidth={1.5} />
                              <span>Activity Log</span>
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Share Dialog */}
      {isShareDialogOpen && shareProduct && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsShareDialogOpen(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] overflow-auto rounded-xl shadow-2xl z-50 ${isDarkMode ? 'bg-neutral-800' : 'bg-white'
            }`}>
            <div className={`sticky top-0 flex items-center justify-between px-5 py-4 border-b ${isDarkMode ? 'border-neutral-700 bg-neutral-800' : 'border-slate-200 bg-white'
              }`}>
              <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Share Materials - {shareProduct.title}
              </h2>
              <button
                onClick={() => setIsShareDialogOpen(false)}
                className={`p-1.5 rounded-lg transition-colors ${isDarkMode
                  ? 'hover:bg-neutral-700 text-neutral-400'
                  : 'hover:bg-slate-100 text-slate-600'
                  }`}
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Prospect Information */}
              <div className="space-y-3">
                <h3 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Prospect Information
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Prospect Name
                    </label>
                    <input
                      type="text"
                      value={prospectName}
                      onChange={(e) => setProspectName(e.target.value)}
                      placeholder="Enter name"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        }`}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={prospectEmail}
                      onChange={(e) => setProspectEmail(e.target.value)}
                      placeholder="email@example.com"
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        }`}
                    />
                  </div>
                </div>
              </div>

              {/* Select Materials */}
              <div className="space-y-3">
                <h3 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Select Materials to Share
                </h3>
                <div className="space-y-2">
                  {['Product Catalog', 'Brochure', 'Presentation', 'Pricing Sheet', 'Demo Video'].map((material) => (
                    <label
                      key={material}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${isDarkMode
                        ? 'border-neutral-700 hover:bg-neutral-700/50'
                        : 'border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedShareItems.includes(material)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedShareItems([...selectedShareItems, material]);
                          } else {
                            setSelectedShareItems(selectedShareItems.filter(item => item !== material));
                          }
                        }}
                        className="w-4 h-4"
                      />
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-700'}`}>
                        {material}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Message (Optional)
                </label>
                <textarea
                  value={shareMessage}
                  onChange={(e) => setShareMessage(e.target.value)}
                  placeholder="Add a personalized message..."
                  rows={4}
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsShareDialogOpen(false)}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                    }`}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    console.log('Sharing materials:', selectedShareItems);
                    console.log('To:', prospectEmail, prospectName);
                    console.log('Message:', shareMessage);
                    setIsShareDialogOpen(false);
                    setSelectedShareItems([]);
                    setProspectEmail('');
                    setProspectName('');
                    setShareMessage('');
                  }}
                  disabled={selectedShareItems.length === 0 || !prospectEmail}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${selectedShareItems.length === 0 || !prospectEmail
                    ? isDarkMode
                      ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                    }`}
                >
                  Share Materials
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Feedback Dialog */}
      {isFeedbackDialogOpen && feedbackProduct && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsFeedbackDialogOpen(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] overflow-auto rounded-xl shadow-2xl z-50 ${isDarkMode ? 'bg-neutral-800' : 'bg-white'
            }`}>
            <div className={`sticky top-0 flex items-center justify-between px-5 py-4 border-b ${isDarkMode ? 'border-neutral-700 bg-neutral-800' : 'border-slate-200 bg-white'
              }`}>
              <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Product Feedback - {feedbackProduct.title}
              </h2>
              <button
                onClick={() => setIsFeedbackDialogOpen(false)}
                className={`p-1.5 rounded-lg transition-colors ${isDarkMode
                  ? 'hover:bg-neutral-700 text-neutral-400'
                  : 'hover:bg-slate-100 text-slate-600'
                  }`}
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Feedback Type */}
              <div className="space-y-3">
                <h3 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Feedback Type
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {[
                    { id: 'general', label: 'General Feedback' },
                    { id: 'feature', label: 'Feature Request' },
                    { id: 'issue', label: 'Report Issue' },
                    { id: 'suggestion', label: 'Suggestion' }
                  ].map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setFeedbackType(type.id as any)}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${feedbackType === type.id
                        ? isDarkMode
                          ? 'bg-white text-black'
                          : 'bg-black text-white'
                        : isDarkMode
                          ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Feedback Message */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Your Feedback *
                </label>
                <textarea
                  value={feedbackMessage}
                  onChange={(e) => setFeedbackMessage(e.target.value)}
                  placeholder="Please share your thoughts, suggestions, or report any issues you've encountered..."
                  rows={6}
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                />
              </div>

              {/* Info Note */}
              <div className={`p-3 rounded-lg text-xs ${isDarkMode ? 'bg-neutral-900 text-neutral-400' : 'bg-slate-50 text-slate-600'
                }`}>
                Your feedback will be reviewed by our product team and may be used to improve this product.
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsFeedbackDialogOpen(false)}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                    }`}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    console.log('Submitting feedback:', {
                      product: feedbackProduct.id,
                      type: feedbackType,
                      message: feedbackMessage
                    });
                    setIsFeedbackDialogOpen(false);
                    setFeedbackMessage('');
                    setFeedbackType('general');
                  }}
                  disabled={!feedbackMessage.trim()}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${!feedbackMessage.trim()
                    ? isDarkMode
                      ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                    }`}
                >
                  Submit Feedback
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Upload Materials/Add Resource Dialog */}
      <AddResourceModal
        isOpen={isUploadDialogOpen && uploadProduct !== null}
        onClose={() => {
          setIsUploadDialogOpen(false);
          setUploadFile(null);
          setUploadTitle('');
          setUploadDescription('');
          setUploadCategory('');
        }}
        onAdd={(data: ResourceData) => {
          console.log('Added resource:', {
            product: uploadProduct?.id,
            ...data
          });
          // Note: In a real app you'd dispatch this to global state or backend
        }}
        productTitle={uploadProduct?.title || ''}
        defaultTab={uploadType as any}
        isDarkMode={isDarkMode}
      />

      {/* Request Demo Dialog */}
      {isRequestDemoOpen && demoProduct && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsRequestDemoOpen(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl rounded-xl shadow-2xl z-50 ${isDarkMode ? 'bg-neutral-800 border border-neutral-700' : 'bg-white border border-slate-200'
            }`}>
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h2 className={`text-xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Request Product Demo
                  </h2>
                  <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    {demoProduct.title}
                  </p>
                </div>
                <button
                  onClick={() => setIsRequestDemoOpen(false)}
                  className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                    }`}
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* Form */}
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Purpose of Demo *
                  </label>
                  <select
                    value={demoPurpose}
                    onChange={(e) => setDemoPurpose(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                      ? 'bg-neutral-900 border-neutral-600 text-white'
                      : 'bg-white border-slate-300 text-slate-900'
                      }`}
                  >
                    <option value="">Select purpose...</option>
                    <option value="evaluation">Product Evaluation</option>
                    <option value="training">Team Training</option>
                    <option value="client">Client Presentation</option>
                    <option value="poc">Proof of Concept</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Target Audience *
                  </label>
                  <input
                    type="text"
                    value={demoAudience}
                    onChange={(e) => setDemoAudience(e.target.value)}
                    placeholder="e.g., Sales team, Technical staff, End customers"
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                      ? 'bg-neutral-900 border-neutral-600 text-white placeholder:text-neutral-500'
                      : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                      }`}
                  />
                </div>

                <div>
                  <DatePicker
                    value={demoPreferredDate}
                    onChange={(date) => setDemoPreferredDate(date)}
                    isDarkMode={isDarkMode}
                    label="Preferred Date"
                    placeholder="Select preferred date"
                  />
                </div>

                <div className={`p-3 rounded-lg text-xs ${isDarkMode ? 'bg-neutral-900 text-neutral-400' : 'bg-slate-50 text-slate-600'
                  }`}>
                  Demo requests are typically reviewed within 1-2 business days. You'll receive a confirmation email once approved.
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => setIsRequestDemoOpen(false)}
                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                      }`}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      console.log('Requesting demo:', {
                        product: demoProduct.id,
                        purpose: demoPurpose,
                        audience: demoAudience,
                        preferredDate: demoPreferredDate
                      });
                      setIsRequestDemoOpen(false);
                      setDemoPurpose('');
                      setDemoAudience('');
                      setDemoPreferredDate('');
                    }}
                    disabled={!demoPurpose || !demoAudience}
                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${!demoPurpose || !demoAudience
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                        ? 'bg-white text-black hover:bg-neutral-200'
                        : 'bg-black text-white hover:bg-gray-800'
                      }`}
                  >
                    Submit Request
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Request Support Dialog */}
      {isRequestSupportOpen && supportProduct && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsRequestSupportOpen(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl rounded-xl shadow-2xl z-50 ${isDarkMode ? 'bg-neutral-800 border border-neutral-700' : 'bg-white border border-slate-200'
            }`}>
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h2 className={`text-xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Request Support
                  </h2>
                  <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    {supportProduct.title}
                  </p>
                </div>
                <button
                  onClick={() => setIsRequestSupportOpen(false)}
                  className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                    }`}
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* Form */}
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Support Type *
                  </label>
                  <div className="flex gap-2">
                    {(['technical', 'sales', 'general'] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() => setSupportType(type)}
                        className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${supportType === type
                          ? isDarkMode
                            ? 'bg-white text-black'
                            : 'bg-black text-white'
                          : isDarkMode
                            ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Describe Your Issue or Question *
                  </label>
                  <textarea
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    placeholder="Please provide as much detail as possible to help us assist you better..."
                    rows={6}
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm resize-none ${isDarkMode
                      ? 'bg-neutral-900 border-neutral-600 text-white placeholder:text-neutral-500'
                      : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                      }`}
                  />
                </div>

                <div className={`p-3 rounded-lg text-xs ${isDarkMode ? 'bg-neutral-900 text-neutral-400' : 'bg-slate-50 text-slate-600'
                  }`}>
                  Our support team will respond to your request within 24 hours during business days.
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => setIsRequestSupportOpen(false)}
                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                      }`}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      console.log('Submitting support request:', {
                        product: supportProduct.id,
                        type: supportType,
                        message: supportMessage
                      });
                      setIsRequestSupportOpen(false);
                      setSupportMessage('');
                      setSupportType('general');
                    }}
                    disabled={!supportMessage.trim()}
                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${!supportMessage.trim()
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                        ? 'bg-white text-black hover:bg-neutral-200'
                        : 'bg-black text-white hover:bg-gray-800'
                      }`}
                  >
                    Submit Request
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}