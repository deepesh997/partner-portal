import { TrendingUp } from 'lucide-react';

interface GrowthProps {
  isDarkMode: boolean;
}

export function Growth({ isDarkMode }: GrowthProps) {
  return (
    <div className={`flex-1 p-8 overflow-y-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <h1 className={`text-4xl font-medium mb-8 ${isDarkMode ? 'text-white' : 'text-black'}`}>Growth</h1>
        
        <div className={`p-8 rounded-xl border mb-6 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
          <h2 className={`text-2xl font-medium mb-6 ${isDarkMode ? 'text-white' : 'text-black'}`}>Growth Metrics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Partner Growth Rate</p>
              <p className={`text-3xl font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>23%</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-500">+5% from last month</span>
              </div>
            </div>

            <div>
              <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Revenue Growth</p>
              <p className={`text-3xl font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>$2.4M</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-500">+18% from last quarter</span>
              </div>
            </div>

            <div>
              <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Market Expansion</p>
              <p className={`text-3xl font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>12</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-500">New regions</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
          <h3 className={`font-medium mb-4 ${isDarkMode ? 'text-white' : 'text-black'}`}>Growth Initiatives</h3>
          <div className="space-y-3">
            {['Expand to APAC region', 'Launch new partner tier', 'Increase marketing spend'].map((initiative, i) => (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-lg ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-200' : 'text-slate-700'}`}>{initiative}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
