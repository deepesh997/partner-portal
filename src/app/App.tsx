import React, { useState } from 'react';
import {
  SquarePen, Package, Settings as SettingsIcon, TrendingUp, BookOpen,
  Folder, UserPlus, Users, PanelLeft, ChevronDown, ChevronRight,
  Eye, Trash2, MessageSquare, X, LayoutDashboard, Sparkles, Activity,
  Bell, HeadphonesIcon, Ellipsis, UserCircle, Building2, LogOut,
  Sun, Moon, Plus, Clock, Paperclip, CircleUser, ArrowUp, Search as SearchIcon,
  AlertCircle, CheckCircle, Send, HelpCircle, GraduationCap, Ticket, Upload
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './components/ui/tooltip';
import { NewChat } from './components/pages/NewChat';
import { Search } from './components/pages/Search';
import { Dashboard } from './components/pages/Dashboard';
import { Products } from './components/pages/Products';
import { Operations } from './components/pages/Operations';
import { Growth } from './components/pages/Growth';
import { LearningHub } from './components/pages/LearningHub';
import { Projects } from './components/pages/Projects';
import { Support } from './components/pages/Support';
import { History } from './components/pages/History';
import { Communication } from './components/pages/Communication';
import { MyProfile } from './components/pages/MyProfile';
import { BusinessProfile } from './components/pages/BusinessProfile';
import { Agreements } from './components/pages/Agreements';
import { ProductLifecycle } from './components/pages/ProductLifecycle';
import { PartnerOnboarding } from './components/pages/PartnerOnboarding';
import { TierManagement } from './components/pages/TierManagement';
import { RegionManagement } from './components/pages/RegionManagement';
import { UserManagement } from './components/pages/UserManagement';
import { Settings } from './components/pages/Settings';
import { AddLead } from './components/pages/AddLead';
import { LeadDetail } from './components/pages/LeadDetail';
import { LeadDetailNew } from './components/pages/LeadDetailNew';
import { CategoryManagement } from './components/pages/CategoryManagement';
const logoIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='lucide lucide-hexagon'%3E%3Cpath d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z'/%3E%3C/svg%3E";

export default function App() {
  const [inputValue, setInputValue] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isHeaderMenuOpen, setIsHeaderMenuOpen] = useState(false);
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [activePage, setActivePage] = useState('new-chat');
  const [isChatHistoryExpanded, setIsChatHistoryExpanded] = useState(true);
  const [isWhatNextOpen, setIsWhatNextOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [activeTag, setActiveTag] = useState('');
  const [isPlusMenuOpen, setIsPlusMenuOpen] = useState(false);
  const [isAtMenuOpen, setIsAtMenuOpen] = useState(false);
  const [userType, setUserType] = useState<'partner' | 'rockeye_admin' | 'user'>('partner'); // Set default user type
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  // Support Sidebar States
  const [supportTab, setSupportTab] = useState<'tickets' | 'faq'>('tickets');
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [showChatSupport, setShowChatSupport] = useState(false);
  const [supportSearchQuery, setSupportSearchQuery] = useState('');
  const [selectedSupportProduct, setSelectedSupportProduct] = useState<string>('all');
  const [newTicket, setNewTicket] = useState({
    subject: '',
    category: 'general' as 'general' | 'product' | 'lead' | 'project',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent',
    description: '',
    productId: '',
    leadId: '',
    projectId: '',
    attachments: [] as File[]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      console.log('Submitted:', inputValue);
      setInputValue('');
    }
  };

  const handleLogout = () => {
    console.log('Logging out...');
    // Add logout logic here
    setActivePage('new-chat');
  };

  return (
    <TooltipProvider>
      <div className={`min-h-screen flex ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
        {/* Left Sidebar - Full Height */}
        <div className={`fixed left-0 top-0 h-full transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-[45px]'} z-30 ${isDarkMode ? 'bg-neutral-950 border-r border-neutral-800' : 'bg-white border-r border-slate-200'}`}>
          <div className="flex flex-col h-full pb-3">
            {/* Top Icons */}
            <div className="flex flex-col gap-0.5">
              {/* Logo/Toggle Sidebar - Same line as header */}
              {isSidebarOpen ? (
                <div className="mx-1 h-11 flex items-center justify-between px-2">
                  <button
                    onClick={() => setIsSidebarOpen(false)}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <img src={logoIcon} alt="Logo" className="w-5 h-5" />
                    <span className={`font-medium text-sm ${isDarkMode ? 'text-white' : 'text-black'}`}>ROCKEYE</span>
                  </button>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => setIsSidebarOpen(false)}
                        className={`transition-colors ${isDarkMode ? 'text-neutral-500 hover:text-white' : 'text-slate-400 hover:text-black'}`}
                      >
                        <PanelLeft className="w-5 h-5" strokeWidth={1.5} />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                      <p>Close sidebar</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              ) : (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => setIsSidebarOpen(true)}
                      onMouseEnter={() => setIsLogoHovered(true)}
                      onMouseLeave={() => setIsLogoHovered(false)}
                      className={`mx-1 h-11 flex items-center justify-center transition-colors ${isDarkMode ? 'text-white' : 'text-black'}`}
                    >
                      {isLogoHovered ? (
                        <PanelLeft className="w-5 h-5" strokeWidth={1.5} />
                      ) : (
                        <img src={logoIcon} alt="Logo" className="w-5 h-5" />
                      )}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    <p>Open sidebar</p>
                  </TooltipContent>
                </Tooltip>
              )}

              {/* New Chat */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActivePage('new-chat')}
                    className={`mx-1 ${isSidebarOpen ? 'px-3' : ''} h-9 flex items-center ${isSidebarOpen ? 'gap-2 justify-start' : 'justify-center'} rounded-lg transition-colors ${activePage === 'new-chat'
                        ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-100 text-black'
                        : isDarkMode ? 'text-white hover:bg-neutral-800' : 'text-black hover:bg-slate-100'
                      }`}
                  >
                    <SquarePen className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
                    {isSidebarOpen && <span className="text-sm font-light">New Chat</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>New Chat</p>
                </TooltipContent>
              </Tooltip>

              {/* Products with "New" Badge */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActivePage('products')}
                    className={`mx-1 ${isSidebarOpen ? 'px-3' : ''} h-9 flex items-center ${isSidebarOpen ? 'gap-2 justify-start' : 'justify-center'} rounded-lg transition-colors relative ${activePage === 'products'
                        ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-100 text-black'
                        : isDarkMode ? 'text-white hover:bg-neutral-800' : 'text-black hover:bg-slate-100'
                      }`}
                  >
                    <div className="relative shrink-0">
                      <Package className="w-[18px] h-[18px]" strokeWidth={1.5} />
                      {!isSidebarOpen && (
                        <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                      )}
                    </div>
                    {isSidebarOpen && (
                      <>
                        <span className="text-sm font-light flex-1 text-left">Products</span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${isDarkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                          New
                        </span>
                      </>
                    )}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>Products (New)</p>
                </TooltipContent>
              </Tooltip>

              {/* Lead */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActivePage('operations')}
                    className={`mx-1 ${isSidebarOpen ? 'px-3' : ''} h-9 flex items-center ${isSidebarOpen ? 'gap-2 justify-start' : 'justify-center'} rounded-lg transition-colors ${activePage === 'operations'
                        ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-100 text-black'
                        : isDarkMode ? 'text-white hover:bg-neutral-800' : 'text-black hover:bg-slate-100'
                      }`}
                  >
                    <SettingsIcon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
                    {isSidebarOpen && <span className="text-sm font-light">Lead</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>Lead</p>
                </TooltipContent>
              </Tooltip>

              {/* Communication */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActivePage('communication')}
                    className={`mx-1 ${isSidebarOpen ? 'px-3' : ''} h-9 flex items-center ${isSidebarOpen ? 'gap-2 justify-start' : 'justify-center'} rounded-lg transition-colors ${activePage === 'communication'
                        ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-100 text-black'
                        : isDarkMode ? 'text-white hover:bg-neutral-800' : 'text-black hover:bg-slate-100'
                      }`}
                  >
                    <MessageSquare className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
                    {isSidebarOpen && <span className="text-sm font-light">Communication</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>Communication</p>
                </TooltipContent>
              </Tooltip>

              {/* Projects */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActivePage('projects')}
                    className={`mx-1 ${isSidebarOpen ? 'px-3' : ''} h-9 flex items-center ${isSidebarOpen ? 'gap-2 justify-start' : 'justify-center'} rounded-lg transition-colors ${activePage === 'projects'
                        ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-100 text-black'
                        : isDarkMode ? 'text-white hover:bg-neutral-800' : 'text-black hover:bg-slate-100'
                      }`}
                  >
                    <Folder className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
                    {isSidebarOpen && <span className="text-sm font-light">Projects</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>Projects</p>
                </TooltipContent>
              </Tooltip>

              {/* Partner Management */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActivePage('partner-onboarding')}
                    className={`mx-1 ${isSidebarOpen ? 'px-3' : ''} h-9 flex items-center ${isSidebarOpen ? 'gap-2 justify-start' : 'justify-center'} rounded-lg transition-colors ${activePage === 'partner-onboarding'
                        ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-100 text-black'
                        : isDarkMode ? 'text-white hover:bg-neutral-800' : 'text-black hover:bg-slate-100'
                      }`}
                  >
                    <UserPlus className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
                    {isSidebarOpen && <span className="text-sm font-light">Partner Management</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>Partner Management</p>
                </TooltipContent>
              </Tooltip>

              {/* User Management */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActivePage('user-management')}
                    className={`mx-1 ${isSidebarOpen ? 'px-3' : ''} h-9 flex items-center ${isSidebarOpen ? 'gap-2 justify-start' : 'justify-center'} rounded-lg transition-colors ${activePage === 'user-management'
                        ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-100 text-black'
                        : isDarkMode ? 'text-white hover:bg-neutral-800' : 'text-black hover:bg-slate-100'
                      }`}
                  >
                    <Users className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
                    {isSidebarOpen && <span className="text-sm font-light">User Management</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>User Management</p>
                </TooltipContent>
              </Tooltip>

              {/* Category Management */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActivePage('category-management')}
                    className={`mx-1 ${isSidebarOpen ? 'px-3' : ''} h-9 flex items-center ${isSidebarOpen ? 'gap-2 justify-start' : 'justify-center'} rounded-lg transition-colors ${activePage === 'category-management'
                        ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-100 text-black'
                        : isDarkMode ? 'text-white hover:bg-neutral-800' : 'text-black hover:bg-slate-100'
                      }`}
                  >
                    <Folder className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
                    {isSidebarOpen && <span className="text-sm font-light">Category Management</span>}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>Category Management</p>
                </TooltipContent>
              </Tooltip>
            </div>

            {/* Spacer to push bottom items */}
            <div className="flex-1" />

            {/* Bottom Section - Your Chat */}
            <div className="flex flex-col gap-0.5 mb-2">
              {/* Your Chat - Collapsible Section */}
              {isSidebarOpen && (
                <div className="mx-1">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setIsChatHistoryExpanded(!isChatHistoryExpanded)}
                      className={`flex-1 px-3 h-9 flex items-center gap-2 justify-start rounded-lg transition-colors ${isDarkMode ? 'text-neutral-400 hover:bg-neutral-800 hover:text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-black'}`}
                    >
                      {isChatHistoryExpanded ? (
                        <ChevronDown className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                      ) : (
                        <ChevronRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                      )}
                      <span className="text-sm font-light">Your Chat</span>
                    </button>
                    <div className="flex items-center gap-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button className={`p-1 rounded transition-colors ${isDarkMode ? 'text-neutral-500 hover:bg-neutral-800 hover:text-white' : 'text-slate-400 hover:bg-slate-100 hover:text-black'}`}>
                            <Eye className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent side="right">
                          <p>View all chats</p>
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button className={`p-1 rounded transition-colors ${isDarkMode ? 'text-neutral-500 hover:bg-neutral-800 hover:text-white' : 'text-slate-400 hover:bg-slate-100 hover:text-black'}`}>
                            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent side="right">
                          <p>Clear chat history</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </div>

                  {/* Expandable Chat History */}
                  {isChatHistoryExpanded && (
                    <div className="mt-0.5 flex flex-col gap-0.5">
                      <div className="group relative">
                        <button
                          onClick={() => setActivePage('history')}
                          className={`w-full px-3 h-9 flex items-center gap-2 justify-start rounded-lg transition-colors ${activePage === 'history'
                              ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-100 text-black'
                              : isDarkMode ? 'text-neutral-400 hover:bg-neutral-800 hover:text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-black'
                            }`}
                        >
                          <MessageSquare className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
                          <span className="text-sm font-light truncate">Q4 Partnership Strategy</span>
                        </button>
                        <button className={`absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-500 hover:text-white' : 'hover:bg-slate-200 text-slate-400 hover:text-black'}`}>
                          <X className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                      </div>
                      <div className="group relative">
                        <button
                          className={`w-full px-3 h-9 flex items-center gap-2 justify-start rounded-lg transition-colors ${isDarkMode ? 'text-neutral-400 hover:bg-neutral-800 hover:text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-black'}`}
                        >
                          <MessageSquare className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
                          <span className="text-sm font-light truncate">Product Launch Plan</span>
                        </button>
                        <button className={`absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-500 hover:text-white' : 'hover:bg-slate-200 text-slate-400 hover:text-black'}`}>
                          <X className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                      </div>
                      <div className="group relative">
                        <button
                          className={`w-full px-3 h-9 flex items-center gap-2 justify-start rounded-lg transition-colors ${isDarkMode ? 'text-neutral-400 hover:bg-neutral-800 hover:text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-black'}`}
                        >
                          <MessageSquare className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
                          <span className="text-sm font-light truncate">CRM Integration</span>
                        </button>
                        <button className={`absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-500 hover:text-white' : 'hover:bg-slate-200 text-slate-400 hover:text-black'}`}>
                          <X className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-[45px]'}`}>
          {/* Header - Full width, doesn't shift with right sidebar */}
          <header className={`sticky top-0 z-30 h-[45px] flex items-center justify-between px-3 ${isDarkMode ? 'bg-neutral-950 border-b border-neutral-700' : 'bg-white border-b border-slate-100'}`}>
            <div className="flex items-center gap-3">
              <h1 className={`text-xl font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>Partner Portal</h1>
              <button
                onClick={() => setActivePage('dashboard')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${activePage === 'dashboard'
                    ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-900 text-white'
                    : isDarkMode ? 'bg-neutral-800 text-neutral-300 hover:text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
              >
                <LayoutDashboard className="w-4 h-4" strokeWidth={1.5} />
                <span>Dashboard</span>
              </button>
            </div>
            <div className="flex items-center gap-4 relative">
              {/* AI Assistant - Icon with text */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setIsAIAssistantOpen(!isAIAssistantOpen)}
                    className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${isDarkMode ? 'text-white hover:bg-neutral-800' : 'text-black hover:bg-slate-100'}`}
                  >
                    <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                    <span>AI Assistant</span>
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>AI Assistant</p>
                </TooltipContent>
              </Tooltip>

              {/* What Next - Icon with text */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setIsWhatNextOpen(!isWhatNextOpen)}
                    className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${isDarkMode ? 'text-white hover:bg-neutral-800' : 'text-black hover:bg-slate-100'}`}
                  >
                    <Activity className="w-5 h-5" strokeWidth={1.5} />
                    <span>What Next</span>
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>What Next</p>
                </TooltipContent>
              </Tooltip>

              {/* Notification - Icon only with badge */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                    className={`relative transition-colors ${isDarkMode ? 'text-white hover:text-neutral-300' : 'text-black hover:text-slate-600'}`}
                  >
                    <Bell className="w-5 h-5" strokeWidth={1.5} />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Notifications</p>
                </TooltipContent>
              </Tooltip>

              {/* Support - Icon only */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setIsSupportOpen(!isSupportOpen)}
                    className={`transition-colors ${isDarkMode ? 'text-white hover:text-neutral-300' : 'text-black hover:text-slate-600'}`}
                  >
                    <HeadphonesIcon className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Support</p>
                </TooltipContent>
              </Tooltip>

              {/* Menu */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setIsHeaderMenuOpen(!isHeaderMenuOpen)}
                    className={`transition-colors ${isDarkMode ? 'text-white hover:text-neutral-300' : 'text-black hover:text-slate-600'}`}
                  >
                    <Ellipsis className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>More options</p>
                </TooltipContent>
              </Tooltip>

              {/* Header Menu Dropdown */}
              {isHeaderMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsHeaderMenuOpen(false)}
                  />
                  <div className={`absolute top-full right-0 mt-2 w-56 rounded-xl shadow-lg border py-1 z-20 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                    {/* My Profile */}
                    <button
                      onClick={() => {
                        setIsHeaderMenuOpen(false);
                        setActivePage('my-profile');
                      }}
                      className={`w-full px-4 py-2 text-left text-[13px] font-normal transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                    >
                      <UserCircle className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                      <span className={isDarkMode ? 'text-neutral-200' : 'text-slate-700'}>
                        My Profile
                      </span>
                    </button>

                    {/* Business Profile */}
                    <button
                      onClick={() => {
                        setIsHeaderMenuOpen(false);
                        setActivePage('business-profile');
                      }}
                      className={`w-full px-4 py-2 text-left text-[13px] font-normal transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                    >
                      <Building2 className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                      <span className={isDarkMode ? 'text-neutral-200' : 'text-slate-700'}>
                        Business Profile
                      </span>
                    </button>

                    {/* Settings */}
                    <button
                      onClick={() => {
                        setIsHeaderMenuOpen(false);
                        setActivePage('settings');
                      }}
                      className={`w-full px-4 py-2 text-left text-[13px] font-normal transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                    >
                      <SettingsIcon className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                      <span className={isDarkMode ? 'text-neutral-200' : 'text-slate-700'}>
                        Settings
                      </span>
                    </button>

                    <div className={`my-1 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`} />

                    {/* Dark Mode */}
                    <button
                      onClick={() => {
                        setIsDarkMode(!isDarkMode);
                        setIsHeaderMenuOpen(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-[13px] font-normal transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                    >
                      {isDarkMode ? (
                        <>
                          <Sun className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                          <span className={isDarkMode ? 'text-neutral-200' : 'text-slate-700'}>Dark Mode</span>
                        </>
                      ) : (
                        <>
                          <Moon className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                          <span className={isDarkMode ? 'text-neutral-200' : 'text-slate-700'}>Dark Mode</span>
                        </>
                      )}
                    </button>

                    <div className={`my-1 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`} />

                    {/* Logout */}
                    <button
                      onClick={() => {
                        setIsHeaderMenuOpen(false);
                        handleLogout();
                      }}
                      className={`w-full px-4 py-2 text-left text-[13px] font-normal transition-colors flex items-center gap-3 ${isDarkMode
                          ? 'hover:bg-red-500/10 text-red-400'
                          : 'hover:bg-red-50 text-red-600'
                        }`}
                    >
                      <LogOut className="w-5 h-5" strokeWidth={1.5} />
                      <span>Logout</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </header>

          {/* Page Content - Shifts with right sidebar */}
          <div className={`flex-1 transition-all duration-300 ${isNotificationOpen || isAIAssistantOpen || isWhatNextOpen || isSupportOpen ? 'mr-96' : 'mr-0'}`}>
            {activePage === 'new-chat' && <NewChat isDarkMode={isDarkMode} />}
            {activePage === 'search' && <Search isDarkMode={isDarkMode} />}
            {activePage === 'dashboard' && <Dashboard isDarkMode={isDarkMode} />}
            {activePage === 'products' && <Products isDarkMode={isDarkMode} />}
            {activePage === 'operations' && <Operations isDarkMode={isDarkMode} onNavigate={setActivePage} />}
            {activePage === 'add-lead' && <AddLead isDarkMode={isDarkMode} onBack={() => setActivePage('operations')} />}
            {activePage === 'lead-detail' && <LeadDetailNew isDarkMode={isDarkMode} onNavigate={setActivePage} />}
            {activePage === 'growth' && <Growth isDarkMode={isDarkMode} />}
            {activePage === 'learning-hub' && <LearningHub isDarkMode={isDarkMode} />}
            {activePage === 'communication' && <Communication isDarkMode={isDarkMode} userType={userType} />}
            {activePage === 'projects' && <Projects isDarkMode={isDarkMode} userType={userType} />}
            {activePage === 'support' && <Support isDarkMode={isDarkMode} onNavigate={setActivePage} />}
            {activePage === 'history' && <History isDarkMode={isDarkMode} />}
            {activePage === 'my-profile' && <MyProfile isDarkMode={isDarkMode} onLogout={handleLogout} />}
            {activePage === 'business-profile' && <BusinessProfile isDarkMode={isDarkMode} />}
            {activePage === 'agreements' && <Agreements isDarkMode={isDarkMode} />}
            {activePage === 'product-lifecycle' && <ProductLifecycle isDarkMode={isDarkMode} onBack={() => setActivePage('operations')} />}
            {activePage === 'partner-onboarding' && <PartnerOnboarding isDarkMode={isDarkMode} onNavigate={setActivePage} />}
            {activePage === 'tier-management' && <TierManagement isDarkMode={isDarkMode} onNavigate={setActivePage} />}
            {activePage === 'region-management' && <RegionManagement isDarkMode={isDarkMode} onNavigate={setActivePage} />}
            {activePage === 'user-management' && <UserManagement isDarkMode={isDarkMode} userType="rockeye_admin" />}
            {activePage === 'category-management' && <CategoryManagement isDarkMode={isDarkMode} />}
            {activePage === 'settings' && <Settings isDarkMode={isDarkMode} onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} />}
          </div>
        </div>

        {/* Notification Right Sidebar */}
        {isNotificationOpen && (
          <div className={`fixed right-0 top-[45px] h-[calc(100vh-45px)] w-96 z-50 shadow-2xl transform transition-all duration-300 ${isDarkMode ? 'bg-neutral-950 border-l border-neutral-800' : 'bg-white border-l border-slate-200'}`}>
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className={`h-[45px] flex items-center justify-between px-4 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5" strokeWidth={1.5} />
                  <h2 className={`font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>Notifications</h2>
                </div>
                <button
                  onClick={() => setIsNotificationOpen(false)}
                  className={`transition-colors ${isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-400 hover:text-black'}`}
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>



              {/* Notification List */}
              <div className="flex-1 overflow-y-auto">
                {/* Today Section */}
                <div className={`px-4 py-2 text-xs font-medium ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  Today
                </div>

                {/* Unread Notification - Partner Inquiry */}
                <div
                  onClick={() => {
                    setActivePage('communication');
                    setIsNotificationOpen(false);
                  }}
                  className={`px-4 py-4 border-l-2 border-blue-500 transition-colors cursor-pointer ${isDarkMode ? 'bg-neutral-900/50 hover:bg-neutral-900' : 'bg-blue-50 hover:bg-blue-100/70'}`}
                >
                  <div className="flex gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isDarkMode ? 'bg-blue-500/20' : 'bg-blue-100'}`}>
                      <CircleUser className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className={`font-medium text-sm ${isDarkMode ? 'text-white' : 'text-black'}`}>New Partner Inquiry</p>
                        <span className={`text-xs shrink-0 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>2m</span>
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        <span className="font-medium">John Smith</span> from Acme Corp requested partnership information
                      </p>
                      <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Click to view full message
                      </p>
                    </div>
                  </div>
                </div>

                {/* Unread Notification - Deal Update */}
                <div
                  onClick={() => {
                    setActivePage('communication');
                    setIsNotificationOpen(false);
                  }}
                  className={`px-4 py-4 border-l-2 border-green-500 transition-colors cursor-pointer ${isDarkMode ? 'bg-neutral-900/50 hover:bg-neutral-900' : 'bg-green-50 hover:bg-green-100/70'}`}
                >
                  <div className="flex gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isDarkMode ? 'bg-green-500/20' : 'bg-green-100'}`}>
                      <Activity className={`w-4 h-4 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className={`font-medium text-sm ${isDarkMode ? 'text-white' : 'text-black'}`}>Deal Progress</p>
                        <span className={`text-xs shrink-0 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>1h</span>
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        <span className="font-medium">GlobalTech Partnership</span> moved to final negotiation stage
                      </p>
                      <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Click to view full message
                      </p>
                    </div>
                  </div>
                </div>

                {/* Read Notification - Meeting */}
                <div
                  onClick={() => {
                    setActivePage('communication');
                    setIsNotificationOpen(false);
                  }}
                  className={`px-4 py-4 transition-colors cursor-pointer ${isDarkMode ? 'hover:bg-neutral-900/30' : 'hover:bg-slate-50'}`}
                >
                  <div className="flex gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-100'}`}>
                      <Clock className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className={`font-medium text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>Upcoming Meeting</p>
                        <span className={`text-xs shrink-0 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>3h</span>
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Quarterly business review scheduled for tomorrow at 2:00 PM
                      </p>
                      <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`}>
                        Click to view full message
                      </p>
                    </div>
                  </div>
                </div>

                {/* Yesterday Section */}
                <div className={`px-4 py-2 text-xs font-medium ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  Yesterday
                </div>

                {/* Read Notification - Document */}
                <div
                  onClick={() => {
                    setActivePage('communication');
                    setIsNotificationOpen(false);
                  }}
                  className={`px-4 py-4 transition-colors cursor-pointer ${isDarkMode ? 'hover:bg-neutral-900/30' : 'hover:bg-slate-50'}`}
                >
                  <div className="flex gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-100'}`}>
                      <Paperclip className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className={`font-medium text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>Document Shared</p>
                        <span className={`text-xs shrink-0 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>1d</span>
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        <span className="font-medium">Sarah Johnson</span> shared Q4 Performance Report
                      </p>
                      <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`}>
                        Click to view full message
                      </p>
                    </div>
                  </div>
                </div>

                {/* Read Notification - System */}
                <div
                  onClick={() => {
                    setActivePage('communication');
                    setIsNotificationOpen(false);
                  }}
                  className={`px-4 py-4 transition-colors cursor-pointer ${isDarkMode ? 'hover:bg-neutral-900/30' : 'hover:bg-slate-50'}`}
                >
                  <div className="flex gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-100'}`}>
                      <Bell className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className={`font-medium text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>Task Completed</p>
                        <span className={`text-xs shrink-0 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>1d</span>
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Contract review for TechStart Inc. has been completed
                      </p>
                      <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`}>
                        Click to view full message
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className={`px-4 py-3 border-t ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
                <button
                  onClick={() => {
                    setActivePage('communication');
                    setIsNotificationOpen(false);
                  }}
                  className={`w-full py-2 text-sm font-medium transition-colors ${isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
                >
                  View all notifications
                </button>
              </div>
            </div>
          </div>
        )}

        {/* AI Assistant Right Sidebar */}
        {isAIAssistantOpen && (
          <div className={`fixed right-0 top-[45px] h-[calc(100vh-45px)] w-96 z-50 shadow-2xl transform transition-transform duration-300 ${isDarkMode ? 'bg-neutral-950 border-l border-neutral-800' : 'bg-white border-l border-slate-200'}`}>
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className={`h-[45px] flex items-center justify-between px-4 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                  <h2 className={`font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>AI Assistant</h2>
                </div>
                <button
                  onClick={() => setIsAIAssistantOpen(false)}
                  className={`transition-colors ${isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-400 hover:text-black'}`}
                >
                  <PanelLeft className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* AI Assistant Content */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className={`mb-4 p-4 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                  <p className={`text-sm mb-3 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>How can I help you today?</p>
                  <div className="space-y-2">
                    <button className={`w-full text-left p-3 rounded-lg text-sm transition-colors ${isDarkMode ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200' : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'}`}>
                      Summarize recent partner activities
                    </button>
                    <button className={`w-full text-left p-3 rounded-lg text-sm transition-colors ${isDarkMode ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200' : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'}`}>
                      Draft follow-up email
                    </button>
                    <button className={`w-full text-left p-3 rounded-lg text-sm transition-colors ${isDarkMode ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200' : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'}`}>
                      Analyze deal pipeline
                    </button>
                  </div>
                </div>

                <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                  <p className={`text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>Recent Insights</p>
                  <div className="space-y-3">
                    <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      <p className="mb-1">• 3 partners require follow-up this week</p>
                      <p className="mb-1">• Q4 revenue is trending 15% above target</p>
                      <p>• 2 contracts pending signature</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Assistant Input */}
              <div className={`p-4 border-t ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
                <div className={`flex items-center gap-2 px-4 py-2.5 border rounded-full ${isDarkMode ? 'border-neutral-700 bg-neutral-900' : 'border-slate-300 bg-white'}`}>
                  <input
                    type="text"
                    placeholder="Ask AI Assistant..."
                    className={`flex-1 bg-transparent border-none outline-none text-sm ${isDarkMode ? 'text-neutral-200 placeholder:text-neutral-500' : 'text-slate-700 placeholder:text-slate-400'}`}
                  />
                  <button className={`transition-colors ${isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-400 hover:text-black'}`}>
                    <ArrowUp className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* What Next Right Sidebar */}
        {isWhatNextOpen && (
          <div className={`fixed right-0 top-[45px] h-[calc(100vh-45px)] w-96 z-50 shadow-2xl transform transition-transform duration-300 ${isDarkMode ? 'bg-neutral-950 border-l border-neutral-800' : 'bg-white border-l border-slate-200'}`}>
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className={`h-[45px] flex items-center justify-between px-4 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5" strokeWidth={1.5} />
                  <h2 className={`font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>What Next</h2>
                </div>
                <button
                  onClick={() => setIsWhatNextOpen(false)}
                  className={`transition-colors ${isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-400 hover:text-black'}`}
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* What Next Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {/* AI Suggestions */}
                <div className="mb-4">
                  <h3 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>AI Recommendations</h3>

                  {/* Recommendation Card */}
                  <div className={`mb-3 p-4 rounded-lg border transition-colors ${isDarkMode ? 'bg-neutral-900 border-orange-500/30' : 'bg-orange-50 border-orange-200'}`}>
                    <div className="flex items-start gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isDarkMode ? 'bg-orange-500/20' : 'bg-orange-100'}`}>
                        <Users className={`w-4 h-4 ${isDarkMode ? 'text-orange-400' : 'text-orange-600'}`} strokeWidth={2} />
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-black'}`}>Follow up with TechStart Inc.</p>
                        <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Lead contacted 3 days ago</p>
                      </div>
                    </div>
                    <button className={`px-3 py-1.5 rounded-md text-xs font-medium ${isDarkMode ? 'bg-orange-500 text-white' : 'bg-orange-600 text-white'}`}>
                      Send Follow-up
                    </button>
                  </div>
                </div>

                {/* Activity Planning */}
                <div className="mt-6">
                  <h3 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Your Schedule</h3>
                  <div className="space-y-3">
                    <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>Partner Review Meeting</p>
                      <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Today at 2:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Support Right Sidebar */}
        {isSupportOpen && (
          <div className={`fixed right-0 top-[45px] h-[calc(100vh-45px)] w-96 z-50 shadow-2xl transform transition-transform duration-300 ${isDarkMode ? 'bg-neutral-950 border-l border-neutral-800' : 'bg-white border-l border-slate-200'}`}>
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className={`h-[45px] flex items-center justify-between px-4 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
                <div className="flex items-center gap-2">
                  <HeadphonesIcon className="w-5 h-5" strokeWidth={1.5} />
                  <h2 className={`font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>Support</h2>
                </div>
                <button
                  onClick={() => setIsSupportOpen(false)}
                  className={`transition-colors ${isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-400 hover:text-black'}`}
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* Support Navigation */}
              <div className={`flex gap-2 px-4 py-3 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
                <button
                  onClick={() => setSupportTab('tickets')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${supportTab === 'tickets'
                      ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-900 text-white'
                      : isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-600 hover:text-black'
                    }`}
                >
                  Tickets
                </button>
                <button
                  onClick={() => setSupportTab('faq')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${supportTab === 'faq'
                      ? isDarkMode ? 'bg-neutral-800 text-white' : 'bg-slate-900 text-white'
                      : isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-600 hover:text-black'
                    }`}
                >
                  FAQ
                </button>
              </div>

              {/* Support Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {supportTab === 'tickets' && (
                  <>
                    <button
                      onClick={() => setShowNewTicketModal(true)}
                      className={`w-full mb-4 p-4 rounded-lg border-2 border-dashed flex items-center justify-center gap-2 transition-colors ${isDarkMode
                          ? 'border-neutral-700 text-neutral-400 hover:border-neutral-600 hover:text-neutral-300'
                          : 'border-slate-300 text-slate-600 hover:border-slate-400 hover:text-slate-700'
                        }`}
                    >
                      <Plus className="w-5 h-5" strokeWidth={1.5} />
                      <span className="font-medium">Open New Ticket</span>
                    </button>

                    {/* Recent Tickets */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className={`text-sm font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Recent Tickets</h3>
                        <button
                          onClick={() => {
                            setActivePage('support');
                            setIsSupportOpen(false);
                          }}
                          className={`text-xs font-medium transition-colors ${isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                            }`}
                        >
                          View all
                        </button>
                      </div>
                      <div className="space-y-2">
                        <div
                          onClick={() => {
                            setActivePage('communication');
                            setIsSupportOpen(false);
                          }}
                          className={`p-3 rounded-lg cursor-pointer transition-colors ${isDarkMode ? 'bg-neutral-900 hover:bg-neutral-800' : 'bg-slate-50 hover:bg-slate-100'
                            }`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>
                              Unable to export reports
                            </p>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs border border-green-200 text-green-600 bg-green-50 shrink-0">
                              <MessageSquare className="w-3 h-3" strokeWidth={2} />
                              Replied
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border ${isDarkMode ? 'border-neutral-600 text-neutral-300' : 'border-slate-200 text-slate-600'
                              }`}>
                              <Package className="w-3 h-3" strokeWidth={1.5} />
                              Inventory & Warehouse
                            </span>
                            <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-400'}>
                              TKT-2024-0342
                            </span>
                          </div>
                        </div>

                        <div
                          onClick={() => {
                            setActivePage('communication');
                            setIsSupportOpen(false);
                          }}
                          className={`p-3 rounded-lg cursor-pointer transition-colors ${isDarkMode ? 'bg-neutral-900 hover:bg-neutral-800' : 'bg-slate-50 hover:bg-slate-100'
                            }`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>
                              Help with Q4 Partnership Strategy
                            </p>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs border border-blue-200 text-blue-600 bg-blue-50 shrink-0">
                              <AlertCircle className="w-3 h-3" strokeWidth={2} />
                              Open
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border ${isDarkMode ? 'border-neutral-600 text-neutral-300' : 'border-slate-200 text-slate-600'
                              }`}>
                              <Ticket className="w-3 h-3" strokeWidth={1.5} />
                              Project
                            </span>
                            <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-400'}>
                              TKT-2024-0338
                            </span>
                          </div>
                        </div>

                        <div
                          onClick={() => {
                            setActivePage('communication');
                            setIsSupportOpen(false);
                          }}
                          className={`p-3 rounded-lg cursor-pointer transition-colors ${isDarkMode ? 'bg-neutral-900 hover:bg-neutral-800' : 'bg-slate-50 hover:bg-slate-100'
                            }`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>
                              Mobile app login issue
                            </p>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs border border-gray-200 text-gray-600 bg-gray-50 shrink-0">
                              <CheckCircle className="w-3 h-3" strokeWidth={2} />
                              Closed
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border ${isDarkMode ? 'border-neutral-600 text-neutral-300' : 'border-slate-200 text-slate-600'
                              }`}>
                              <Package className="w-3 h-3" strokeWidth={1.5} />
                              Smart Station
                            </span>
                            <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-400'}>
                              TKT-2024-0321
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {supportTab === 'faq' && (
                  <>
                    {/* FAQ Search */}
                    <div className="mb-4">
                      <div className="relative">
                        <SearchIcon className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-400'
                          }`} strokeWidth={1.5} />
                        <input
                          type="text"
                          placeholder="Search FAQs..."
                          value={supportSearchQuery}
                          onChange={(e) => setSupportSearchQuery(e.target.value)}
                          className={`w-full pl-10 pr-4 py-2 rounded-lg text-sm border ${isDarkMode
                              ? 'bg-neutral-800 border-neutral-700 text-white placeholder-neutral-400'
                              : 'bg-white border-slate-200 text-black placeholder-slate-400'
                            }`}
                        />
                      </div>
                    </div>

                    {/* Product Filter */}
                    <div className="mb-4">
                      <select
                        value={selectedSupportProduct}
                        onChange={(e) => setSelectedSupportProduct(e.target.value)}
                        className={`w-full px-3 py-2 rounded-lg text-sm border ${isDarkMode
                            ? 'bg-neutral-800 border-neutral-700 text-white'
                            : 'bg-white border-slate-200 text-black'
                          }`}
                      >
                        <option value="all">All Products</option>
                        <optgroup label="Suites">
                          <option value="oil-gas">Oil & Gas Downs Stream</option>
                          <option value="manufacturing">Manufacturing Suite</option>
                          <option value="business">Business Suite</option>
                          <option value="supply-chain">Supply Chain Suite</option>
                        </optgroup>
                        <optgroup label="Solutions">
                          <option value="financial">Financial Accounting</option>
                          <option value="hr">Human Resource</option>
                          <option value="procurement">Procurement</option>
                          <option value="inventory">Inventory & Warehouse</option>
                          <option value="production">Production</option>
                          <option value="transport">Transport Management</option>
                          <option value="sales-invoicing">Sales & Invoicing</option>
                          <option value="maintenance">Maintenance & Service</option>
                          <option value="sales-distribution">Sales & Distribution [Oil & Gas]</option>
                          <option value="fluid-terminal">Fluid Terminal Management</option>
                          <option value="smart-station">Smart Station</option>
                        </optgroup>
                        <optgroup label="Utilities">
                          <option value="vehicle">Vehicle Tracking</option>
                          <option value="remote">Remote Assist</option>
                          <option value="document">Document Management</option>
                          <option value="attendance">Attendance Management</option>
                          <option value="visitor">Visitor Management</option>
                          <option value="asset">Asset Management</option>
                        </optgroup>
                      </select>
                    </div>

                    {/* FAQ List */}
                    <div className="space-y-3">
                      <details className={`rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-white border-slate-200'
                        }`}>
                        <summary className={`p-3 cursor-pointer list-none ${isDarkMode ? 'hover:bg-neutral-800' : 'hover:bg-slate-50'
                          } transition-colors rounded-lg`}>
                          <div className="flex items-start justify-between">
                            <p className={`text-sm font-medium pr-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
                              How do I configure workflows?
                            </p>
                            <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isDarkMode ? 'text-neutral-400' : 'text-slate-400'
                              }`} strokeWidth={1.5} />
                          </div>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            Production
                          </span>
                        </summary>
                        <div className={`px-3 pb-3 pt-2 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                          }`}>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            Navigate to Settings → Production → Work Orders to configure approval workflows, BOM management, and production scheduling rules.
                          </p>
                        </div>
                      </details>

                      <details className={`rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-white border-slate-200'
                        }`}>
                        <summary className={`p-3 cursor-pointer list-none ${isDarkMode ? 'hover:bg-neutral-800' : 'hover:bg-slate-50'
                          } transition-colors rounded-lg`}>
                          <div className="flex items-start justify-between">
                            <p className={`text-sm font-medium pr-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
                              What are system requirements?
                            </p>
                            <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isDarkMode ? 'text-neutral-400' : 'text-slate-400'
                              }`} strokeWidth={1.5} />
                          </div>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            Smart Station
                          </span>
                        </summary>
                        <div className={`px-3 pb-3 pt-2 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                          }`}>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            Modern web browser, 4GB RAM minimum, 5 Mbps internet. Mobile: iOS 13+ or Android 8.0+, 100MB storage. Supports fuel pump integration.
                          </p>
                        </div>
                      </details>

                      <details className={`rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-white border-slate-200'
                        }`}>
                        <summary className={`p-3 cursor-pointer list-none ${isDarkMode ? 'hover:bg-neutral-800' : 'hover:bg-slate-50'
                          } transition-colors rounded-lg`}>
                          <div className="flex items-start justify-between">
                            <p className={`text-sm font-medium pr-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
                              How to export compliance reports?
                            </p>
                            <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isDarkMode ? 'text-neutral-400' : 'text-slate-400'
                              }`} strokeWidth={1.5} />
                          </div>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            Inventory & Warehouse
                          </span>
                        </summary>
                        <div className={`px-3 pb-3 pt-2 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                          }`}>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            Go to Reports → Inventory Reports, select date range and warehouse location, then click Export. Choose PDF, Excel, or CSV format.
                          </p>
                        </div>
                      </details>
                    </div>

                    <button
                      onClick={() => {
                        setActivePage('support');
                        setIsSupportOpen(false);
                      }}
                      className={`w-full mt-4 py-2 text-sm font-medium transition-colors ${isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                        }`}
                    >
                      View all FAQs
                    </button>
                  </>
                )}
              </div>

              {/* Support Chat */}
              <div className={`p-4 border-t ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
                <button
                  onClick={() => setShowChatSupport(true)}
                  className={`w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors ${isDarkMode ? 'bg-blue-500 hover:bg-blue-600 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                >
                  <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                  <span>Chat with Support</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* New Ticket Modal */}
        {showNewTicketModal && (
          <>
            <div className="fixed inset-0 bg-black/50 z-[60]" onClick={() => setShowNewTicketModal(false)} />
            <div className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-[60] rounded-xl shadow-2xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'
              }`}>
              <div className={`flex items-center justify-between p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                }`}>
                <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>
                  Open New Support Ticket
                </h2>
                <button
                  onClick={() => setShowNewTicketModal(false)}
                  className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                    }`}
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="p-6 max-h-[calc(100vh-200px)] overflow-y-auto">
                <div className="space-y-4">
                  {/* Subject */}
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                      Subject *
                    </label>
                    <input
                      type="text"
                      value={newTicket.subject}
                      onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                      placeholder="Brief description of your issue"
                      className={`w-full px-3 py-2 rounded-lg text-sm border ${isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-300 text-black placeholder-slate-400'
                        }`}
                    />
                  </div>

                  {/* Category and Priority */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                        Category *
                      </label>
                      <select
                        value={newTicket.category}
                        onChange={(e) => setNewTicket({ ...newTicket, category: e.target.value as any })}
                        className={`w-full px-3 py-2 rounded-lg text-sm border ${isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white'
                            : 'bg-white border-slate-300 text-black'
                          }`}
                      >
                        <option value="general">General</option>
                        <option value="product">Product</option>
                        <option value="lead">Lead</option>
                        <option value="project">Project</option>
                      </select>
                    </div>

                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                        Priority *
                      </label>
                      <select
                        value={newTicket.priority}
                        onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value as any })}
                        className={`w-full px-3 py-2 rounded-lg text-sm border ${isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white'
                            : 'bg-white border-slate-300 text-black'
                          }`}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                      </select>
                    </div>
                  </div>

                  {/* Product (if product category) */}
                  {newTicket.category === 'product' && (
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                        Related Product *
                      </label>
                      <select
                        value={newTicket.productId}
                        onChange={(e) => setNewTicket({ ...newTicket, productId: e.target.value })}
                        className={`w-full px-3 py-2 rounded-lg text-sm border ${isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white'
                            : 'bg-white border-slate-300 text-black'
                          }`}
                      >
                        <option value="">Select a product</option>
                        <optgroup label="Suites">
                          <option value="oil-gas">Oil & Gas Downs Stream</option>
                          <option value="manufacturing">Manufacturing Suite</option>
                          <option value="business">Business Suite</option>
                          <option value="supply-chain">Supply Chain Suite</option>
                        </optgroup>
                        <optgroup label="Solutions">
                          <option value="financial">Financial Accounting</option>
                          <option value="hr">Human Resource</option>
                          <option value="procurement">Procurement</option>
                          <option value="inventory">Inventory & Warehouse</option>
                          <option value="production">Production</option>
                          <option value="transport">Transport Management</option>
                          <option value="sales-invoicing">Sales & Invoicing</option>
                          <option value="maintenance">Maintenance & Service</option>
                          <option value="sales-distribution">Sales & Distribution [Oil & Gas]</option>
                          <option value="fluid-terminal">Fluid Terminal Management</option>
                          <option value="smart-station">Smart Station</option>
                        </optgroup>
                        <optgroup label="Utilities">
                          <option value="vehicle">Vehicle Tracking</option>
                          <option value="remote">Remote Assist</option>
                          <option value="document">Document Management</option>
                          <option value="attendance">Attendance Management</option>
                          <option value="visitor">Visitor Management</option>
                          <option value="asset">Asset Management</option>
                        </optgroup>
                      </select>
                    </div>
                  )}

                  {/* Lead (if lead category) */}
                  {newTicket.category === 'lead' && (
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                        Related Lead *
                      </label>
                      <select
                        value={newTicket.leadId}
                        onChange={(e) => setNewTicket({ ...newTicket, leadId: e.target.value })}
                        className={`w-full px-3 py-2 rounded-lg text-sm border ${isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white'
                            : 'bg-white border-slate-300 text-black'
                          }`}
                      >
                        <option value="">Select a lead</option>
                        <option value="lead-1">TechStart Inc. - Sarah Johnson</option>
                        <option value="lead-2">Global Solutions Ltd. - Michael Chen</option>
                        <option value="lead-3">InnovateCorp - Emily Davis</option>
                        <option value="lead-4">NextGen Systems - James Wilson</option>
                        <option value="lead-5">FutureTech Partners - Lisa Anderson</option>
                      </select>
                    </div>
                  )}

                  {/* Project (if project category) */}
                  {newTicket.category === 'project' && (
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                        Related Project *
                      </label>
                      <select
                        value={newTicket.projectId}
                        onChange={(e) => setNewTicket({ ...newTicket, projectId: e.target.value })}
                        className={`w-full px-3 py-2 rounded-lg text-sm border ${isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white'
                            : 'bg-white border-slate-300 text-black'
                          }`}
                      >
                        <option value="">Select a project</option>
                        <option value="proj-1">Q4 Partnership Strategy</option>
                        <option value="proj-2">Product Launch Campaign</option>
                        <option value="proj-3">Customer Onboarding Initiative</option>
                        <option value="proj-4">Platform Integration Project</option>
                        <option value="proj-5">Regional Expansion Planning</option>
                      </select>
                    </div>
                  )}

                  {/* Description */}
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                      Description *
                    </label>
                    <textarea
                      value={newTicket.description}
                      onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                      placeholder="Provide detailed information about your issue or request"
                      rows={6}
                      className={`w-full px-3 py-2 rounded-lg text-sm border resize-none ${isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                          : 'bg-white border-slate-300 text-black placeholder-slate-400'
                        }`}
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                      Attachments
                    </label>
                    <div className={`border-2 border-dashed rounded-lg p-4 ${isDarkMode ? 'border-neutral-600' : 'border-slate-300'
                      }`}>
                      <input
                        type="file"
                        multiple
                        onChange={(e) => {
                          const files = Array.from(e.target.files || []);
                          setNewTicket({ ...newTicket, attachments: files });
                        }}
                        className="hidden"
                        id="ticket-file-upload"
                      />
                      <label
                        htmlFor="ticket-file-upload"
                        className={`flex flex-col items-center cursor-pointer ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'
                          }`}
                      >
                        <Upload className="w-8 h-8 mb-2" strokeWidth={1.5} />
                        <p className="text-sm font-medium">Click to upload files</p>
                        <p className="text-xs mt-1">or drag and drop</p>
                        <p className="text-xs mt-1">PNG, JPG, PDF, DOC (max. 10MB each)</p>
                      </label>
                      {newTicket.attachments.length > 0 && (
                        <div className="mt-4 space-y-2">
                          {newTicket.attachments.map((file, index) => (
                            <div
                              key={index}
                              className={`flex items-center justify-between p-2 rounded ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                                }`}
                            >
                              <div className="flex items-center gap-2">
                                <Paperclip className="w-4 h-4" strokeWidth={1.5} />
                                <span className="text-sm">{file.name}</span>
                                <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'
                                  }`}>
                                  ({(file.size / 1024).toFixed(1)} KB)
                                </span>
                              </div>
                              <button
                                onClick={() => {
                                  const newFiles = newTicket.attachments.filter((_, i) => i !== index);
                                  setNewTicket({ ...newTicket, attachments: newFiles });
                                }}
                                className={`p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-neutral-600' : 'hover:bg-slate-200'
                                  }`}
                              >
                                <X className="w-4 h-4" strokeWidth={1.5} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className={`flex items-center justify-end gap-3 p-6 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                }`}>
                <button
                  onClick={() => setShowNewTicketModal(false)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${isDarkMode
                      ? 'bg-neutral-700 text-white border-neutral-600 hover:bg-neutral-600'
                      : 'bg-white text-black border-slate-300 hover:bg-slate-50'
                    }`}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowNewTicketModal(false);
                    setActivePage('communication');
                    setIsSupportOpen(false);
                    setNewTicket({
                      subject: '',
                      category: 'general',
                      priority: 'medium',
                      description: '',
                      productId: '',
                      leadId: '',
                      projectId: '',
                      attachments: []
                    });
                  }}
                  disabled={!newTicket.subject || !newTicket.description}
                  className={`px-4 py-2 rounded-lg bg-black text-white text-sm font-medium transition-colors flex items-center gap-2 ${!newTicket.subject || !newTicket.description
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:bg-neutral-800'
                    }`}
                >
                  <Send className="w-4 h-4" strokeWidth={1.5} />
                  Submit Ticket
                </button>
              </div>
            </div>
          </>
        )}

        {/* Chat Support Modal */}
        {showChatSupport && (
          <>
            <div className="fixed inset-0 bg-black/50 z-[60]" onClick={() => setShowChatSupport(false)} />
            <div className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[600px] z-[60] rounded-xl shadow-2xl flex flex-col ${isDarkMode ? 'bg-neutral-800' : 'bg-white'
              }`}>
              <div className={`flex items-center justify-between p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'
                }`}>
                <div>
                  <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>
                    Live Chat Support
                  </h2>
                  <p className={`text-sm mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Our team typically responds within 2 minutes
                  </p>
                </div>
                <button
                  onClick={() => setShowChatSupport(false)}
                  className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                    }`}
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-1 p-6 overflow-y-auto">
                <div className="text-center py-12">
                  <HeadphonesIcon className={`w-16 h-16 mx-auto mb-4 ${isDarkMode ? 'text-neutral-600' : 'text-slate-300'
                    }`} strokeWidth={1.5} />
                  <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Chat support will be available here
                  </p>
                </div>
              </div>

              <div className={`p-4 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    className={`flex-1 px-3 py-2 rounded-lg text-sm border ${isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-300 text-black placeholder-slate-400'
                      }`}
                  />
                  <button className="px-4 py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-neutral-800 transition-colors">
                    <Send className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </TooltipProvider>
  );
}