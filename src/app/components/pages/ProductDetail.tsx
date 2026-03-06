import React, { useState } from 'react';
import { ArrowLeft, Share2, Download, ExternalLink, Play, FileText, Image, Video, BookOpen, Globe, Users, Sparkles, X, Send, ChevronDown, Package, Clock, History, CheckCircle, AlertCircle, RotateCcw, Plus } from 'lucide-react';
import { AddResourceModal, ResourceData } from '../common/AddResourceModal';

interface ProductDetailProps {
  isDarkMode: boolean;
  productId: string;
  productName: string;
  productPageUrl?: string;
  onBack: () => void;
}

interface SocialMediaPost {
  id: string;
  title: string;
  imageUrl: string;
  isNew: boolean;
  date: string;
}

export function ProductDetail({ isDarkMode, productId, productName, productPageUrl, onBack }: ProductDetailProps) {
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const [selectedShareItems, setSelectedShareItems] = useState<string[]>([]);
  const [prospectEmail, setProspectEmail] = useState('');
  const [prospectName, setProspectName] = useState('');
  const [shareMessage, setShareMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'info' | 'specs' | 'release-notes' | 'knowledge' | 'pricing' | 'sales-marketing' | 'social'>('info');
  const [isSupademoOpen, setIsSupademoOpen] = useState(false);
  const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);
  const [selectedMaterialForVersion, setSelectedMaterialForVersion] = useState<string | null>(null);
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [showDownloadLog, setShowDownloadLog] = useState(false);

  // Add Resource State
  const [isAddResourceOpen, setIsAddResourceOpen] = useState(false);
  const [addResourceTab, setAddResourceTab] = useState<'sales-marketing' | 'license' | 'knowledge' | 'demo' | 'tour' | 'technical' | 'social' | 'release'>('sales-marketing');

  // Track which tabs have new content
  const tabsWithNewContent = ['social', 'release-notes']; // Example: Social Media and Release Notes have new content

  // Define all tabs
  const allTabs = [
    { id: 'info' as const, label: 'Product Info' },
    { id: 'pricing' as const, label: 'Pricing' },
    { id: 'sales-marketing' as const, label: 'Sales & Marketing' },
    { id: 'social' as const, label: 'Social Media' },
    { id: 'knowledge' as const, label: 'Knowledge Base' },
    { id: 'specs' as const, label: 'Technical' },
    { id: 'release-notes' as const, label: 'Release' },
  ];

  // Responsive visibility: show different number of tabs based on screen size
  // Mobile: 2 tabs visible, rest in More
  // Tablet (md): 4 tabs visible
  // Desktop (lg): 6 tabs visible
  // Large Desktop (xl): All 8 tabs visible
  const getVisibleTabs = () => {
    // This will be handled by CSS responsive classes
    return allTabs;
  };

  const hasNewContentInMore = allTabs.some(tab => tabsWithNewContent.includes(tab.id));

  const [salesMaterials, setSalesMaterials] = useState<any[]>([
    {
      id: 'catalog',
      name: 'Product Catalog',
      type: 'PDF',
      size: '2.5 MB',
      version: '3.2',
      uploadedBy: 'Sarah Chen',
      uploadedDate: '2024-01-10',
      status: 'approved' as const,
      downloads: 47,
      category: 'catalogue'
    },
    {
      id: 'brochure',
      name: 'Product Brochure',
      type: 'PDF',
      size: '1.8 MB',
      version: '2.1',
      uploadedBy: 'Mike Johnson',
      uploadedDate: '2024-01-08',
      status: 'approved' as const,
      downloads: 32,
      category: 'brochure'
    },
    {
      id: 'presentation',
      name: 'Sales Presentation',
      type: 'PPTX',
      size: '4.2 MB',
      version: '1.5',
      uploadedBy: 'Sarah Chen',
      uploadedDate: '2024-01-05',
      status: 'pending' as const,
      downloads: 18,
      category: 'presentation'
    },
    {
      id: 'promo-video',
      name: 'Product Promo Video',
      type: 'YouTube',
      url: 'https://youtube.com/...',
      version: '1.0',
      uploadedBy: 'Alex Rivera',
      uploadedDate: '2023-12-20',
      status: 'approved' as const,
      downloads: 156,
      category: 'presentation'
    },
  ]);

  const [licensingMaterials, setLicensingMaterials] = useState<any[]>([
    {
      id: 'pricing',
      name: 'Pricing Guide',
      type: 'PDF',
      size: '890 KB',
      version: '4.0',
      uploadedBy: 'Finance Team',
      uploadedDate: '2024-01-12',
      status: 'approved' as const,
      downloads: 89,
      category: 'pricing-checklist'
    },
    {
      id: 'license-terms',
      name: 'License Terms',
      type: 'PDF',
      size: '650 KB',
      version: '2.3',
      uploadedBy: 'Legal Team',
      uploadedDate: '2024-01-01',
      status: 'approved' as const,
      downloads: 64,
      category: 'licensing-guide'
    },
    {
      id: 'subscription-info',
      name: 'Subscription Plans',
      type: 'PDF',
      size: '1.2 MB',
      version: '1.8',
      uploadedBy: 'Product Team',
      uploadedDate: '2023-12-28',
      status: 'approved' as const,
      downloads: 52,
      category: 'licensing-guide'
    },
  ]);

  const [marketingMaterials, setMarketingMaterials] = useState<any[]>([
    {
      id: 'banner-1',
      name: 'Product Banner 1',
      type: 'PNG',
      size: '3.4 MB',
      version: '2.0',
      uploadedBy: 'Marketing Team',
      uploadedDate: '2024-01-15',
      status: 'approved' as const,
      downloads: 128
    },
    {
      id: 'banner-2',
      name: 'Product Banner 2',
      type: 'PNG',
      size: '2.9 MB',
      version: '1.0',
      uploadedBy: 'Marketing Team',
      uploadedDate: '2024-01-10',
      status: 'approved' as const,
      downloads: 94
    },
  ]);

  // Version history for materials
  const versionHistory: Record<string, Array<{
    version: string;
    date: string;
    uploadedBy: string;
    status: 'approved' | 'pending' | 'rejected';
    changes: string;
    size: string;
  }>> = {
    'catalog': [
      { version: '3.2', date: '2024-01-10', uploadedBy: 'Sarah Chen', status: 'approved', changes: 'Updated Q1 2024 pricing and new features', size: '2.5 MB' },
      { version: '3.1', date: '2023-12-15', uploadedBy: 'Sarah Chen', status: 'approved', changes: 'Added customer testimonials section', size: '2.4 MB' },
      { version: '3.0', date: '2023-11-20', uploadedBy: 'Mike Johnson', status: 'approved', changes: 'Complete redesign with new branding', size: '2.3 MB' },
      { version: '2.5', date: '2023-10-10', uploadedBy: 'Sarah Chen', status: 'approved', changes: 'Updated product specifications', size: '2.1 MB' },
    ],
    'pricing': [
      { version: '4.0', date: '2024-01-12', uploadedBy: 'Finance Team', status: 'approved', changes: 'New 2024 pricing structure and enterprise tiers', size: '890 KB' },
      { version: '3.5', date: '2023-12-01', uploadedBy: 'Finance Team', status: 'approved', changes: 'Holiday promotion pricing added', size: '850 KB' },
      { version: '3.0', date: '2023-10-15', uploadedBy: 'Finance Team', status: 'approved', changes: 'Quarterly pricing review updates', size: '820 KB' },
    ]
  };

  // Download log for materials
  const downloadLog = [
    { id: '1', material: 'Product Catalog', version: '3.2', partner: 'Acme Corporation', date: '2024-01-15T14:30:00', user: 'John Smith' },
    { id: '2', material: 'Pricing Guide', version: '4.0', partner: 'Global Partners Ltd', date: '2024-01-15T13:50:00', user: 'Emma Wilson' },
    { id: '3', material: 'Product Catalog', version: '3.2', partner: 'TechStart Inc', date: '2024-01-15T09:15:00', user: 'Michael Brown' },
    { id: '4', material: 'Product Banner 1', version: '2.0', partner: 'Enterprise Solutions Co', date: '2024-01-14T16:30:00', user: 'Lisa Chen' },
    { id: '5', material: 'Sales Presentation', version: '1.5', partner: 'Innovation Labs', date: '2024-01-14T11:20:00', user: 'David Park' },
    { id: '6', material: 'Pricing Guide', version: '4.0', partner: 'Acme Corporation', date: '2024-01-13T10:15:00', user: 'John Smith' },
    { id: '7', material: 'Product Brochure', version: '2.1', partner: 'CloudTech Partners', date: '2024-01-13T08:45:00', user: 'Sophie Turner' },
    { id: '8', material: 'License Terms', version: '2.3', partner: 'Digital Ventures', date: '2024-01-12T15:30:00', user: 'Ryan Lee' },
  ];

  const [socialMediaPosts, setSocialMediaPosts] = useState<SocialMediaPost[]>([
    { id: 'sm-1', title: 'New Feature Launch', imageUrl: '', isNew: true, date: '2024-12-20' },
    { id: 'sm-2', title: 'Product Update', imageUrl: '', isNew: true, date: '2024-12-18' },
    { id: 'sm-3', title: 'Success Story', imageUrl: '', isNew: false, date: '2024-12-10' },
  ]);

  const [knowledgeBase, setKnowledgeBase] = useState<any[]>([
    { id: 'help-center', name: 'Help Center', type: 'Link', url: 'https://help.example.com' },
    { id: 'faq', name: 'FAQ', type: 'Link', url: 'https://faq.example.com' },
    {
      id: 'video-tutorials',
      name: 'Video Tutorials',
      type: 'YouTube Playlist',
      url: 'https://www.youtube.com/playlist?list=PLkDX7fhJAa_aTk0KTo6e8CsCnF7pawGxz',
      videos: [
        { id: 'oq0nM-j_6Mo', title: 'Configure Payroll Contribution Components | Setup Guide' },
        { id: 'F__okfA2KzY', title: 'Automated Loan Management | ROCKEYE HRMS' },
        { id: 'R_lHHy_AZlw', title: 'Real-Time Track Your Yard!' },
        { id: 'gnFMjrbWSjo', title: 'Cut Operating Costs with ROCKEYE TMS' },
        { id: '6JCqZXqKHe4', title: 'Optimizes Transport Dispatch Scheduling' },
        { id: 'Ulxai9XhOJ8', title: 'Fleet Management, Redefined' },
      ]
    },
    { id: 'tutorial-1', name: 'Quick Start Guide', type: 'YouTube', url: 'https://youtube.com/...' },
  ]);

  const [technicalResources, setTechnicalResources] = useState<any[]>([
    { id: 'tech-doc-1', name: 'Technical Documentation', type: 'PDF', size: '3.2 MB', version: '1.0', uploadedBy: 'Tech Team', uploadedDate: '2024-01-15', status: 'approved' as const, downloads: 45 },
    { id: 'tech-doc-2', name: 'API Reference Guide', type: 'PDF', size: '2.1 MB', version: '2.0', uploadedBy: 'Tech Team', uploadedDate: '2024-01-20', status: 'approved' as const, downloads: 32 },
    { id: 'tech-doc-3', name: 'Integration Handbook', type: 'PDF', size: '1.8 MB', version: '1.5', uploadedBy: 'Partner Engineering', uploadedDate: '2024-02-10', status: 'approved' as const, downloads: 28 },
    { id: 'tech-doc-4', name: 'System Architecture', type: 'PDF', size: '4.5 MB', version: '1.0', uploadedBy: 'Arch Team', uploadedDate: '2024-02-15', status: 'approved' as const, downloads: 15 },
  ]);

  const [releaseNoteMaterials, setReleaseNoteMaterials] = useState<any[]>([
    { version: 'v2.5.0', date: '2024-12-20', isNew: true, changes: ['New collaboration features', 'Enhanced security protocols', 'Performance improvements'] },
    { version: 'v2.4.2', date: '2024-12-10', isNew: false, changes: ['Bug fixes', 'UI refinements', 'API updates'] },
    { version: 'v2.4.0', date: '2024-11-25', isNew: false, changes: ['Mobile app launch', 'Advanced analytics', 'Integration with third-party tools'] },
  ]);

  const toggleShareItem = (itemId: string) => {
    if (selectedShareItems.includes(itemId)) {
      setSelectedShareItems(selectedShareItems.filter(id => id !== itemId));
    } else {
      setSelectedShareItems([...selectedShareItems, itemId]);
    }
  };

  const handleShare = () => {
    console.log('Sharing items:', selectedShareItems);
    console.log('To:', prospectEmail, prospectName);
    console.log('Message:', shareMessage);
    setIsShareDialogOpen(false);
    setSelectedShareItems([]);
    setProspectEmail('');
    setProspectName('');
    setShareMessage('');
  };

  const handleAddResource = (data: ResourceData) => {
    const newItem = {
      id: data.id,
      name: data.title,
      type: data.type === 'file' ? (data.fileName?.split('.').pop()?.toUpperCase() || 'FILE') : 'Link',
      size: data.fileSize ? `${(data.fileSize / 1024 / 1024).toFixed(2)} MB` : undefined,
      url: data.url,
      version: '1.0',
      uploadedBy: 'You',
      uploadedDate: new Date().toISOString().split('T')[0],
      status: 'approved' as const,
      downloads: 0,
      category: data.category || 'other'
    };

    if (addResourceTab === 'sales-marketing') {
      if (data.category === 'social') {
        setSocialMediaPosts([{
          id: data.id,
          title: data.title,
          imageUrl: '',
          isNew: true,
          date: new Date().toISOString().split('T')[0]
        }, ...socialMediaPosts]);
      } else if (['banner', 'brochure', 'infographic'].includes(data.category)) {
        setMarketingMaterials([newItem, ...marketingMaterials]);
      } else {
        setSalesMaterials([newItem, ...salesMaterials]);
      }
    } else if (addResourceTab === 'license') {
      setLicensingMaterials([newItem, ...licensingMaterials]);
    } else if (addResourceTab === 'knowledge') {
      setKnowledgeBase([{
        id: data.id,
        name: data.title,
        type: data.type === 'url' ? (data.url?.includes('youtube.com') ? 'YouTube' : 'Link') : 'Document',
        url: data.url
      }, ...knowledgeBase]);
    } else if (addResourceTab === 'technical') {
      setTechnicalResources([newItem, ...technicalResources]);
    } else if (addResourceTab === 'social') {
      setSocialMediaPosts([{
        id: data.id,
        title: data.title,
        imageUrl: '',
        isNew: true,
        date: new Date().toISOString().split('T')[0]
      }, ...socialMediaPosts]);
    } else if (addResourceTab === 'release') {
      setReleaseNoteMaterials([{
        version: data.title,
        date: new Date().toISOString().split('T')[0],
        isNew: true,
        changes: [data.description]
      }, ...releaseNoteMaterials]);
    }
  };

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {productName}
            </h1>
            <p className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
              Complete product information and materials
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsShareDialogOpen(true)}
              className={`px-5 py-2.5 rounded-lg transition-colors flex items-center gap-2 ${isDarkMode
                ? 'bg-white text-black hover:bg-neutral-200'
                : 'bg-black text-white hover:bg-gray-800'
                }`}
            >
              <Share2 className="w-4 h-4" strokeWidth={1.5} />
              <span className="font-medium">Share Materials</span>
            </button>

            <button
              onClick={onBack}
              className={`p-2.5 rounded-lg transition-colors ${isDarkMode
                ? 'hover:bg-neutral-800 text-neutral-300 border border-neutral-700'
                : 'hover:bg-slate-100 text-slate-600 border border-slate-200'
                }`}
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Side - Tabs and Content */}
          <div className="lg:col-span-3">
            {/* Tab Navigation */}
            <div className={`mb-6 ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'} rounded-xl p-2`}>
              <div className="flex justify-between items-center gap-1.5">
                {/* Tabs Container - Left Side */}
                <div className="flex gap-1.5 flex-wrap">
                  {allTabs.map((tab, index) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-2.5 py-2 rounded-lg font-medium transition-all text-sm whitespace-nowrap relative ${
                        // Mobile: show first 2 tabs
                        // Tablet (md): show first 4 tabs
                        // Desktop (lg): show first 6 tabs
                        // XL: show all 8 tabs
                        index >= 2 && index < 4 ? 'hidden md:flex' :
                          index >= 4 && index < 6 ? 'hidden lg:flex' :
                            index >= 6 ? 'hidden xl:flex' : 'flex'
                        } ${activeTab === tab.id
                          ? isDarkMode
                            ? 'bg-white text-black'
                            : 'bg-black text-white'
                          : isDarkMode
                            ? 'text-neutral-400 hover:text-white hover:bg-neutral-700'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                        }`}
                    >
                      {tab.label}
                      {tabsWithNewContent.includes(tab.id) && (
                        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-500 rounded-full"></span>
                      )}
                    </button>
                  ))}
                </div>

                {/* More Dropdown - Right Side */}
                <div className="relative xl:hidden flex-shrink-0">
                  <button
                    onClick={() => setIsMoreDropdownOpen(!isMoreDropdownOpen)}
                    className={`px-2.5 py-2 rounded-lg font-medium transition-all text-sm whitespace-nowrap relative flex items-center gap-1 ${isMoreDropdownOpen
                      ? isDarkMode
                        ? 'bg-white text-black'
                        : 'bg-black text-white'
                      : isDarkMode
                        ? 'text-neutral-400 hover:text-white hover:bg-neutral-700'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                  >
                    More
                    <ChevronDown className="w-3.5 h-3.5" strokeWidth={2} />
                    {hasNewContentInMore && (
                      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-500 rounded-full"></span>
                    )}
                  </button>
                  {isMoreDropdownOpen && (
                    <div className={`absolute top-full right-0 mt-2 min-w-[220px] rounded-lg shadow-lg z-10 overflow-hidden ${isDarkMode ? 'bg-neutral-800 border border-neutral-700' : 'bg-white border border-slate-200'
                      }`}>
                      {allTabs.map((tab, index) => {
                        // Show hidden tabs based on screen size
                        // Mobile: show tabs 3-8 (index 2-7)
                        // Tablet (md): show tabs 5-8 (index 4-7)
                        // Desktop (lg): show tabs 7-8 (index 6-7)
                        const showOnMobile = index >= 2;
                        const showOnTablet = index >= 4;
                        const showOnDesktop = index >= 6;

                        return (
                          <button
                            key={tab.id}
                            onClick={() => {
                              setActiveTab(tab.id);
                              setIsMoreDropdownOpen(false);
                            }}
                            className={`w-full px-4 py-2.5 text-left text-sm transition-all relative flex items-center justify-between ${activeTab === tab.id
                              ? isDarkMode
                                ? 'bg-neutral-700 text-white'
                                : 'bg-slate-100 text-slate-900'
                              : isDarkMode
                                ? 'text-neutral-400 hover:text-white hover:bg-neutral-700'
                                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                              } ${showOnMobile && !showOnTablet ? 'md:hidden' :
                                showOnTablet && !showOnDesktop ? 'hidden md:block lg:hidden' :
                                  showOnDesktop ? 'hidden lg:block' :
                                    'hidden'
                              }`}
                          >
                            <span>{tab.label}</span>
                            {tabsWithNewContent.includes(tab.id) && (
                              <span className="w-2 h-2 bg-blue-500 rounded-full ml-2"></span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tab Content */}
            <div>
              {/* Product Information Tab */}
              {activeTab === 'info' && (
                <div className="space-y-6">
                  {/* Description Section */}
                  <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        About This Product
                      </h3>
                      {productPageUrl && (
                        <a
                          href={productPageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${isDarkMode
                            ? 'bg-neutral-700 text-white hover:bg-neutral-600 border border-neutral-600'
                            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                            }`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                          View Product Page
                        </a>
                      )}
                    </div>
                    <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                      A comprehensive enterprise solution designed to streamline your business operations with cutting-edge technology and seamless integration capabilities. This powerful platform enables organizations to optimize their workflows, enhance collaboration, and drive measurable results.
                    </p>
                    <p className={`leading-relaxed ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                      Built with modern architecture and backed by industry-leading security standards, this solution scales effortlessly to meet the demands of growing businesses while maintaining peak performance.
                    </p>
                  </div>

                  {/* Suite Applications */}
                  <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}>
                    <h3 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Included Applications
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-100 text-slate-700'
                        }`}>
                        6 Apps
                      </span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        { name: 'Core Platform', description: 'Central management and analytics' },
                        { name: 'Collaboration Tools', description: 'Team communication and file sharing' },
                        { name: 'Project Management', description: 'Task tracking and workflow automation' },
                        { name: 'Customer Portal', description: 'Client-facing interface and support' },
                        { name: 'Reporting Engine', description: 'Advanced analytics and insights' },
                        { name: 'Mobile App', description: 'iOS and Android applications' },
                      ].map((app, index) => (
                        <div
                          key={index}
                          className={`p-4 rounded-xl border transition-all flex items-center gap-4 ${isDarkMode
                            ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                            }`}
                        >
                          {/* Product Logo - Left */}
                          <div className={`w-14 h-14 flex-shrink-0 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                            }`}>
                            <Package className={`w-6 h-6 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                          </div>

                          {/* Title & Description - Middle */}
                          <div className="flex-1 min-w-0">
                            <h3 className={`font-semibold mb-0.5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {app.name}
                            </h3>
                            <p className={`text-sm line-clamp-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              {app.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}>
                    <h3 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Key Features
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                      {[
                        'Cloud-native architecture for maximum scalability',
                        'Enterprise-grade security and compliance',
                        'Real-time collaboration and communication',
                        'Advanced analytics and reporting capabilities',
                        'Customizable workflows and automation',
                        'API access for seamless integrations',
                        'Mobile-first responsive design',
                        '24/7 customer support and training resources',
                      ].map((feature, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${isDarkMode ? 'bg-blue-400' : 'bg-blue-500'
                            }`} />
                          <p className={`${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Sales & Marketing Tab with Version Control */}
              {activeTab === 'sales-marketing' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <p className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                      Everything you need to present, sell, and market this product effectively
                    </p>
                    <div className="flex items-center gap-2">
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
                      <div className="relative group">
                        <button
                          onClick={() => setShowDownloadLog(true)}
                          className={`p-2 rounded-lg transition-colors ${isDarkMode
                            ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                        >
                          <Clock className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                        <div className={`absolute right-0 top-full mt-2 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none z-10 ${isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-800 text-white'
                          }`}>
                          Download Log
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Categorized Sales & Marketing Materials */}
                  {[
                    { id: 'presentation', label: 'Presentation' },
                    { id: 'catalogue', label: 'Catalogue' },
                    { id: 'brochure', label: 'Brochure' },
                    { id: 'proposal-template', label: 'Proposal Template' },
                    { id: 'demo-checklist', label: 'Demo Checklist' },
                    { id: 'other', label: 'Other Materials' }
                  ].map((cat) => {
                    const materials = [...salesMaterials, ...marketingMaterials].filter(m => m.category === cat.id || (!m.category && cat.id === 'other'));
                    if (materials.length === 0) return null;

                    return (
                      <div key={cat.id} className="mb-8 last:mb-0">
                        <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          <div className={`w-1.5 h-6 rounded-full ${isDarkMode ? 'bg-blue-500' : 'bg-blue-600'}`} />
                          {cat.label}
                        </h3>
                        <div className="grid grid-cols-1 gap-4">
                          {materials.map((item) => (
                            <div
                              key={item.id}
                              className={`p-5 rounded-xl border transition-all ${isDarkMode
                                ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600'
                                : 'bg-white border-slate-200 hover:border-slate-300'
                                }`}
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex items-start gap-4 flex-1">
                                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'}`}>
                                    {item.type === 'YouTube' ? (
                                      <Video className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                                    ) : item.type === 'PNG' || item.type === 'JPG' ? (
                                      <Image className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                                    ) : (
                                      <FileText className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                                    )}
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                      <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                        {item.name}
                                      </p>
                                      {item.status === 'approved' && (
                                        <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${isDarkMode
                                          ? 'border-neutral-700 text-neutral-400'
                                          : 'border-slate-300 text-slate-600'
                                          }`}>
                                          <CheckCircle className="w-3 h-3 text-green-600" strokeWidth={2} />
                                          Approved
                                        </div>
                                      )}
                                    </div>
                                    <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                      {item.type === 'YouTube'
                                        ? 'Engaging video content to showcase product value'
                                        : 'Professional resource ready for customer sharing'
                                      }
                                    </p>
                                    <div className={`flex items-center gap-3 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                      <span>{item.type} {item.size ? `• ${item.size}` : ''}</span>
                                      {item.version && <span>v{item.version}</span>}
                                      {item.downloads !== undefined && (
                                        <>
                                          <span>•</span>
                                          <span>{item.downloads} downloads</span>
                                        </>
                                      )}
                                      {item.uploadedBy && (
                                        <>
                                          <span>•</span>
                                          <span>By {item.uploadedBy}</span>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 ml-4">
                                  {item.version && (
                                    <button
                                      onClick={() => {
                                        setSelectedMaterialForVersion(item.id);
                                        setShowVersionHistory(true);
                                      }}
                                      className={`p-2 rounded-lg transition-all ${isDarkMode
                                        ? 'hover:bg-neutral-700 text-neutral-400 hover:text-white'
                                        : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                                        }`}
                                    >
                                      <History className="w-4 h-4" strokeWidth={1.5} />
                                    </button>
                                  )}
                                  <button
                                    className={`p-2 rounded-lg transition-all ${isDarkMode
                                      ? 'hover:bg-neutral-700 text-neutral-400 hover:text-white'
                                      : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                                      }`}
                                  >
                                    {item.type === 'YouTube' ? (
                                      <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                                    ) : (
                                      <Download className="w-4 h-4" strokeWidth={1.5} />
                                    )}
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Social Media Materials Tab */}
              {activeTab === 'social' && (
                <div className="space-y-4">
                  <div className="flex items-start justify-between mb-4">
                    <p className={`mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Fresh content for your social media channels - check back regularly for new posts
                    </p>
                    <button
                      onClick={() => {
                        setAddResourceTab('social');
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {socialMediaPosts.map((post) => (
                      <div
                        key={post.id}
                        className={`rounded-xl border overflow-hidden transition-all group cursor-pointer ${isDarkMode
                          ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600 hover:shadow-xl'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-lg'
                          }`}
                      >
                        <div className={`aspect-video ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'} relative`}>
                          {post.isNew && (
                            <div className="absolute top-3 right-3">
                              <span className="px-3 py-1.5 bg-blue-500 text-white text-xs font-semibold rounded-full shadow-lg">
                                New
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="p-4">
                          <p className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {post.title}
                          </p>
                          <p className={`mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            Ready-to-share content optimized for all social platforms
                          </p>
                          <div className={`flex items-center justify-between pt-3 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                            }`}>
                            <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              {post.date}
                            </span>
                            <div className="flex items-center gap-2">
                              <button className={`p-2 rounded-lg transition-all ${isDarkMode
                                ? 'hover:bg-neutral-700 text-neutral-400 group-hover:text-white'
                                : 'hover:bg-slate-100 text-slate-600 group-hover:text-slate-900'
                                }`}>
                                <Download className="w-4 h-4" strokeWidth={1.5} />
                              </button>
                              <button className={`p-2 rounded-lg transition-all ${isDarkMode
                                ? 'hover:bg-neutral-700 text-neutral-400 group-hover:text-white'
                                : 'hover:bg-slate-100 text-slate-600 group-hover:text-slate-900'
                                }`}>
                                <Share2 className="w-4 h-4" strokeWidth={1.5} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Knowledge Base Tab */}
              {activeTab === 'knowledge' && (
                <div className="space-y-4">
                  <div className="flex items-start justify-between mb-4">
                    <p className={`mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Learn more about the product with comprehensive tutorials and documentation
                    </p>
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
                  <div className="grid grid-cols-1 gap-6">
                    {knowledgeBase.map((item) => (
                      <div key={item.id}>
                        {item.type === 'YouTube Playlist' ? (
                          <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-neutral-800/50 border-neutral-700' : 'bg-slate-50 border-slate-200'}`}>
                            <div className="flex items-center justify-between mb-6">
                              <div className="flex items-center gap-3">
                                <div className={`p-2.5 rounded-xl ${isDarkMode ? 'bg-red-500/10 text-red-400' : 'bg-red-50 text-red-600'}`}>
                                  <Video className="w-6 h-6" strokeWidth={2} />
                                </div>
                                <div>
                                  <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{item.name}</h3>
                                  <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>Master the platform with our curated playlist</p>
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                              {item.videos.map((video: any) => (
                                <div
                                  key={video.id}
                                  className={`group relative flex flex-col rounded-2xl overflow-hidden shadow-lg transition-all border ${isDarkMode ? 'bg-neutral-900 border-neutral-700 hover:border-blue-500/50' : 'bg-white border-slate-200 hover:border-blue-600/30'
                                    }`}
                                >
                                  {/* Iframe Container */}
                                  <div className="aspect-video relative">
                                    <iframe
                                      className="absolute inset-0 w-full h-full"
                                      src={`https://www.youtube.com/embed/${video.id}`}
                                      title={video.title}
                                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                      allowFullScreen
                                    />
                                  </div>

                                  {/* Info Area */}
                                  <div className={`p-4 ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
                                    <h4 className={`text-sm font-bold line-clamp-2 min-h-[40px] leading-snug ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                                      {video.title}
                                    </h4>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="flex justify-center">
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg ${isDarkMode
                                  ? 'bg-neutral-700 text-white hover:bg-neutral-600 border border-neutral-600'
                                  : 'bg-white text-slate-800 hover:bg-slate-50 border border-slate-200'
                                  }`}
                              >
                                Explore More
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            </div>
                          </div>
                        ) : (
                          <div
                            className={`p-5 rounded-xl border transition-all group cursor-pointer ${isDarkMode
                              ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600 hover:shadow-xl'
                              : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                              }`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-4 flex-1">
                                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                                  }`}>
                                  {item.type === 'YouTube' ? (
                                    <Video className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                                  ) : (
                                    <Globe className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                                  )}
                                </div>
                                <div className="flex-1">
                                  <p className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    {item.name}
                                  </p>
                                  <p className={`mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                    {item.type === 'YouTube'
                                      ? 'Step-by-step video tutorials to master product features'
                                      : 'Comprehensive online documentation and support resources'
                                    }
                                  </p>
                                  <p className={isDarkMode ? 'text-neutral-500' : 'text-slate-500'}>
                                    {item.type}
                                  </p>
                                </div>
                              </div>
                              <button className={`p-2.5 rounded-lg transition-all ${isDarkMode
                                ? 'hover:bg-neutral-700 text-neutral-400 group-hover:text-white'
                                : 'hover:bg-slate-100 text-slate-600 group-hover:text-slate-900'
                                }`}>
                                <ExternalLink className="w-5 h-5" strokeWidth={1.5} />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Specs Tab */}
              {activeTab === 'specs' && (
                <div className="space-y-4">
                  <div className="flex items-start justify-between mb-2">
                    <p className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                      Detailed technical specifications and documentation
                    </p>
                    <button
                      onClick={() => {
                        setAddResourceTab('technical');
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

                  {/* Technical Specifications Card */}
                  <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}>
                    <h3 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      System Requirements & Capabilities
                    </h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Deployment', value: 'Cloud (SaaS) / On-Premise' },
                        { label: 'Platforms', value: 'Web, iOS, Android, Windows, macOS' },
                        { label: 'Integrations', value: '500+ pre-built connectors' },
                        { label: 'API', value: 'RESTful API with comprehensive documentation' },
                        { label: 'Data Storage', value: 'Encrypted at rest and in transit' },
                        { label: 'Uptime SLA', value: '99.9% guaranteed availability' },
                      ].map((spec, index) => (
                        <div key={index} className={`flex items-start justify-between gap-4 pb-4 ${index < 5 ? (isDarkMode ? 'border-b border-neutral-700' : 'border-b border-slate-200') : ''
                          }`}>
                          <span className={`font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            {spec.label}
                          </span>
                          <span className={`text-right ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Documents */}
                  <div className="grid grid-cols-1 gap-4">
                    {technicalResources.map((item) => (
                      <div
                        key={item.id}
                        className={`p-5 rounded-xl border transition-all group cursor-pointer ${isDarkMode
                          ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600 hover:shadow-xl'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                          }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4 flex-1">
                            <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                              }`}>
                              <FileText className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                  {item.name}
                                </p>
                                {item.status === 'approved' && (
                                  <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${isDarkMode
                                    ? 'border-neutral-700 text-neutral-400'
                                    : 'border-slate-300 text-slate-600'
                                    }`}>
                                    <CheckCircle className="w-3 h-3 text-green-600" strokeWidth={2} />
                                    Approved
                                  </div>
                                )}
                              </div>
                              <p className={`mb-2 text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                Comprehensive technical information and specifications
                              </p>
                              <div className={`flex items-center gap-3 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                <span>{item.type} • {item.size}</span>
                                <span>v{item.version}</span>
                                <span>•</span>
                                <span>{item.downloads} downloads</span>
                                <span>•</span>
                                <span>By {item.uploadedBy}</span>
                              </div>
                            </div>
                          </div>
                          <button className={`p-2.5 rounded-lg transition-all ${isDarkMode
                            ? 'hover:bg-neutral-700 text-neutral-400 group-hover:text-white'
                            : 'hover:bg-slate-100 text-slate-600 group-hover:text-slate-900'
                            }`}>
                            <Download className="w-5 h-5" strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Release Notes Tab */}
              {activeTab === 'release-notes' && (
                <div className="space-y-4">
                  <div className="flex items-start justify-between mb-4">
                    <p className={`mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Stay updated with the latest product releases and improvements
                    </p>
                    <button
                      onClick={() => {
                        setAddResourceTab('release');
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
                  <div className="space-y-4">
                    {releaseNoteMaterials.map((release, index) => (
                      <div
                        key={index}
                        className={`p-5 rounded-xl border ${isDarkMode
                          ? 'bg-neutral-800 border-neutral-700'
                          : 'bg-white border-slate-200'
                          }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {release.version}
                            </h4>
                            <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                              Released on {release.date}
                            </p>
                          </div>
                          {release.isNew && (
                            <span className="px-2.5 py-1 bg-blue-500 text-white text-xs font-semibold rounded-full">
                              New
                            </span>
                          )}
                        </div>
                        <ul className="space-y-2">
                          {release.changes.map((change: string, changeIndex: number) => (
                            <li key={changeIndex} className="flex items-start gap-2">
                              <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${isDarkMode ? 'bg-neutral-500' : 'bg-slate-400'
                                }`} />
                              <span className={isDarkMode ? 'text-neutral-300' : 'text-slate-700'}>
                                {change}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Pricing Tab */}
              {activeTab === 'pricing' && (
                <div className="space-y-4">
                  <div className="flex items-start justify-between mb-4">
                    <p className={`mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Comprehensive pricing guides and licensing information for your customers
                    </p>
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
                  {/* Categorized Pricing & Licensing Materials */}
                  {[
                    { id: 'pricing-checklist', label: 'Pricing Checklist' },
                    { id: 'licensing-guide', label: 'User Licensing guide' },
                    { id: 'other', label: 'Other Materials' }
                  ].map((cat) => {
                    const materials = licensingMaterials.filter(m => m.category === cat.id || (!m.category && cat.id === 'other'));
                    if (materials.length === 0) return null;

                    return (
                      <div key={cat.id} className="mb-8 last:mb-0">
                        <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          <div className={`w-1.5 h-6 rounded-full ${isDarkMode ? 'bg-blue-500' : 'bg-blue-600'}`} />
                          {cat.label}
                        </h3>
                        <div className="grid grid-cols-1 gap-4">
                          {materials.map((item) => (
                            <div
                              key={item.id}
                              className={`p-5 rounded-xl border transition-all group cursor-pointer ${isDarkMode
                                ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600 hover:shadow-xl'
                                : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                                }`}
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex items-start gap-4 flex-1">
                                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'}`}>
                                    <FileText className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                                  </div>
                                  <div className="flex-1">
                                    <p className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                      {item.name}
                                    </p>
                                    <p className={`mb-2 text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                      {cat.id === 'pricing-checklist'
                                        ? 'Essential pricing criteria and validation steps'
                                        : 'Detailed information about licensing models and compliance'
                                      }
                                    </p>
                                    <div className={`flex items-center gap-3 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                      <span>{item.type} {item.size ? `• ${item.size}` : ''}</span>
                                      {item.version && <span>v{item.version}</span>}
                                    </div>
                                  </div>
                                </div>
                                <button className={`p-2.5 rounded-lg transition-all ${isDarkMode
                                  ? 'hover:bg-neutral-700 text-neutral-400 group-hover:text-white'
                                  : 'hover:bg-slate-100 text-slate-600 group-hover:text-slate-900'
                                  }`}>
                                  <Download className="w-5 h-5" strokeWidth={1.5} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Quick Actions (Sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-4">
              <h3 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Quick Actions
              </h3>

              {/* Demo Account Button */}
              <button
                onClick={() => {
                  // Navigate to demo account login
                  console.log('Opening demo account...');
                }}
                className={`w-full rounded-xl border p-4 transition-all group ${isDarkMode
                  ? 'border-neutral-700 hover:border-neutral-600 hover:shadow-xl bg-neutral-800'
                  : 'border-slate-200 hover:border-slate-300 hover:shadow-lg bg-white'
                  }`}>
                <div className="flex items-start gap-3">
                  <div className={`p-2.5 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                    }`}>
                    <Users className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Demo Account
                    </h4>
                    <p className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                      Explore solution by clicking here
                    </p>
                  </div>
                  <ExternalLink className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform`} strokeWidth={1.5} />
                </div>
              </button>

              <button
                onClick={() => setIsSupademoOpen(true)}
                className={`w-full rounded-xl border overflow-hidden transition-all group relative ${isDarkMode
                  ? 'border-neutral-700 hover:border-neutral-600 hover:shadow-xl'
                  : 'border-slate-200 hover:border-slate-300 hover:shadow-lg'
                  }`}>
                {/* Background Image */}
                <div className={`aspect-video ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'} relative`}>
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      <Play className="w-8 h-8 text-black ml-1" strokeWidth={2} fill="black" />
                    </div>
                  </div>

                  {/* Text Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <h4 className="font-semibold text-white">
                      Interactive Product Tour
                    </h4>
                    <p className="text-white/90 mt-1">
                      Explore all features with guided walkthrough
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Supademo Full Screen Modal */}
      {isSupademoOpen && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-black border-b border-neutral-800">
            <h2 className="text-white font-semibold">
              {productName} - Interactive Tour
            </h2>
            <button
              onClick={() => setIsSupademoOpen(false)}
              className="p-2 rounded-lg hover:bg-neutral-800 text-white transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Supademo Content */}
          <div className="flex-1 flex items-center justify-center bg-neutral-900">
            <div className="text-center p-8">
              <div className="w-20 h-20 rounded-full bg-neutral-800 flex items-center justify-center mx-auto mb-4">
                <Play className="w-10 h-10 text-neutral-400" strokeWidth={1.5} />
              </div>
              <p className="text-neutral-400">
                Supademo viewer would load here
              </p>
              <p className="text-neutral-500 mt-2">
                Interactive product walkthrough with step-by-step guidance
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Share Dialog */}
      {isShareDialogOpen && (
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
                Share Materials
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

            <div className="p-5">
              {/* Prospect Information */}
              <div className="mb-5">
                <h3 className={`text-sm font-medium mb-2.5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Prospect Information
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Name"
                    value={prospectName}
                    onChange={(e) => setProspectName(e.target.value)}
                    className={`px-3 py-2 rounded-lg border text-sm ${isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={prospectEmail}
                    onChange={(e) => setProspectEmail(e.target.value)}
                    className={`px-3 py-2 rounded-lg border text-sm ${isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                  />
                </div>
              </div>

              {/* Select Materials */}
              <div className="mb-5">
                <h3 className={`text-sm font-medium mb-2.5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Select Materials to Share
                </h3>
                <div className="space-y-4">
                  {/* Sales Materials */}
                  <div>
                    <p className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      Sales Materials
                    </p>
                    <div className="space-y-1.5">
                      {salesMaterials.map((item) => (
                        <label
                          key={item.id}
                          className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg border cursor-pointer transition-colors ${selectedShareItems.includes(item.id)
                            ? isDarkMode
                              ? 'border-blue-500 bg-blue-500/10'
                              : 'border-blue-500 bg-blue-50'
                            : isDarkMode
                              ? 'border-neutral-700 hover:bg-neutral-750'
                              : 'border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <input
                              type="checkbox"
                              checked={selectedShareItems.includes(item.id)}
                              onChange={() => toggleShareItem(item.id)}
                              className="w-4 h-4 rounded flex-shrink-0"
                            />
                            <p className={`text-sm font-medium truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {item.name}
                            </p>
                          </div>
                          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border flex-shrink-0 ${isDarkMode ? 'border-neutral-600 bg-neutral-750' : 'border-slate-300 bg-slate-50'
                            }`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${item.type === 'PDF' ? 'bg-red-500' : item.type === 'YouTube' ? 'bg-green-500' : 'bg-blue-500'
                              }`} />
                            <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              {item.type}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Pricing Materials */}
                  <div>
                    <p className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      Pricing & Licensing
                    </p>
                    <div className="space-y-1.5">
                      {licensingMaterials.map((item) => (
                        <label
                          key={item.id}
                          className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg border cursor-pointer transition-colors ${selectedShareItems.includes(item.id)
                            ? isDarkMode
                              ? 'border-blue-500 bg-blue-500/10'
                              : 'border-blue-500 bg-blue-50'
                            : isDarkMode
                              ? 'border-neutral-700 hover:bg-neutral-750'
                              : 'border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <input
                              type="checkbox"
                              checked={selectedShareItems.includes(item.id)}
                              onChange={() => toggleShareItem(item.id)}
                              className="w-4 h-4 rounded flex-shrink-0"
                            />
                            <p className={`text-sm font-medium truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {item.name}
                            </p>
                          </div>
                          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border flex-shrink-0 ${isDarkMode ? 'border-neutral-600 bg-neutral-750' : 'border-slate-300 bg-slate-50'
                            }`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${item.type === 'PDF' ? 'bg-red-500' : 'bg-blue-500'
                              }`} />
                            <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              {item.type}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Marketing Materials */}
                  <div>
                    <p className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      Marketing Materials
                    </p>
                    <div className="space-y-1.5">
                      {marketingMaterials.map((item) => (
                        <label
                          key={item.id}
                          className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg border cursor-pointer transition-colors ${selectedShareItems.includes(item.id)
                            ? isDarkMode
                              ? 'border-blue-500 bg-blue-500/10'
                              : 'border-blue-500 bg-blue-50'
                            : isDarkMode
                              ? 'border-neutral-700 hover:bg-neutral-750'
                              : 'border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <input
                              type="checkbox"
                              checked={selectedShareItems.includes(item.id)}
                              onChange={() => toggleShareItem(item.id)}
                              className="w-4 h-4 rounded flex-shrink-0"
                            />
                            <p className={`text-sm font-medium truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {item.name}
                            </p>
                          </div>
                          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border flex-shrink-0 ${isDarkMode ? 'border-neutral-600 bg-neutral-750' : 'border-slate-300 bg-slate-50'
                            }`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${item.type === 'PNG' ? 'bg-purple-500' : 'bg-blue-500'
                              }`} />
                            <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              {item.type}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="mb-5">
                <h3 className={`text-sm font-medium mb-2.5 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Message (Optional)
                </h3>
                <textarea
                  placeholder="Add a personal message..."
                  value={shareMessage}
                  onChange={(e) => setShareMessage(e.target.value)}
                  rows={3}
                  className={`w-full px-3 py-2 rounded-lg border text-sm resize-none ${isDarkMode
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
                  onClick={handleShare}
                  disabled={!prospectEmail || selectedShareItems.length === 0}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2 ${!prospectEmail || selectedShareItems.length === 0
                    ? isDarkMode
                      ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'bg-black text-white hover:bg-gray-800'
                    }`}
                >
                  <Send className="w-4 h-4" strokeWidth={1.5} />
                  Share Materials
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Version History Modal */}
      {showVersionHistory && selectedMaterialForVersion && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowVersionHistory(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${isDarkMode ? 'bg-neutral-800' : 'bg-white'
            }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Version History
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {salesMaterials.find(m => m.id === selectedMaterialForVersion)?.name}
                </p>
              </div>
              <button
                onClick={() => setShowVersionHistory(false)}
                className={`p-2 rounded-lg transition-colors ${isDarkMode
                  ? 'hover:bg-neutral-700 text-neutral-300'
                  : 'hover:bg-slate-100 text-slate-600'
                  }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6">
              {versionHistory[selectedMaterialForVersion] ? (
                <div className="space-y-4">
                  {versionHistory[selectedMaterialForVersion].map((version, index) => (
                    <div
                      key={version.version}
                      className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                        }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`px-3 py-1 rounded-lg font-mono font-semibold ${index === 0
                            ? 'bg-green-500/10 text-green-600'
                            : isDarkMode
                              ? 'bg-neutral-800 text-neutral-400'
                              : 'bg-slate-100 text-slate-600'
                            }`}>
                            v{version.version}
                          </div>
                          {index === 0 && (
                            <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                              Current
                            </div>
                          )}
                          {version.status === 'approved' ? (
                            <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                              <CheckCircle className="w-3 h-3 text-green-500" strokeWidth={2} />
                              Approved
                            </div>
                          ) : version.status === 'pending' ? (
                            <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                              <AlertCircle className="w-3 h-3 text-orange-500" strokeWidth={2} />
                              Pending
                            </div>
                          ) : (
                            <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                              <X className="w-3 h-3 text-red-500" strokeWidth={2} />
                              Rejected
                            </div>
                          )}
                        </div>
                        {index !== 0 && version.status === 'approved' && (
                          <button
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${isDarkMode
                              ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-neutral-700'
                              : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                              }`}
                          >
                            <RotateCcw className="w-3 h-3" strokeWidth={1.5} />
                            Rollback
                          </button>
                        )}
                      </div>

                      <p className={`text-sm mb-3 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        {version.changes}
                      </p>

                      <div className={`flex items-center gap-4 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        <span>By {version.uploadedBy}</span>
                        <span>•</span>
                        <span>{new Date(version.date).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{version.size}</span>
                      </div>

                      <div className="flex items-center gap-2 mt-4">
                        <button
                          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${isDarkMode
                            ? 'bg-white text-black hover:bg-neutral-200'
                            : 'bg-black text-white hover:bg-gray-800'
                            }`}
                        >
                          <Download className="w-4 h-4" strokeWidth={1.5} />
                          Download v{version.version}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={`text-center py-8 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  No version history available
                </p>
              )}
            </div>
          </div>
        </>
      )}

      {/* Download Log Modal */}
      {showDownloadLog && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowDownloadLog(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${isDarkMode ? 'bg-neutral-800' : 'bg-white'
            }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
              }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Material Download Log
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Track who downloaded materials and when
                </p>
              </div>
              <button
                onClick={() => setShowDownloadLog(false)}
                className={`p-2 rounded-lg transition-colors ${isDarkMode
                  ? 'hover:bg-neutral-700 text-neutral-300'
                  : 'hover:bg-slate-100 text-slate-600'
                  }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6">
              <div className="space-y-2">
                {downloadLog.map((log) => (
                  <div
                    key={log.id}
                    className={`p-4 rounded-xl border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                      }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className={`p-2.5 rounded-lg ${isDarkMode ? 'bg-green-500/10 text-green-400' : 'bg-green-50 text-green-600'
                          }`}>
                          <Download className="w-4 h-4" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className={`font-semibold text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {log.material}
                            </p>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-mono ${isDarkMode ? 'bg-neutral-800 text-neutral-400' : 'bg-slate-100 text-slate-600'
                              }`}>
                              v{log.version}
                            </span>
                          </div>
                          <div className={`flex items-center gap-3 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            <span>{log.partner}</span>
                            <span>•</span>
                            <span>{log.user}</span>
                            <span>•</span>
                            <span>{new Date(log.date).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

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