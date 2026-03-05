import { Plus, Mic, Users, Building2, UserCircle, GraduationCap, Briefcase, FileText, UserPlus, Zap, Sparkles, FileUp, BarChart3, Video, UserCog, FileSpreadsheet, Presentation, MoreHorizontal, ChevronRight, Package, Settings, BookOpen, TrendingUp, FolderKanban, X, ChevronDown, Check, ArrowUp, Lightbulb } from 'lucide-react';
import { useState } from 'react';

interface NewChatProps {
  isDarkMode: boolean;
}

export function NewChat({ isDarkMode }: NewChatProps) {
  const [inputValue, setInputValue] = useState('');
  const [isPlusMenuOpen, setIsPlusMenuOpen] = useState(false);
  const [isAtMenuOpen, setIsAtMenuOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [hasStartedChat, setHasStartedChat] = useState(false);
  const [showMoreSubmenu, setShowMoreSubmenu] = useState(false);
  const [selectedTags, setSelectedTags] = useState<Array<{id: string, label: string, icon: any}>>([]);
  const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false);
  const [selectedTagOption, setSelectedTagOption] = useState('Standard');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      console.log('Submitted:', inputValue);
      setHasStartedChat(true);
      setInputValue('');
      setShowSuggestions(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    
    // Check if @ is typed to open the dropdown
    if (value.endsWith('@')) {
      setIsAtMenuOpen(true);
    } else if (!value.includes('@')) {
      setIsAtMenuOpen(false);
    }
  };

  const handleTagClick = (tag: any) => {
    setSelectedTag(tag.id);
    setSelectedTags([tag]);
    setInputValue('');
    setShowSuggestions(true);
  };

  const handleAtOptionSelect = (option: any) => {
    setIsAtMenuOpen(false);
    setSelectedTags([option]);
    setInputValue('');
  };

  const removeTag = (tagId: string) => {
    setSelectedTags(selectedTags.filter(t => t.id !== tagId));
    setShowSuggestions(false);
    setSelectedTag('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    // Auto-focus would happen here
  };

  const navigationTags = [
    { id: 'product', label: 'Product', icon: Briefcase },
    { id: 'lead', label: 'Lead', icon: UserPlus },
    { id: 'pipeline', label: 'Pipeline', icon: Zap },
    { id: 'learning', label: 'Learning', icon: GraduationCap },
    { id: 'project', label: 'Project', icon: FileText },
  ];

  const atOptions = [
    { id: 'leads', label: 'Leads', icon: UserPlus, description: 'Search and manage leads' },
    { id: 'contacts', label: 'Contacts', icon: Users, description: 'Access contact information' },
    { id: 'companies', label: 'Companies', icon: Building2, description: 'View company profiles' },
    { id: 'deals', label: 'Deals', icon: Zap, description: 'Track deal progress' },
    { id: 'products', label: 'Products', icon: Briefcase, description: 'Browse product catalog' },
    { id: 'projects', label: 'Projects', icon: FileText, description: 'Manage projects' },
    { id: 'learning', label: 'Learning', icon: GraduationCap, description: 'Access learning resources' },
  ];

  // Get suggestions based on selected tag
  const getSuggestions = () => {
    const suggestionMap: { [key: string]: string[] } = {
      lead: [
        'Show me all new leads from this week',
        'What are the top priority leads?',
        'Find leads in the technology sector',
        'Show leads that need follow-up',
      ],
      pipeline: [
        'Show current pipeline status',
        'What deals are closing this month?',
        'Analyze pipeline health',
        'Show stuck deals',
      ],
      company: [
        'Find companies in San Francisco',
        'Show top revenue companies',
        'List partner companies',
        'Find companies needing renewal',
      ],
      contact: [
        'Show contacts from last week',
        'Find decision makers',
        'List unresponsive contacts',
        'Show contacts by role',
      ],
      learning: [
        'What courses should I take?',
        'Show product training materials',
        'Find sales enablement content',
        'Recommend learning path',
      ],
      product: [
        'Show product catalog',
        'What are the newest products?',
        'Find products for enterprise',
        'Compare product features',
      ],
      project: [
        'Show active projects',
        'What projects are overdue?',
        'List my assigned projects',
        'Find high-priority projects',
      ],
      'analyze-data': [
        'Analyze sales data for the quarter',
        'Show revenue trends over the past year',
        'Identify top-performing products',
        'Analyze customer feedback',
      ],
      'record-mom': [
        'Record minutes of the meeting',
        'Summarize key points discussed',
        'List action items and next steps',
        'Identify key takeaways',
      ],
      'generate-profile': [
        'Generate a professional profile',
        'Include relevant experience and skills',
        'Add educational background',
        'Highlight achievements and accomplishments',
      ],
      'generate-proposal': [
        'Create a detailed proposal',
        'Outline project scope and objectives',
        'Include a timeline and budget',
        'Highlight benefits and value proposition',
      ],
      'generate-presentation': [
        'Prepare a compelling presentation',
        'Organize content into slides',
        'Include visual aids and charts',
        'Practice delivery and timing',
      ],
      'product-more': [
        'Explore new product features',
        'Compare product specifications',
        'Evaluate product performance',
        'Identify potential improvements',
      ],
      operation: [
        'Optimize operational processes',
        'Streamline workflows',
        'Implement new tools and technologies',
        'Enhance team collaboration',
      ],
      'learning-hub': [
        'Access learning resources',
        'Enroll in training courses',
        'Participate in webinars and workshops',
        'Stay updated with industry trends',
      ],
      growth: [
        'Develop growth strategies',
        'Identify market opportunities',
        'Expand customer base',
        'Increase revenue',
      ],
      'project-more': [
        'Manage project timelines',
        'Track progress and milestones',
        'Allocate resources effectively',
        'Ensure project success',
      ],
    };

    return suggestionMap[selectedTag] || [];
  };

  return (
    <div className={`flex-1 flex flex-col min-h-full relative ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
      {/* Main Content Area - Fixed position when !hasStartedChat, top when hasStartedChat */}
      <div className={`w-full px-8 ${hasStartedChat ? 'pt-8' : ''}`}>
        <div className={`w-full max-w-3xl mx-auto ${!hasStartedChat ? 'fixed-center-container' : ''}`}>
          <style>{`
            .fixed-center-container {
              position: fixed;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              max-width: 48rem;
              width: calc(100% - 4rem);
            }
          `}</style>
          
          {/* Welcome Text - Only show if chat hasn't started */}
          {!hasStartedChat && (
            <div className="mb-12">
              <h2 className={`text-5xl mb-4 font-extralight ${isDarkMode ? 'text-neutral-500' : 'text-slate-300'}`}>Hi, Partner</h2>
              <h1 className={`text-5xl font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>Where should we start?</h1>
            </div>
          )}

          {/* Input Area */}
          <form onSubmit={handleSubmit}>
            <div className="relative">
              {/* Plus Menu Dropdown */}
              {isPlusMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10"
                    onClick={() => {
                      setIsPlusMenuOpen(false);
                      setShowMoreSubmenu(false);
                    }}
                  />
                  <div className={`absolute bottom-full left-0 mb-2 w-80 rounded-2xl shadow-lg border py-2 z-20 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlusMenuOpen(false);
                        console.log('Add File & Document');
                      }}
                      className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                    >
                      <FileUp className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>Add File & Document</span>
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlusMenuOpen(false);
                        setSelectedTags([{ id: 'analyze-data', label: 'Analyze data', icon: BarChart3 }]);
                        setShowSuggestions(true);
                        setSelectedTag('analyze-data');
                      }}
                      className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                    >
                      <BarChart3 className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>Analyze data</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlusMenuOpen(false);
                        setSelectedTags([{ id: 'record-mom', label: 'Record MOM', icon: Video }]);
                        setShowSuggestions(true);
                        setSelectedTag('record-mom');
                      }}
                      className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                    >
                      <Video className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>Record MOM</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlusMenuOpen(false);
                        setSelectedTags([{ id: 'generate-profile', label: 'Generate Profile', icon: UserCog }]);
                        setShowSuggestions(true);
                        setSelectedTag('generate-profile');
                      }}
                      className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                    >
                      <UserCog className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>Generate Profile</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlusMenuOpen(false);
                        setSelectedTags([{ id: 'generate-proposal', label: 'Generate Proposal', icon: FileSpreadsheet }]);
                        setShowSuggestions(true);
                        setSelectedTag('generate-proposal');
                      }}
                      className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                    >
                      <FileSpreadsheet className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>Generate Proposal</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlusMenuOpen(false);
                        setSelectedTags([{ id: 'generate-presentation', label: 'Generate Presentation', icon: Presentation }]);
                        setShowSuggestions(true);
                        setSelectedTag('generate-presentation');
                      }}
                      className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                    >
                      <Presentation className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>Generate Presentation</span>
                    </button>

                    <div className="relative">
                      <button
                        type="button"
                        onMouseEnter={() => setShowMoreSubmenu(true)}
                        className={`w-full px-4 py-2.5 text-left transition-colors flex items-center justify-between ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                      >
                        <div className="flex items-center gap-3">
                          <MoreHorizontal className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                          <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>More</span>
                        </div>
                        <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                      </button>

                      {/* More Submenu */}
                      {showMoreSubmenu && (
                        <div 
                          onMouseLeave={() => setShowMoreSubmenu(false)}
                          className={`absolute left-full top-0 ml-1 w-64 rounded-2xl shadow-lg border py-2 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setIsPlusMenuOpen(false);
                              setShowMoreSubmenu(false);
                              setSelectedTags([{ id: 'product', label: 'Product', icon: Package }]);
                              setShowSuggestions(true);
                              setSelectedTag('product');
                            }}
                            className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                          >
                            <Package className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                            <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>Product</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setIsPlusMenuOpen(false);
                              setShowMoreSubmenu(false);
                              setSelectedTags([{ id: 'operation', label: 'Operation', icon: Settings }]);
                              setShowSuggestions(true);
                              setSelectedTag('operation');
                            }}
                            className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                          >
                            <Settings className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                            <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>Operation</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setIsPlusMenuOpen(false);
                              setShowMoreSubmenu(false);
                              setSelectedTags([{ id: 'learning-hub', label: 'Learning Hub', icon: BookOpen }]);
                              setShowSuggestions(true);
                              setSelectedTag('learning-hub');
                            }}
                            className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                          >
                            <BookOpen className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                            <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>Learning Hub</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setIsPlusMenuOpen(false);
                              setShowMoreSubmenu(false);
                              setSelectedTags([{ id: 'growth', label: 'Growth', icon: TrendingUp }]);
                              setShowSuggestions(true);
                              setSelectedTag('growth');
                            }}
                            className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                          >
                            <TrendingUp className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                            <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>Growth</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setIsPlusMenuOpen(false);
                              setShowMoreSubmenu(false);
                              setSelectedTags([{ id: 'project-more', label: 'Project', icon: FolderKanban }]);
                              setShowSuggestions(true);
                              setSelectedTag('project-more');
                            }}
                            className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                          >
                            <FolderKanban className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`} strokeWidth={1.5} />
                            <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-900'}`}>Project</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}

              {/* @ Menu Dropdown */}
              {isAtMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10"
                    onClick={() => setIsAtMenuOpen(false)}
                  />
                  <div className={`absolute bottom-full left-0 mb-2 w-80 rounded-2xl shadow-lg border py-2 z-20 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                    <div className={`px-4 py-2 text-xs font-medium ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      Select a module
                    </div>
                    {atOptions.map((option) => {
                      const Icon = option.icon;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleAtOptionSelect(option)}
                          className={`w-full px-4 py-3 text-left transition-colors flex items-center gap-3 ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-100'}`}>
                            <Icon className={`w-4 h-4 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                          </div>
                          <div className="flex-1">
                            <div className={`font-medium text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-700'}`}>{option.label}</div>
                            <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>{option.description}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {/* Input Box Container */}
              <div className={`border rounded-3xl shadow-sm transition-all ${isDarkMode ? 'border-neutral-700 hover:border-neutral-600 focus-within:border-neutral-500 bg-neutral-800' : 'border-slate-200 hover:border-slate-300 focus-within:border-slate-400 bg-white'}`}>
                {/* First Line - Input + Mic + Send (only show mic/send when no tags) */}
                <div className={`flex items-center gap-3 px-5 ${selectedTags.length > 0 ? 'pt-3 pb-2' : 'py-3'}`}>
                  {/* Plus Icon - always show */}
                  <button
                    type="button"
                    onClick={() => setIsPlusMenuOpen(!isPlusMenuOpen)}
                    className={`shrink-0 transition-colors ${isDarkMode ? 'text-neutral-400 hover:text-neutral-200' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    <Plus className="w-5 h-5" strokeWidth={2} />
                  </button>

                  {/* Input Field */}
                  <input
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    placeholder="Ask anything"
                    className={`flex-1 bg-transparent border-none outline-none ${isDarkMode ? 'text-neutral-200 placeholder:text-neutral-500' : 'text-slate-700 placeholder:text-slate-400'}`}
                    style={{ fontSize: '15px' }}
                  />

                  {/* Right Icons - only show when NO tags selected */}
                  {selectedTags.length === 0 && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        className={`transition-colors ${isDarkMode ? 'text-neutral-400 hover:text-neutral-200' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        <Mic className="w-5 h-5" strokeWidth={2} />
                      </button>

                      <button
                        type="submit"
                        disabled={!inputValue.trim()}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                          inputValue.trim() 
                            ? isDarkMode
                              ? 'bg-white text-black hover:bg-neutral-200'
                              : 'bg-black text-white hover:bg-gray-800'
                            : isDarkMode 
                              ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed' 
                              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <ArrowUp className="w-4 h-4" strokeWidth={2} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Second Line - Plus + Category badges + Mic + Send (only when tags selected) */}
                {selectedTags.length > 0 && (
                  <div className="px-5 pb-3 flex items-center gap-2">
                    {/* Plus Icon */}
                    <button
                      type="button"
                      onClick={() => setIsPlusMenuOpen(!isPlusMenuOpen)}
                      className={`shrink-0 transition-colors ${isDarkMode ? 'text-neutral-400 hover:text-neutral-200' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <Plus className="w-4 h-4" strokeWidth={2} />
                    </button>

                    {/* Selected Category Tags/Badges */}
                    {selectedTags.map((tag) => {
                      const Icon = tag.icon;
                      return (
                        <div key={tag.id} className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full shrink-0 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'}`}>
                          <Icon className={`w-3 h-3 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={2} />
                          <span className={`text-xs font-medium ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {tag.label}
                          </span>
                          
                          {/* Dropdown button for tag options */}
                          <div className="relative">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setIsTagDropdownOpen(!isTagDropdownOpen);
                              }}
                              className={`transition-colors ${isDarkMode ? 'text-neutral-400 hover:text-neutral-200' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                              <ChevronDown className="w-3 h-3" strokeWidth={2} />
                            </button>

                            {/* Tag Dropdown Menu */}
                            {isTagDropdownOpen && (
                              <>
                                <div 
                                  className="fixed inset-0 z-10"
                                  onClick={() => setIsTagDropdownOpen(false)}
                                />
                                <div className={`absolute top-full right-0 mt-2 w-48 rounded-xl shadow-lg border py-2 z-20 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                                  <div className={`px-3 py-1.5 text-xs font-medium ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                    {tag.label} options
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedTagOption('Standard');
                                      setIsTagDropdownOpen(false);
                                    }}
                                    className={`w-full px-3 py-2 text-left transition-colors flex items-center justify-between ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                                  >
                                    <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-700'}`}>Standard</span>
                                    {selectedTagOption === 'Standard' && (
                                      <Check className={`w-4 h-4 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={2} />
                                    )}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedTagOption('Extended');
                                      setIsTagDropdownOpen(false);
                                    }}
                                    className={`w-full px-3 py-2 text-left transition-colors flex items-center justify-between ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-50'}`}
                                  >
                                    <span className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-700'}`}>Extended</span>
                                    {selectedTagOption === 'Extended' && (
                                      <Check className={`w-4 h-4 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={2} />
                                    )}
                                  </button>
                                </div>
                              </>
                            )}
                          </div>

                          {/* X button to remove tag */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeTag(tag.id);
                            }}
                            className={`transition-colors ${isDarkMode ? 'text-neutral-400 hover:text-neutral-200' : 'text-slate-500 hover:text-slate-700'}`}
                          >
                            <X className="w-3 h-3" strokeWidth={2} />
                          </button>
                        </div>
                      );
                    })}

                    {/* Spacer to push mic and send to the right */}
                    <div className="flex-1" />

                    {/* Right Icons - show on second line when tags selected */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        className={`transition-colors ${isDarkMode ? 'text-neutral-400 hover:text-neutral-200' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        <Mic className="w-5 h-5" strokeWidth={2} />
                      </button>

                      <button
                        type="submit"
                        disabled={!inputValue.trim()}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                          inputValue.trim() 
                            ? isDarkMode
                              ? 'bg-white text-black hover:bg-neutral-200'
                              : 'bg-black text-white hover:bg-gray-800'
                            : isDarkMode 
                              ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed' 
                              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <ArrowUp className="w-4 h-4" strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </form>

          {/* Navigation Tags - Below input, always visible when !hasStartedChat */}
          {!hasStartedChat && selectedTags.length === 0 && (
            <div className="mt-4 relative">
              <div className="overflow-x-auto" style={{ 
                msOverflowStyle: 'none',
                scrollbarWidth: 'none',
                WebkitOverflowScrolling: 'touch'
              } as React.CSSProperties}>
                <style>{`
                  .overflow-x-auto::-webkit-scrollbar {
                    display: none;
                  }
                `}</style>
                <div className="flex items-center gap-2 pb-2">
                  {navigationTags.map((tag) => {
                    const Icon = tag.icon;
                    return (
                      <button
                        key={tag.id}
                        onClick={() => handleTagClick(tag)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                          isDarkMode
                            ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-neutral-700'
                            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                        }`}
                      >
                        <Icon className="w-4 h-4" strokeWidth={1.5} />
                        <span>{tag.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* AI Suggestions - Positioned outside fixed container to prevent shifting */}
        {showSuggestions && !hasStartedChat && (
          <div className="w-full max-w-3xl mx-auto" style={{ marginTop: 'calc(50vh + 100px)' }}>
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                <h3 className={`text-sm font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                  Suggested prompts
                </h3>
              </div>
              <div className="flex flex-col gap-2">
                {getSuggestions().slice(0, 3).map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className={`block w-full text-left text-sm transition-colors hover:underline ${
                      isDarkMode
                        ? 'text-neutral-400 hover:text-white'
                        : 'text-slate-600 hover:text-black'
                    }`}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  setShowSuggestions(false);
                  setSelectedTag('');
                  setSelectedTags([]);
                  setInputValue('');
                }}
                className={`mt-4 text-sm font-medium transition-colors hover:underline ${
                  isDarkMode ? 'text-neutral-500 hover:text-white' : 'text-slate-500 hover:text-black'
                }`}
              >
                ← Back to tags
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}