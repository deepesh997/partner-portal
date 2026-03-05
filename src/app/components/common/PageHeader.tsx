import React, { useState } from 'react';
import { Search, Filter, X, Menu, Settings } from 'lucide-react';

interface FilterValue {
  id: string;
  label: string;
}

interface FilterDimension {
  id: string;
  label: string;
  values: FilterValue[];
}

interface AppliedFilter {
  id: string;
  whereId: string;
  whereLabel: string;
  whatId: string;
  whatLabel: string;
}

interface PageHeaderProps {
  // Title section
  title: string;
  description: string;
  isDarkMode: boolean;
  
  // Search props (optional)
  showSearch?: boolean;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  searchPlaceholder?: string;
  
  // Filter props (optional)
  showFilter?: boolean;
  filterDimensions?: FilterDimension[];
  appliedFilters?: AppliedFilter[];
  onAddFilter?: (filter: AppliedFilter) => void;
  onRemoveFilter?: (filterId: string) => void;
  onClearAllFilters?: () => void;
  
  // Navigation (optional)
  onNavigate?: (page: string) => void;
  showMenu?: boolean;
  
  // Action buttons (right side)
  actionButtons?: React.ReactNode;
}

export function PageHeader({
  title,
  description,
  isDarkMode,
  showSearch = false,
  searchQuery = '',
  onSearchChange,
  searchPlaceholder = 'Search...',
  showFilter = false,
  filterDimensions = [],
  appliedFilters = [],
  onAddFilter,
  onRemoveFilter,
  onClearAllFilters,
  onNavigate,
  showMenu,
  actionButtons
}: PageHeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showWhereDropdown, setShowWhereDropdown] = useState(true);
  const [showWhatDropdown, setShowWhatDropdown] = useState(false);
  const [selectedWhere, setSelectedWhere] = useState<FilterDimension | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleOpenFilterPanel = () => {
    setIsFilterOpen(true);
    setShowWhereDropdown(true);
    setShowWhatDropdown(false);
    setSelectedWhere(null);
  };

  const handleCloseFilterPanel = () => {
    setIsFilterOpen(false);
    setShowWhereDropdown(true);
    setShowWhatDropdown(false);
    setSelectedWhere(null);
  };

  const handleSelectWhere = (dimension: FilterDimension) => {
    setSelectedWhere(dimension);
    setShowWhereDropdown(false);
    setShowWhatDropdown(true);
  };

  const handleSelectWhat = (value: FilterValue) => {
    if (selectedWhere && onAddFilter) {
      const newFilter: AppliedFilter = {
        id: `${selectedWhere.id}-${value.id}-${Date.now()}`,
        whereId: selectedWhere.id,
        whereLabel: selectedWhere.label,
        whatId: value.id,
        whatLabel: value.label
      };
      onAddFilter(newFilter);
    }
    handleCloseFilterPanel();
  };

  const handleRemoveFilter = (filterId: string) => {
    if (onRemoveFilter) {
      onRemoveFilter(filterId);
    }
  };

  const handleClearAllFilters = () => {
    if (onClearAllFilters) {
      onClearAllFilters();
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {title}
          </h1>
          <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
            {description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Search Icon (collapsed state) */}
          {showSearch && !isSearchOpen && (
            <div className="relative group">
              <button
                onClick={() => setIsSearchOpen(true)}
                className={`p-2.5 h-10 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Search className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 ${
                isDarkMode ? 'bg-neutral-700 text-neutral-200' : 'bg-slate-800 text-white'
              }`}>
                {searchPlaceholder}
              </div>
            </div>
          )}
          
          {/* Search Box (expanded state) */}
          {showSearch && isSearchOpen && (
            <div className="relative">
              <div className={`flex items-center gap-2 px-3 h-10 rounded-lg border ${
                isDarkMode
                  ? 'bg-neutral-800 border-neutral-700'
                  : 'bg-white border-slate-200'
              }`}>
                <Search className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                <input
                  value={searchQuery}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  placeholder={searchPlaceholder}
                  autoFocus
                  className={`w-64 bg-transparent outline-none text-sm ${
                    isDarkMode ? 'text-white placeholder-neutral-500' : 'text-slate-900 placeholder-slate-400'
                  }`}
                />
                <div className="flex items-center gap-1">
                  {showFilter && (
                    <div className="relative">
                      <button
                        onClick={handleOpenFilterPanel}
                        className={`p-1.5 rounded transition-colors ${
                          isDarkMode
                            ? 'hover:bg-neutral-700 text-neutral-400'
                            : 'hover:bg-slate-100 text-slate-500'
                        }`}
                      >
                        <Filter className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                      
                      {isFilterOpen && (
                        <>
                          <div 
                            className="fixed inset-0 z-10" 
                            onClick={handleCloseFilterPanel}
                          />
                          <div className={`absolute right-0 top-full mt-2 w-64 rounded-lg shadow-lg border z-20 ${
                            isDarkMode
                              ? 'bg-neutral-800 border-neutral-700'
                              : 'bg-white border-slate-200'
                          }`}>
                            <div className={`p-3 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                              <div className="flex items-center justify-between">
                                <p className={`text-xs font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                                  Add Filter
                                </p>
                                <button
                                  onClick={handleCloseFilterPanel}
                                  className={`p-0.5 rounded transition-colors ${
                                    isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                                  }`}
                                >
                                  <X className="w-3.5 h-3.5" strokeWidth={2} />
                                </button>
                              </div>
                            </div>

                            {showWhereDropdown && (
                              <div className="p-2 max-h-72 overflow-y-auto">
                                <p className={`text-[10px] font-medium uppercase tracking-wider px-2 py-1.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                  Where (Select Category)
                                </p>
                                {filterDimensions.map((dimension) => (
                                  <button
                                    key={dimension.id}
                                    onClick={() => handleSelectWhere(dimension)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                                      isDarkMode
                                        ? 'text-neutral-300 hover:bg-neutral-700'
                                        : 'text-slate-700 hover:bg-slate-100'
                                    }`}
                                  >
                                    {dimension.label}
                                  </button>
                                ))}
                              </div>
                            )}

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
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                                      isDarkMode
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
                  )}
                  <button
                    onClick={() => {
                      setIsSearchOpen(false);
                      onSearchChange?.('');
                      setIsFilterOpen(false);
                    }}
                    className={`p-1.5 rounded transition-colors ${
                      isDarkMode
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
          
          {/* Hamburger Menu for Settings/Navigation */}
          {showMenu && onNavigate && (
            <div className="relative">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2.5 h-10 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Menu className="w-4 h-4" strokeWidth={1.5} />
              </button>

              {isMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setIsMenuOpen(false)}
                  />
                  <div className={`absolute right-0 top-full mt-2 w-48 rounded-lg shadow-lg border z-20 ${
                    isDarkMode
                      ? 'bg-neutral-800 border-neutral-700'
                      : 'bg-white border-slate-200'
                  }`}>
                    <div className="py-1">
                      <button
                        onClick={() => {
                          onNavigate('lead-stages');
                          setIsMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          isDarkMode 
                            ? 'text-neutral-300 hover:bg-neutral-700' 
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Settings className="w-4 h-4" strokeWidth={1.5} />
                        Lead Stages
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Custom Action Buttons */}
          {actionButtons}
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
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs ${
                  isDarkMode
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
                  className={`hover:opacity-70 transition-opacity ml-1 ${
                    isDarkMode ? 'text-neutral-400' : 'text-slate-500'
                  }`}
                >
                  <X className="w-3 h-3" strokeWidth={2} />
                </button>
              </div>
            ))}
            <button
              onClick={handleClearAllFilters}
              className={`text-xs font-medium px-2 py-1 rounded transition-colors ${
                isDarkMode
                  ? 'text-neutral-400 hover:text-neutral-200'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Clear all
            </button>
          </div>
        </div>
      )}
    </div>
  );
}