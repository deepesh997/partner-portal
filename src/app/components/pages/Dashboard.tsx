import { TrendingUp, Users, DollarSign, FileText } from 'lucide-react';

interface DashboardProps {
  isDarkMode: boolean;
}

export function Dashboard({ isDarkMode }: DashboardProps) {
  return (
    <div className={`flex-1 p-8 overflow-y-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <h1 className={`text-4xl font-medium mb-8 ${isDarkMode ? 'text-white' : 'text-black'}`}>Dashboard</h1>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-blue-500/20' : 'bg-blue-100'}`}>
                <Users className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              </div>
              <span className="text-green-500 text-sm font-medium">+12%</span>
            </div>
            <p className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-black'}`}>248</p>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Active Partners</p>
          </div>

          <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-green-500/20' : 'bg-green-100'}`}>
                <DollarSign className={`w-5 h-5 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} />
              </div>
              <span className="text-green-500 text-sm font-medium">+23%</span>
            </div>
            <p className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-black'}`}>$1.2M</p>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Revenue This Quarter</p>
          </div>

          <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-purple-500/20' : 'bg-purple-100'}`}>
                <TrendingUp className={`w-5 h-5 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
              </div>
              <span className="text-green-500 text-sm font-medium">+8%</span>
            </div>
            <p className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-black'}`}>34</p>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Deals in Pipeline</p>
          </div>

          <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-orange-500/20' : 'bg-orange-100'}`}>
                <FileText className={`w-5 h-5 ${isDarkMode ? 'text-orange-400' : 'text-orange-600'}`} />
              </div>
              <span className="text-red-500 text-sm font-medium">2 pending</span>
            </div>
            <p className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-black'}`}>12</p>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Contracts</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
          <h2 className={`font-medium mb-4 ${isDarkMode ? 'text-white' : 'text-black'}`}>Recent Activity</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`flex items-center gap-4 pb-4 ${i !== 3 ? `border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}` : ''}`}>
                <div className={`w-2 h-2 rounded-full bg-blue-500`}></div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>New partnership inquiry received</p>
                  <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>{i} hour ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
