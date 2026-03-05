import { useState } from 'react';
import { 
  ArrowLeft, Package, Users, TrendingUp, BookOpen, Folder, 
  Mail, Phone, MapPin, Calendar, CheckCircle, Clock, AlertCircle,
  Building2, User, Filter, Search
} from 'lucide-react';
import { PageHeader } from '../common/PageHeader';

interface ClientPortfolioProps {
  isDarkMode: boolean;
  userType: 'rockeye_admin' | 'partner' | 'country_head' | 'success_manager' | 'account_manager' | 'execution_team';
  clientData?: any;
  onBack: () => void;
}

export function ClientPortfolio({ isDarkMode, userType, clientData, onBack }: ClientPortfolioProps) {
  const [activeTab, setActiveTab] = useState<'products' | 'leads' | 'pipeline' | 'learning' | 'projects'>('products');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock client data
  const client = clientData || {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@client.com',
    phone: '+1 (555) 123-4567',
    role: 'Product Owner',
    company: 'Acme Corporation',
    location: 'New York, USA',
    joinedDate: '2024-01-15',
    lastActive: '2 hours ago'
  };

  // Mock data for different tabs
  const productsData = [
    { id: 1, name: 'ERP System Implementation', status: 'active', progress: 65, lastUpdate: '2 days ago', category: 'Enterprise Software' },
    { id: 2, name: 'CRM Platform', status: 'active', progress: 90, lastUpdate: '1 day ago', category: 'Customer Management' },
    { id: 3, name: 'Analytics Dashboard', status: 'completed', progress: 100, lastUpdate: '1 week ago', category: 'Business Intelligence' }
  ];

  const leadsData = [
    { id: 1, title: 'Supply Chain Module Add-on', status: 'qualified', value: '$45,000', stage: 'Proposal', lastContact: '3 days ago' },
    { id: 2, title: 'Mobile App Development', status: 'negotiation', value: '$75,000', stage: 'Contract Review', lastContact: '1 day ago' },
    { id: 3, title: 'Cloud Migration Services', status: 'new', value: '$120,000', stage: 'Discovery', lastContact: '5 days ago' }
  ];

  const pipelineData = [
    { id: 1, opportunity: 'Q2 System Upgrade', stage: 'qualification', probability: 70, value: '$85,000', closeDate: '2024-06-30' },
    { id: 2, opportunity: 'Additional User Licenses', stage: 'proposal', probability: 85, value: '$25,000', closeDate: '2024-04-15' },
    { id: 3, opportunity: 'Premium Support Package', stage: 'negotiation', probability: 90, value: '$35,000', closeDate: '2024-03-31' }
  ];

  const learningData = [
    { id: 1, course: 'ERP Advanced Features', progress: 75, status: 'in-progress', completedModules: 12, totalModules: 16, lastAccessed: '1 day ago' },
    { id: 2, course: 'System Administrator Training', progress: 100, status: 'completed', completedModules: 8, totalModules: 8, lastAccessed: '1 week ago' },
    { id: 3, course: 'Best Practices Workshop', progress: 30, status: 'in-progress', completedModules: 3, totalModules: 10, lastAccessed: '4 days ago' }
  ];

  const projectsData = [
    { id: 1, name: 'ERP System Implementation', status: 'in-progress', progress: 65, dueDate: '2024-05-31', team: 8, phase: 'Development' },
    { id: 2, name: 'Data Migration Project', status: 'planning', progress: 25, dueDate: '2024-04-30', team: 5, phase: 'Planning' },
    { id: 3, name: 'User Training Program', status: 'completed', progress: 100, dueDate: '2024-02-28', team: 4, phase: 'Completed' }
  ];

  const getStatusBadge = (status: string) => {
    const badges: { [key: string]: { label: string; dotColor: string } } = {
      'active': { label: 'Active', dotColor: 'bg-green-500' },
      'completed': { label: 'Completed', dotColor: 'bg-blue-500' },
      'in-progress': { label: 'In Progress', dotColor: 'bg-yellow-500' },
      'qualified': { label: 'Qualified', dotColor: 'bg-green-500' },
      'negotiation': { label: 'Negotiation', dotColor: 'bg-orange-500' },
      'new': { label: 'New', dotColor: 'bg-blue-500' },
      'planning': { label: 'Planning', dotColor: 'bg-purple-500' }
    };
    return badges[status] || { label: status, dotColor: 'bg-slate-500' };
  };

  const tabs = [
    { id: 'products', label: 'Products', icon: Package, count: productsData.length },
    { id: 'leads', label: 'Leads', icon: Users, count: leadsData.length },
    { id: 'pipeline', label: 'Pipeline', icon: TrendingUp, count: pipelineData.length },
    { id: 'learning', label: 'Learning', icon: BookOpen, count: learningData.length },
    { id: 'projects', label: 'Projects', icon: Folder, count: projectsData.length }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header with back button */}
      <div className={`border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
        <div className="px-6 py-4">
          <button
            onClick={onBack}
            className={`flex items-center gap-2 mb-4 text-sm ${isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'} transition-colors`}
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back to Project
          </button>

          <div className="flex items-start gap-6">
            {/* Avatar */}
            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-semibold ${
              isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
            }`}>
              {client.name.split(' ').map((n: string) => n[0]).join('')}
            </div>

            {/* Client Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {client.name}
                  </h1>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-green-500" />
                      {client.role}
                    </span>
                    <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                      <Building2 className="w-3 h-3" strokeWidth={1.5} />
                      {client.company}
                    </span>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="flex items-center gap-2">
                  <Mail className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>{client.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>{client.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>{client.location}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 mt-4">
                <div>
                  <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Joined</div>
                  <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {new Date(client.joinedDate).toLocaleDateString()}
                  </div>
                </div>
                <div>
                  <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Last Active</div>
                  <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {client.lastActive}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6">
          <div className="flex gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? isDarkMode
                        ? 'border-white text-white'
                        : 'border-black text-black'
                      : isDarkMode
                      ? 'border-transparent text-neutral-500 hover:text-neutral-300'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                  {tab.label}
                  <span className={`px-1.5 py-0.5 rounded text-xs ${
                    activeTab === tab.id
                      ? isDarkMode ? 'bg-white text-black' : 'bg-black text-white'
                      : isDarkMode ? 'bg-neutral-700 text-neutral-400' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Products & Services
              </h2>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`pl-9 pr-4 py-2 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {productsData.map((product) => {
                const badge = getStatusBadge(product.status);
                return (
                  <div
                    key={product.id}
                    className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${badge.dotColor}`} />
                            {badge.label}
                          </span>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            {product.category}
                          </span>
                        </div>
                      </div>
                      <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Updated {product.lastUpdate}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`flex-1 h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                        <div className="h-full bg-blue-500 transition-all" style={{ width: `${product.progress}%` }} />
                      </div>
                      <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {product.progress}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Leads Tab */}
        {activeTab === 'leads' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Lead Opportunities
              </h2>
            </div>

            <div className="grid gap-4">
              {leadsData.map((lead) => {
                const badge = getStatusBadge(lead.status);
                return (
                  <div
                    key={lead.id}
                    className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {lead.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${badge.dotColor}`} />
                            {badge.label}
                          </span>
                          <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {lead.value}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Stage: {lead.stage}
                      </span>
                      <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Last contact: {lead.lastContact}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Pipeline Tab */}
        {activeTab === 'pipeline' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Sales Pipeline
              </h2>
            </div>

            <div className="grid gap-4">
              {pipelineData.map((item) => (
                <div
                  key={item.id}
                  className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {item.opportunity}
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {item.value}
                        </span>
                        <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          Close: {new Date(item.closeDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded text-sm font-semibold ${
                      item.probability >= 80 ? 'bg-green-500/10 text-green-500' :
                      item.probability >= 60 ? 'bg-yellow-500/10 text-yellow-500' :
                      'bg-orange-500/10 text-orange-500'
                    }`}>
                      {item.probability}% win
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Stage: {item.stage}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Learning Tab */}
        {activeTab === 'learning' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Learning Progress
              </h2>
            </div>

            <div className="grid gap-4">
              {learningData.map((course) => {
                const badge = getStatusBadge(course.status);
                return (
                  <div
                    key={course.id}
                    className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {course.course}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${badge.dotColor}`} />
                            {badge.label}
                          </span>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            {course.completedModules}/{course.totalModules} modules
                          </span>
                        </div>
                      </div>
                      <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Last accessed {course.lastAccessed}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`flex-1 h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                        <div className="h-full bg-green-500 transition-all" style={{ width: `${course.progress}%` }} />
                      </div>
                      <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {course.progress}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Related Projects
              </h2>
            </div>

            <div className="grid gap-4">
              {projectsData.map((project) => {
                const badge = getStatusBadge(project.status);
                return (
                  <div
                    key={project.id}
                    className={`p-5 rounded-xl border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {project.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${badge.dotColor}`} />
                            {badge.label}
                          </span>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            Phase: {project.phase}
                          </span>
                          <span className={`flex items-center gap-1 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            <Users className="w-3 h-3" strokeWidth={1.5} />
                            {project.team} members
                          </span>
                        </div>
                      </div>
                      <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        Due: {new Date(project.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`flex-1 h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                        <div className="h-full bg-blue-500 transition-all" style={{ width: `${project.progress}%` }} />
                      </div>
                      <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {project.progress}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
