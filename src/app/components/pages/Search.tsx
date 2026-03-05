import { Search as SearchIcon } from 'lucide-react';

interface SearchProps {
  isDarkMode: boolean;
}

export function Search({ isDarkMode }: SearchProps) {
  return (
    <div className={`flex-1 p-8 ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto">
        <h1 className={`text-4xl font-medium mb-6 ${isDarkMode ? 'text-white' : 'text-black'}`}>Search</h1>
        
        <div className={`mb-8 flex items-center gap-4 px-6 h-14 border-2 rounded-full ${isDarkMode ? 'border-neutral-700 bg-neutral-800' : 'border-slate-200 bg-white'}`}>
          <SearchIcon className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-400'}`} />
          <input
            type="text"
            placeholder="Search partners, deals, documents..."
            className={`flex-1 bg-transparent border-none outline-none ${isDarkMode ? 'text-neutral-200 placeholder:text-neutral-500' : 'text-slate-600 placeholder:text-slate-400'}`}
          />
        </div>

        <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
          <p>Try searching for:</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            <span className={`px-3 py-1.5 rounded-full ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-100'}`}>Active partners</span>
            <span className={`px-3 py-1.5 rounded-full ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-100'}`}>Recent deals</span>
            <span className={`px-3 py-1.5 rounded-full ${isDarkMode ? 'bg-neutral-800' : 'bg-slate-100'}`}>Q4 reports</span>
          </div>
        </div>
      </div>
    </div>
  );
}
