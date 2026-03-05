import { useState } from 'react';
import { Menu, UserPlus, Shield, Globe } from 'lucide-react';

interface PartnerManagementMenuProps {
  isDarkMode: boolean;
  onNavigate?: (page: string) => void;
  currentPage?: 'partner-onboarding' | 'tier-management' | 'region-management';
}

export function PartnerManagementMenu({ isDarkMode, onNavigate, currentPage }: PartnerManagementMenuProps) {
  const [showMenuDropdown, setShowMenuDropdown] = useState(false);

  const menuItems = [
    {
      id: 'partner-onboarding',
      label: 'Partner Management',
      icon: UserPlus,
    },
    {
      id: 'tier-management',
      label: 'Tier Management',
      icon: Shield,
    },
    {
      id: 'region-management',
      label: 'Region Management',
      icon: Globe,
    },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenuDropdown(!showMenuDropdown)}
        className={`flex items-center gap-2 px-3 py-2.5 rounded-lg font-medium text-sm transition-colors border ${
          isDarkMode
            ? 'bg-neutral-800 text-white hover:bg-neutral-700 border-neutral-700'
            : 'bg-white text-slate-900 hover:bg-slate-50 border-slate-200'
        }`}
      >
        <Menu className="w-4 h-4" strokeWidth={2} />
      </button>

      {/* Dropdown Menu */}
      {showMenuDropdown && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setShowMenuDropdown(false)}
          />
          <div className={`absolute right-0 top-full mt-2 w-56 rounded-lg border shadow-lg z-20 ${
            isDarkMode 
              ? 'bg-neutral-800 border-neutral-700' 
              : 'bg-white border-slate-200'
          }`}>
            <div className="p-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate?.(item.id);
                      setShowMenuDropdown(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive
                        ? isDarkMode
                          ? 'bg-neutral-700 text-white'
                          : 'bg-slate-100 text-slate-900'
                        : isDarkMode
                        ? 'text-white hover:bg-neutral-700'
                        : 'text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
