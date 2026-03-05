import { FileText, Download } from 'lucide-react';

interface AgreementsProps {
  isDarkMode: boolean;
}

export function Agreements({ isDarkMode }: AgreementsProps) {
  return (
    <div className={`flex-1 p-8 overflow-y-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto">
        <h1 className={`text-4xl font-medium mb-8 ${isDarkMode ? 'text-white' : 'text-black'}`}>Agreements</h1>
        
        <div className="space-y-4">
          {[
            { name: 'Master Partnership Agreement', date: 'Jan 15, 2024', status: 'Active' },
            { name: 'Service Level Agreement', date: 'Jan 15, 2024', status: 'Active' },
            { name: 'Non-Disclosure Agreement', date: 'Dec 1, 2023', status: 'Active' },
            { name: 'Revenue Share Agreement', date: 'Nov 10, 2023', status: 'Active' },
            { name: 'Q4 Amendment', date: 'Oct 1, 2023', status: 'Expired' }
          ].map((agreement, index) => (
            <div 
              key={index}
              className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-blue-500/20' : 'bg-blue-100'}`}>
                    <FileText className={`w-6 h-6 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  </div>
                  <div>
                    <h3 className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-black'}`}>{agreement.name}</h3>
                    <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Signed on {agreement.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    agreement.status === 'Active' 
                      ? isDarkMode ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-600'
                      : isDarkMode ? 'bg-neutral-700 text-neutral-400' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {agreement.status}
                  </span>
                  <button className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-neutral-700' : 'hover:bg-slate-100'}`}>
                    <Download className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
