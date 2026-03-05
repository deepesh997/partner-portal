import { Clock } from 'lucide-react';

interface HistoryProps {
  isDarkMode: boolean;
}

export function History({ isDarkMode }: HistoryProps) {
  return (
    <div className={`flex-1 p-8 overflow-y-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto">
        <h1 className={`text-4xl font-medium mb-8 ${isDarkMode ? 'text-white' : 'text-black'}`}>History</h1>
        
        <div className="space-y-4">
          {[
            { action: 'Viewed partnership agreement', time: '2 hours ago', type: 'document' },
            { action: 'Updated deal pipeline', time: '5 hours ago', type: 'update' },
            { action: 'Added new partner contact', time: '1 day ago', type: 'create' },
            { action: 'Sent follow-up email', time: '2 days ago', type: 'communication' },
            { action: 'Generated Q4 report', time: '3 days ago', type: 'report' },
            { action: 'Completed onboarding session', time: '1 week ago', type: 'training' }
          ].map((item, index) => (
            <div 
              key={index}
              className={`p-4 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700 hover:bg-neutral-800/80' : 'bg-white border-slate-200 hover:bg-slate-50'} transition-colors cursor-pointer`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isDarkMode ? 'bg-blue-500/20' : 'bg-blue-100'}`}>
                  <Clock className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>{item.action}</p>
                  <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>{item.time}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-100 text-slate-600'}`}>
                  {item.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
