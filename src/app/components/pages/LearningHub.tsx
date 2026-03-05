import { BookOpen } from 'lucide-react';

interface LearningHubProps {
  isDarkMode: boolean;
}

export function LearningHub({ isDarkMode }: LearningHubProps) {
  return (
    <div className={`flex-1 p-8 overflow-y-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <h1 className={`text-4xl font-medium mb-8 ${isDarkMode ? 'text-white' : 'text-black'}`}>Learning Hub</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Getting Started Guide', duration: '15 min' },
            { title: 'Partner Best Practices', duration: '30 min' },
            { title: 'Advanced CRM Features', duration: '45 min' },
            { title: 'Sales Techniques', duration: '25 min' },
            { title: 'Marketing Resources', duration: '20 min' },
            { title: 'Integration Tutorials', duration: '35 min' }
          ].map((course, index) => (
            <div key={index} className={`p-6 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600' : 'bg-white border-slate-200 hover:border-slate-300'} transition-colors cursor-pointer`}>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${isDarkMode ? 'bg-purple-500/20' : 'bg-purple-100'}`}>
                <BookOpen className={`w-6 h-6 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
              </div>
              <h3 className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>{course.title}</h3>
              <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                Duration: {course.duration}
              </p>
              <button className={`mt-4 text-sm font-medium ${isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}>
                Start Learning →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
