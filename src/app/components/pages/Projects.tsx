import { useState } from 'react';
import { 
  Folder, Plus, Search, Filter, ArrowLeft, Calendar, Users, FileText, 
  CheckCircle, AlertCircle, Clock, TrendingUp, MoreVertical, 
  Edit, Trash2, MessageSquare, Paperclip, Flag, UserPlus,
  Target, Settings, Activity, ChevronRight, Bell,
  BarChart3, Clipboard, MessageCircle, Bookmark, Send, Image,
  Video, Link as LinkIcon, Hash, ChevronDown, Check, Circle, X,
  GitBranch, CalendarDays, Milestone, Play, Pause, StopCircle, RotateCcw,
  Upload
} from 'lucide-react';
import { PageHeader } from '../common/PageHeader';
import { ClientPortfolio } from './ClientPortfolio';
import { ActivityLog } from './ActivityLog';
import { NewProject } from './NewProject';

interface ProjectsProps {
  isDarkMode: boolean;
  userType: 'rockeye_admin' | 'partner' | 'country_head' | 'success_manager' | 'account_manager' | 'execution_team';
  userId?: string;
}

interface Project {
  id: string;
  name: string;
  client: string;
  partner: string;
  product: string;
  status: 'planning' | 'in-progress' | 'on-hold' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  progress: number;
  startDate: string;
  targetDate: string;
  actualCompletionDate?: string;
  budget: string;
  teamLead: string;
  teamMembers: TeamMember[];
  countryHead?: string;
  successManager?: string;
  accountManager?: string;
  description: string;
  lastActivity: string;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  email: string;
}

interface Message {
  id: string;
  title: string;
  content: string;
  author: string;
  authorRole: string;
  timestamp: string;
  category: 'announcement' | 'discussion' | 'question' | 'update';
  pinned: boolean;
  comments: Comment[];
  attachments: Attachment[];
}

interface Comment {
  id: string;
  content: string;
  author: string;
  timestamp: string;
}

interface TodoList {
  id: string;
  title: string;
  description: string;
  completedCount: number;
  totalCount: number;
  todos: Todo[];
  phase?: string;
  milestone?: string;
  startDate?: string;
  endDate?: string;
}

interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  assignedTo?: string;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
  dependencies?: string[]; // Array of todo IDs that this task depends on
  estimatedHours?: number;
  actualHours?: number;
  phase?: string;
}

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  endDate?: string;
  type: 'milestone' | 'meeting' | 'deadline' | 'event';
  attendees?: string[];
}

interface Document {
  id: string;
  title: string;
  content: string;
  author: string;
  createdDate: string;
  lastUpdated: string;
  category: 'requirement' | 'design' | 'specification' | 'training' | 'other';
}

interface FileUpload {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedBy: string;
  uploadedDate: string;
  category: 'document' | 'image' | 'video' | 'other';
  url?: string;
}

interface ChatMessage {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  type: 'text' | 'file' | 'system';
}

interface CustomizationComment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  userType: 'partner' | 'rockeye_admin' | 'implementer';
}

interface CustomizationDocument {
  id: string;
  name: string;
  size: string;
  uploadedBy: string;
  uploadedDate: string;
  type: 'requirement' | 'design' | 'code' | 'other';
  url?: string;
}

interface Customization {
  id: string;
  module: string;
  description: string;
  requestedBy: string;
  status: 'requested' | 'approved' | 'in-development' | 'testing' | 'deployed' | 'rejected';
  priority: 'low' | 'medium' | 'high';
  estimatedHours: number;
  actualHours?: number;
  requestDate: string;
  completionDate?: string;
  assignedTo?: string;
  requirements?: string;
  estimatedDelivery?: string;
  comments?: CustomizationComment[];
  documents?: CustomizationDocument[];
}

interface EscalationDocument {
  id: string;
  name: string;
  size: string;
  uploadedBy: string;
  uploadedDate: string;
  type: 'evidence' | 'resolution' | 'other';
  url?: string;
}

interface Escalation {
  id: string;
  title: string;
  description: string;
  raisedBy: string;
  raisedByType: 'implementor' | 'client';
  raisedAgainst: 'implementor' | 'client';
  raisedDate: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  assignedTo?: string;
  resolvedDate?: string;
  resolvedBy?: string;
  resolution?: string;
  closedDate?: string;
  category?: string;
  updates: EscalationUpdate[];
  documents?: EscalationDocument[];
}

interface EscalationUpdate {
  id: string;
  content: string;
  author: string;
  timestamp: string;
  type: 'comment' | 'status_change' | 'assignment' | 'resolution';
}

interface Attachment {
  id: string;
  name: string;
  type: string;
  url: string;
}

interface AdvancedFilter {
  id: string;
  whereId: string;
  whereLabel: string;
  whatId: string;
  whatLabel: string;
}

export function Projects({ isDarkMode, userType = 'rockeye_admin', userId = 'user-1' }: ProjectsProps) {
  const [view, setView] = useState<'list' | 'detail' | 'client-portfolio' | 'activity-log' | 'new'>('list');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedClient, setSelectedClient] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedFilters, setAppliedFilters] = useState<AdvancedFilter[]>([]);
  const [activeTab, setActiveTab] = useState<'activity' | 'messages' | 'todos' | 'schedule' | 'docs' | 'files' | 'chat' | 'team' | 'settings'>('activity');

  // Mock data
  const allProjects: Project[] = [
    {
      id: 'PRJ-001',
      name: 'ROCKEYE ERP Implementation - TechCorp',
      client: 'TechCorp Industries',
      partner: 'Acme Corporation',
      product: 'ROCKEYE ERP Suite',
      status: 'in-progress',
      priority: 'high',
      progress: 65,
      startDate: '2024-01-15',
      targetDate: '2024-06-30',
      budget: '$150,000',
      teamLead: 'John Smith',
      teamMembers: [
        { id: 'u1', name: 'John Smith', role: 'Project Manager', email: 'john.smith@acme.com' },
        { id: 'u2', name: 'Sarah Johnson', role: 'Technical Lead', email: 'sarah.j@acme.com' },
        { id: 'u3', name: 'Mike Davis', role: 'Developer', email: 'mike.d@acme.com' },
        { id: 'u4', name: 'Emily Chen', role: 'QA Lead', email: 'emily.c@acme.com' }
      ],
      countryHead: 'Michael Brown',
      successManager: 'Emily Davis',
      accountManager: 'Sarah Johnson',
      description: 'Complete ERP implementation including Finance, HR, and Inventory modules with custom reporting requirements.',
      lastActivity: '2024-01-29T14:30:00'
    },
    {
      id: 'PRJ-002',
      name: 'CRM Pro Deployment - RetailMax',
      client: 'RetailMax Solutions',
      partner: 'Global Tech Partners',
      product: 'CRM Pro',
      status: 'in-progress',
      priority: 'medium',
      progress: 45,
      startDate: '2024-02-01',
      targetDate: '2024-05-31',
      budget: '$80,000',
      teamLead: 'Lisa Anderson',
      teamMembers: [
        { id: 'u5', name: 'Lisa Anderson', role: 'Project Manager', email: 'lisa.a@globaltech.com' },
        { id: 'u6', name: 'Robert Wilson', role: 'Consultant', email: 'robert.w@globaltech.com' },
        { id: 'u7', name: 'David Park', role: 'Developer', email: 'david.p@globaltech.com' }
      ],
      countryHead: 'David Park',
      successManager: 'Hans Mueller',
      accountManager: 'Sophie Martin',
      description: 'CRM implementation for retail chain with multi-location support and customer loyalty integration.',
      lastActivity: '2024-01-29T11:20:00'
    },
    {
      id: 'PRJ-003',
      name: 'Inventory Management - LogiCorp',
      client: 'LogiCorp Logistics',
      partner: 'Acme Corporation',
      product: 'Inventory Pro',
      status: 'planning',
      priority: 'medium',
      progress: 20,
      startDate: '2024-03-01',
      targetDate: '2024-08-31',
      budget: '$95,000',
      teamLead: 'Mike Davis',
      teamMembers: [
        { id: 'u8', name: 'Mike Davis', role: 'Project Manager', email: 'mike.davis@acme.com' },
        { id: 'u9', name: 'Emily Chen', role: 'Business Analyst', email: 'emily.chen@acme.com' }
      ],
      countryHead: 'Michael Brown',
      successManager: 'Emily Davis',
      accountManager: 'Sarah Johnson',
      description: 'Warehouse management system implementation with barcode scanning and real-time tracking.',
      lastActivity: '2024-01-28T16:45:00'
    }
  ];

  // Filter projects based on user type
  const getFilteredProjects = () => {
    let filtered = allProjects;

    if (userType === 'partner') {
      filtered = filtered.filter(p => p.partner === 'Acme Corporation');
    } else if (userType === 'country_head') {
      filtered = filtered.filter(p => p.countryHead === 'Michael Brown');
    } else if (userType === 'success_manager') {
      filtered = filtered.filter(p => p.successManager === 'Emily Davis');
    } else if (userType === 'account_manager') {
      filtered = filtered.filter(p => p.accountManager === 'Sarah Johnson');
    } else if (userType === 'execution_team') {
      filtered = filtered.filter(p => p.teamMembers.some(m => m.name === 'Mike Davis'));
    }

    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.product.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (appliedFilters.length > 0) {
      filtered = filtered.filter(project => {
        return appliedFilters.every(filter => {
          if (filter.whereId === 'status') return project.status === filter.whatId;
          if (filter.whereId === 'priority') return project.priority === filter.whatId;
          return true;
        });
      });
    }

    return filtered;
  };

  const filteredProjects = getFilteredProjects();

  const stats = {
    total: filteredProjects.length,
    inProgress: filteredProjects.filter(p => p.status === 'in-progress').length,
    planning: filteredProjects.filter(p => p.status === 'planning').length,
    completed: filteredProjects.filter(p => p.status === 'completed').length
  };

  const filterDimensions = [
    {
      id: 'status',
      label: 'Status',
      values: [
        { id: 'planning', label: 'Planning' },
        { id: 'in-progress', label: 'In Progress' },
        { id: 'on-hold', label: 'On Hold' },
        { id: 'completed', label: 'Completed' }
      ]
    },
    {
      id: 'priority',
      label: 'Priority',
      values: [
        { id: 'low', label: 'Low' },
        { id: 'medium', label: 'Medium' },
        { id: 'high', label: 'High' },
        { id: 'critical', label: 'Critical' }
      ]
    }
  ];

  const handleAddFilter = (filter: AdvancedFilter) => {
    setAppliedFilters([...appliedFilters, filter]);
  };

  const handleRemoveFilter = (filterId: string) => {
    setAppliedFilters(appliedFilters.filter(f => f.id !== filterId));
  };

  const handleClearAllFilters = () => {
    setAppliedFilters([]);
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setView('detail');
    setActiveTab('activity');
  };

  const handleCreateProject = (projectData: any) => {
    // In a real application, this would save to backend
    console.log('Creating project:', projectData);
    // Navigate back to list view
    setView('list');
    // Show success message (you could add a toast notification here)
    alert('Project created successfully!');
  };

  const handleBackToList = () => {
    setView('list');
    setSelectedProject(null);
  };

  const getStatusBadge = (status: Project['status']) => {
    const configs = {
      'planning': { label: 'Planning', dotColor: 'bg-blue-500' },
      'in-progress': { label: 'In Progress', dotColor: 'bg-amber-500' },
      'on-hold': { label: 'On Hold', dotColor: 'bg-gray-500' },
      'completed': { label: 'Completed', dotColor: 'bg-green-500' },
      'cancelled': { label: 'Cancelled', dotColor: 'bg-red-500' }
    };
    return configs[status];
  };

  const getPriorityColor = (priority: Project['priority']) => {
    const colors = {
      'low': '#3b82f6',
      'medium': '#f59e0b',
      'high': '#f97316',
      'critical': '#ef4444'
    };
    return colors[priority];
  };

  if (view === 'list') {
    return (
      <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-8 py-6">
          <PageHeader
            title="Projects"
            description={
              userType === 'rockeye_admin' ? 'Manage all implementation projects across partners and clients' :
              userType === 'partner' ? 'Track your implementation projects' :
              userType === 'execution_team' ? 'Your assigned projects' :
              'Projects under your supervision'
            }
            isDarkMode={isDarkMode}
            showSearch={true}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search projects..."
            showFilter={true}
            filterDimensions={filterDimensions}
            appliedFilters={appliedFilters}
            onAddFilter={handleAddFilter}
            onRemoveFilter={handleRemoveFilter}
            onClearAllFilters={handleClearAllFilters}
            actionButtons={
              (userType === 'rockeye_admin' || userType === 'partner') && (
                <button
                  onClick={() => setView('new')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={2} />
                  New Project
                </button>
              )
            }
          />

          {/* Projects Grid */}
          <div className="grid grid-cols-1 gap-4">
            {filteredProjects.map((project) => {
              const statusBadge = getStatusBadge(project.status);

              return (
                <div
                  key={project.id}
                  onClick={() => handleProjectClick(project)}
                  className={`p-6 rounded-xl border transition-all cursor-pointer ${
                    isDarkMode
                      ? 'bg-neutral-800 border-neutral-700 hover:border-neutral-600'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {project.name}
                          </h3>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${isDarkMode ? 'bg-neutral-700 text-neutral-400' : 'bg-slate-100 text-slate-600'}`}>
                            {project.id}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            {project.client}
                          </span>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`}>•</span>
                          <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            {project.product}
                          </span>
                        </div>
                        <p className={`text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          {project.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusBadge.dotColor}`} />
                        {statusBadge.label}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getPriorityColor(project.priority) }} />
                        <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {project.priority}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-500'}>Progress</span>
                      <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {project.progress}%
                      </span>
                    </div>
                    <div className={`w-full h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                      <div className="h-full bg-blue-500 transition-all" style={{ width: `${project.progress}%` }} />
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`flex items-center gap-1.5 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>{new Date(project.targetDate).toLocaleDateString()}</span>
                      </div>
                      <div className={`flex items-center gap-1.5 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        <Users className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>{project.teamMembers.length} members</span>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                  </div>
                </div>
              );
            })}

            {filteredProjects.length === 0 && (
              <div className={`p-12 rounded-xl border border-dashed text-center ${
                isDarkMode ? 'border-neutral-700' : 'border-slate-300'
              }`}>
                <Folder className={`w-16 h-16 mx-auto mb-4 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`} strokeWidth={1.5} />
                <h3 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  No projects found
                </h3>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {searchQuery || appliedFilters.length > 0
                    ? 'Try adjusting your search or filters'
                    : 'Start by creating your first project'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Activity Log View
  if (view === 'activity-log' && selectedProject) {
    return (
      <ActivityLog
        isDarkMode={isDarkMode}
        productId={selectedProject.id}
        productTitle={selectedProject.name}
        onBack={() => {
          setView('detail');
        }}
      />
    );
  }

  // New Project View
  if (view === 'new') {
    return (
      <NewProject
        isDarkMode={isDarkMode}
        userType={userType}
        onBack={() => setView('list')}
        onCreateProject={handleCreateProject}
      />
    );
  }

  // Client Portfolio View
  if (view === 'client-portfolio' && selectedClient) {
    return (
      <ClientPortfolio
        isDarkMode={isDarkMode}
        userType={userType}
        clientData={selectedClient}
        onBack={() => {
          setView('detail');
          setSelectedClient(null);
        }}
      />
    );
  }

  // Project Detail View - Full Page
  return <ProjectDetail 
    project={selectedProject!} 
    isDarkMode={isDarkMode} 
    onBack={handleBackToList} 
    activeTab={activeTab} 
    setActiveTab={setActiveTab} 
    userType={userType}
    setView={setView}
    onClientClick={(client: any) => {
      setSelectedClient(client);
      setView('client-portfolio');
    }}
  />;
}

// Separate component for project detail page
function ProjectDetail({ 
  project, 
  isDarkMode, 
  onBack, 
  activeTab, 
  setActiveTab,
  userType,
  setView,
  onClientClick
}: { 
  project: Project; 
  isDarkMode: boolean; 
  onBack: () => void;
  activeTab: string;
  setActiveTab: (tab: any) => void;
  userType: string;
  setView: (view: 'list' | 'detail' | 'client-portfolio' | 'activity-log') => void;
  onClientClick?: (client: any) => void;
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [projectStatus, setProjectStatus] = useState(project.status);
  const [showLifecycleMenu, setShowLifecycleMenu] = useState(false);
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [showProjectSettings, setShowProjectSettings] = useState(false);
  const [showLifecycleActionModal, setShowLifecycleActionModal] = useState(false);
  const [lifecycleAction, setLifecycleAction] = useState<{
    type: 'start' | 'hold' | 'complete' | 'cancel' | 'reopen';
    newStatus: 'planning' | 'in-progress' | 'on-hold' | 'completed' | 'cancelled';
    label: string;
  } | null>(null);
  const [lifecycleNotes, setLifecycleNotes] = useState('');

  // Handler for lifecycle actions
  const handleLifecycleAction = (
    type: 'start' | 'hold' | 'complete' | 'cancel' | 'reopen',
    newStatus: 'planning' | 'in-progress' | 'on-hold' | 'completed' | 'cancelled',
    label: string
  ) => {
    setLifecycleAction({ type, newStatus, label });
    setLifecycleNotes('');
    setShowLifecycleActionModal(true);
  };

  const confirmLifecycleAction = () => {
    if (lifecycleAction) {
      setProjectStatus(lifecycleAction.newStatus);
      // Here you would also save the notes to the activity log
      console.log(`Action: ${lifecycleAction.label}, Notes: ${lifecycleNotes}`);
      setShowLifecycleActionModal(false);
      setLifecycleAction(null);
      setLifecycleNotes('');
    }
  };

  // Mock data for project details
  const messages: Message[] = [
    {
      id: 'm1',
      title: 'Project Kickoff - Welcome Team!',
      content: 'Welcome everyone to the TechCorp ERP implementation project. This is our central hub for all project communication. Please introduce yourselves and share your excitement about this project!',
      author: 'John Smith',
      authorRole: 'Project Manager',
      timestamp: '2024-01-15T09:00:00',
      category: 'announcement',
      pinned: true,
      comments: [
        {
          id: 'c1',
          content: 'Excited to be part of this team! Looking forward to delivering excellence.',
          author: 'Sarah Johnson',
          timestamp: '2024-01-15T09:30:00'
        },
        {
          id: 'c2',
          content: 'Great to work with everyone. Let\'s make this a success!',
          author: 'Mike Davis',
          timestamp: '2024-01-15T10:15:00'
        }
      ],
      attachments: []
    },
    {
      id: 'm2',
      title: 'Requirements Review - Finance Module',
      content: 'Team, we need to finalize the requirements for the Finance module by EOD Friday. Please review the attached document and provide your feedback.',
      author: 'Sarah Johnson',
      authorRole: 'Technical Lead',
      timestamp: '2024-01-20T14:30:00',
      category: 'discussion',
      pinned: false,
      comments: [],
      attachments: [
        { id: 'a1', name: 'Finance_Requirements_v2.pdf', type: 'pdf', url: '#' }
      ]
    }
  ];

  const todoLists: TodoList[] = [
    {
      id: 'tl1',
      title: 'Phase 1: Requirements Gathering',
      description: 'Complete requirement analysis and documentation',
      completedCount: 5,
      totalCount: 6,
      phase: 'Discovery',
      milestone: 'Requirements Sign-off',
      startDate: '2024-01-15',
      endDate: '2024-02-20',
      todos: [
        { id: 't1', title: 'Conduct stakeholder interviews', completed: true, assignedTo: 'John Smith', priority: 'high', estimatedHours: 16, dueDate: '2024-01-25' },
        { id: 't2', title: 'Document business processes', completed: true, assignedTo: 'Sarah Johnson', priority: 'high', estimatedHours: 24, dueDate: '2024-02-01', dependencies: ['t1'] },
        { id: 't3', title: 'Create functional specifications', completed: true, assignedTo: 'Sarah Johnson', priority: 'high', estimatedHours: 32, dueDate: '2024-02-10', dependencies: ['t2'] },
        { id: 't4', title: 'Review and approve requirements', completed: true, assignedTo: 'John Smith', dueDate: '2024-02-15', priority: 'high', estimatedHours: 8, dependencies: ['t3'] },
        { id: 't5', title: 'Setup development environment', completed: true, assignedTo: 'Mike Davis', priority: 'medium', estimatedHours: 12, dueDate: '2024-02-01' },
        { id: 't6', title: 'Client sign-off on requirements', completed: false, assignedTo: 'John Smith', dueDate: '2024-02-20', priority: 'high', estimatedHours: 4, dependencies: ['t4'] }
      ]
    },
    {
      id: 'tl2',
      title: 'Phase 2: System Configuration',
      description: 'Configure ERP system based on approved requirements',
      completedCount: 3,
      totalCount: 8,
      phase: 'Build',
      milestone: 'Configuration Complete',
      startDate: '2024-02-21',
      endDate: '2024-03-30',
      todos: [
        { id: 't7', title: 'Configure Finance module', completed: true, assignedTo: 'Sarah Johnson', priority: 'high', estimatedHours: 40, dueDate: '2024-03-05', dependencies: ['t6'] },
        { id: 't8', title: 'Configure HR module', completed: true, assignedTo: 'Mike Davis', priority: 'high', estimatedHours: 32, dueDate: '2024-03-05', dependencies: ['t6'] },
        { id: 't9', title: 'Configure Inventory module', completed: true, assignedTo: 'Emily Chen', priority: 'high', estimatedHours: 36, dueDate: '2024-03-10', dependencies: ['t6'] },
        { id: 't10', title: 'Setup user roles and permissions', completed: false, assignedTo: 'Mike Davis', dueDate: '2024-03-15', priority: 'high', estimatedHours: 16, dependencies: ['t7', 't8', 't9'] },
        { id: 't11', title: 'Configure workflows', completed: false, assignedTo: 'Sarah Johnson', priority: 'medium', estimatedHours: 24, dueDate: '2024-03-20', dependencies: ['t10'] },
        { id: 't12', title: 'Setup integrations', completed: false, assignedTo: 'Mike Davis', priority: 'medium', estimatedHours: 32, dueDate: '2024-03-22', dependencies: ['t10'] },
        { id: 't13', title: 'Configure reports and dashboards', completed: false, assignedTo: 'Sarah Johnson', priority: 'medium', estimatedHours: 28, dueDate: '2024-03-25', dependencies: ['t11'] },
        { id: 't14', title: 'UAT environment setup', completed: false, assignedTo: 'Emily Chen', dueDate: '2024-03-25', priority: 'high', estimatedHours: 16, dependencies: ['t10'] }
      ]
    },
    {
      id: 'tl3',
      title: 'Phase 3: Data Migration',
      description: 'Migrate data from legacy system',
      completedCount: 0,
      totalCount: 5,
      phase: 'Data Migration',
      milestone: 'Data Migration Complete',
      startDate: '2024-04-01',
      endDate: '2024-04-30',
      todos: [
        { id: 't15', title: 'Data mapping and cleanup', completed: false, assignedTo: 'Mike Davis', dueDate: '2024-04-10', priority: 'high', estimatedHours: 48, dependencies: ['t14'] },
        { id: 't16', title: 'Test data migration scripts', completed: false, assignedTo: 'Emily Chen', priority: 'high', estimatedHours: 32, dueDate: '2024-04-15', dependencies: ['t15'] },
        { id: 't17', title: 'Perform data migration', completed: false, assignedTo: 'Mike Davis', priority: 'high', estimatedHours: 24, dueDate: '2024-04-22', dependencies: ['t16'] },
        { id: 't18', title: 'Validate migrated data', completed: false, assignedTo: 'Emily Chen', priority: 'high', estimatedHours: 40, dueDate: '2024-04-28', dependencies: ['t17'] },
        { id: 't19', title: 'Client data verification', completed: false, assignedTo: 'John Smith', dueDate: '2024-04-30', priority: 'high', estimatedHours: 16, dependencies: ['t18'] }
      ]
    }
  ];

  const events: Event[] = [
    {
      id: 'e1',
      title: 'Project Kickoff Meeting',
      description: 'Initial meeting with all stakeholders',
      date: '2024-01-15',
      type: 'meeting',
      attendees: ['John Smith', 'Sarah Johnson', 'Mike Davis', 'Emily Chen']
    },
    {
      id: 'e2',
      title: 'Requirements Sign-off',
      description: 'Final approval of requirements document',
      date: '2024-02-20',
      type: 'milestone'
    },
    {
      id: 'e3',
      title: 'Weekly Status Meeting',
      description: 'Every Friday at 2 PM',
      date: '2024-02-02',
      type: 'meeting',
      attendees: ['John Smith', 'Sarah Johnson', 'Mike Davis', 'Emily Chen']
    },
    {
      id: 'e4',
      title: 'Configuration Complete',
      description: 'All modules configured and ready for testing',
      date: '2024-03-30',
      type: 'milestone'
    },
    {
      id: 'e5',
      title: 'Go-Live',
      description: 'System goes live for end users',
      date: '2024-06-30',
      type: 'deadline'
    }
  ];

  const documents: Document[] = [
    {
      id: 'd1',
      title: 'Functional Requirements Document',
      content: 'Complete functional requirements for all ERP modules...',
      author: 'Sarah Johnson',
      createdDate: '2024-02-10',
      lastUpdated: '2024-02-15',
      category: 'requirement'
    },
    {
      id: 'd2',
      title: 'Technical Architecture',
      content: 'System architecture and technical specifications...',
      author: 'Mike Davis',
      createdDate: '2024-02-12',
      lastUpdated: '2024-02-18',
      category: 'design'
    },
    {
      id: 'd3',
      title: 'User Training Manual',
      content: 'Step-by-step guide for end users...',
      author: 'Emily Chen',
      createdDate: '2024-03-01',
      lastUpdated: '2024-03-05',
      category: 'training'
    }
  ];

  const files: FileUpload[] = [
    {
      id: 'f1',
      name: 'Requirements_Document_v3.pdf',
      type: 'PDF',
      size: '2.4 MB',
      uploadedBy: 'Sarah Johnson',
      uploadedDate: '2024-02-15',
      category: 'document'
    },
    {
      id: 'f2',
      name: 'Architecture_Diagram.png',
      type: 'PNG',
      size: '856 KB',
      uploadedBy: 'Mike Davis',
      uploadedDate: '2024-02-18',
      category: 'image'
    },
    {
      id: 'f3',
      name: 'Training_Video_Module1.mp4',
      type: 'MP4',
      size: '45.2 MB',
      uploadedBy: 'Emily Chen',
      uploadedDate: '2024-03-05',
      category: 'video'
    }
  ];

  const chatMessages: ChatMessage[] = [
    {
      id: 'cm1',
      author: 'John Smith',
      content: 'Good morning team! Quick sync at 10 AM today?',
      timestamp: '2024-01-29T09:00:00',
      type: 'text'
    },
    {
      id: 'cm2',
      author: 'Sarah Johnson',
      content: 'Works for me! I\'ll share the latest config updates.',
      timestamp: '2024-01-29T09:05:00',
      type: 'text'
    },
    {
      id: 'cm3',
      author: 'Mike Davis',
      content: 'I\'ll be there. Need to discuss the integration issue we found.',
      timestamp: '2024-01-29T09:10:00',
      type: 'text'
    }
  ];

  const customizations: Customization[] = [
    {
      id: 'c1',
      module: 'Finance',
      description: 'Custom multi-currency reporting dashboard with real-time exchange rates',
      requestedBy: 'Client CFO',
      status: 'in-development',
      priority: 'high',
      estimatedHours: 40,
      actualHours: 25,
      requestDate: '2024-02-01',
      assignedTo: 'Sarah Johnson',
      requirements: 'Need support for USD, EUR, GBP, JPY, and INR with live rates from reliable API. Must include historical trend charts and export to Excel.',
      estimatedDelivery: '2024-03-15',
      comments: [
        {
          id: 'cc1',
          author: 'Client CFO',
          content: 'We need this urgently for our quarterly board meeting. Can we prioritize the USD and EUR conversions first?',
          timestamp: '2024-02-02T10:30:00',
          userType: 'partner'
        },
        {
          id: 'cc2',
          author: 'Sarah Johnson',
          content: 'Absolutely! I\'ve started with USD/EUR conversions. The API integration is complete and I\'m working on the dashboard UI now. ETA for basic version: Feb 20th.',
          timestamp: '2024-02-03T14:15:00',
          userType: 'rockeye_admin'
        },
        {
          id: 'cc3',
          author: 'Client CFO',
          content: 'Perfect! Could you also add a quick snapshot widget for the homepage showing current rates?',
          timestamp: '2024-02-05T09:00:00',
          userType: 'partner'
        }
      ],
      documents: [
        {
          id: 'cd1',
          name: 'Currency_Dashboard_Requirements.pdf',
          size: '245 KB',
          uploadedBy: 'Client CFO',
          uploadedDate: '2024-02-01',
          type: 'requirement'
        },
        {
          id: 'cd2',
          name: 'Dashboard_Mockup_v2.fig',
          size: '1.2 MB',
          uploadedBy: 'Sarah Johnson',
          uploadedDate: '2024-02-04',
          type: 'design'
        }
      ]
    },
    {
      id: 'c2',
      module: 'HR',
      description: 'Integration with biometric attendance system (ZKTeco)',
      requestedBy: 'Client HR Manager',
      status: 'approved',
      priority: 'medium',
      estimatedHours: 30,
      requestDate: '2024-02-10',
      assignedTo: 'Mike Davis',
      requirements: 'Integrate with ZKTeco device via their SDK. Sync attendance data every 15 minutes. Support for 500+ employees across 3 locations.',
      estimatedDelivery: '2024-03-25',
      comments: [
        {
          id: 'cc4',
          author: 'Client HR Manager',
          content: 'Our IT team can provide the device IPs and SDK documentation. When can we schedule a technical discussion?',
          timestamp: '2024-02-11T11:00:00',
          userType: 'partner'
        },
        {
          id: 'cc5',
          author: 'Mike Davis',
          content: 'Great! I\'m available this Thursday at 2 PM or Friday at 10 AM. I\'ll need admin access to one test device to verify the integration.',
          timestamp: '2024-02-11T15:30:00',
          userType: 'rockeye_admin'
        }
      ],
      documents: [
        {
          id: 'cd3',
          name: 'ZKTeco_SDK_Documentation.pdf',
          size: '3.4 MB',
          uploadedBy: 'Client HR Manager',
          uploadedDate: '2024-02-11',
          type: 'requirement'
        }
      ]
    },
    {
      id: 'c3',
      module: 'Inventory',
      description: 'Barcode scanning with mobile app for warehouse operations',
      requestedBy: 'Warehouse Manager',
      status: 'requested',
      priority: 'high',
      estimatedHours: 60,
      requestDate: '2024-02-15',
      requirements: 'Mobile app for Android tablets with camera-based barcode scanning. Real-time inventory updates. Offline mode support for areas with poor connectivity.',
      comments: [
        {
          id: 'cc6',
          author: 'Warehouse Manager',
          content: 'We have 15 Android tablets ready. The current manual process is causing too many errors. This is critical for us.',
          timestamp: '2024-02-15T16:00:00',
          userType: 'partner'
        }
      ],
      documents: [
        {
          id: 'cd4',
          name: 'Warehouse_Process_Flow.pdf',
          size: '890 KB',
          uploadedBy: 'Warehouse Manager',
          uploadedDate: '2024-02-15',
          type: 'requirement'
        }
      ]
    }
  ];

  const escalations: Escalation[] = [
    {
      id: 'es1',
      title: 'Delay in server provisioning by client IT team',
      description: 'The client IT team has not provided the necessary server access and credentials as per the agreed timeline. This is blocking our development environment setup.',
      raisedBy: 'John Smith',
      raisedByType: 'implementor',
      raisedAgainst: 'client',
      raisedDate: '2024-03-01',
      priority: 'high',
      status: 'resolved',
      assignedTo: 'Michael Brown',
      category: 'Infrastructure',
      resolvedDate: '2024-03-05',
      resolvedBy: 'Michael Brown',
      resolution: 'Client IT team provided all server credentials. Environment setup completed and verified. Dev team can now proceed with deployment.',
      updates: [
        {
          id: 'u1',
          content: 'Escalated to client CTO. Meeting scheduled for tomorrow.',
          author: 'Michael Brown',
          timestamp: '2024-03-02T10:00:00',
          type: 'comment'
        },
        {
          id: 'u2',
          content: 'Client confirmed server will be ready by EOD Friday.',
          author: 'Michael Brown',
          timestamp: '2024-03-03T14:30:00',
          type: 'comment'
        },
        {
          id: 'u3',
          content: 'Status changed from Open to In Progress',
          author: 'Michael Brown',
          timestamp: '2024-03-02T10:00:00',
          type: 'status_change'
        },
        {
          id: 'u4',
          content: 'Server credentials received. Testing connectivity now.',
          author: 'John Smith',
          timestamp: '2024-03-05T09:00:00',
          type: 'comment'
        },
        {
          id: 'u5',
          content: 'Escalation resolved: Client IT team provided all server credentials. Environment setup completed and verified.',
          author: 'Michael Brown',
          timestamp: '2024-03-05T14:00:00',
          type: 'resolution'
        }
      ],
      documents: [
        {
          id: 'ed1',
          name: 'Server_Access_Request.pdf',
          size: '156 KB',
          uploadedBy: 'John Smith',
          uploadedDate: '2024-03-01',
          type: 'evidence'
        },
        {
          id: 'ed2',
          name: 'Email_Thread_IT_Team.pdf',
          size: '320 KB',
          uploadedBy: 'John Smith',
          uploadedDate: '2024-03-02',
          type: 'evidence'
        }
      ]
    },
    {
      id: 'es2',
      title: 'Incomplete API documentation from implementation team',
      description: 'The implementation team has not provided complete API documentation for the payment gateway integration. Several endpoints are missing details about request/response formats and error codes.',
      raisedBy: 'Client Tech Lead',
      raisedByType: 'client',
      raisedAgainst: 'implementor',
      raisedDate: '2024-03-10',
      priority: 'critical',
      status: 'in-progress',
      assignedTo: 'Sarah Johnson',
      category: 'Documentation',
      updates: [
        {
          id: 'u6',
          content: 'Acknowledged. Our team is working on comprehensive API documentation with examples.',
          author: 'Sarah Johnson',
          timestamp: '2024-03-10T11:00:00',
          type: 'comment'
        },
        {
          id: 'u7',
          content: 'Status changed from Open to In Progress',
          author: 'Sarah Johnson',
          timestamp: '2024-03-10T11:00:00',
          type: 'status_change'
        },
        {
          id: 'u8',
          content: 'First draft of documentation uploaded. Please review and let us know if anything else is needed.',
          author: 'Sarah Johnson',
          timestamp: '2024-03-12T16:00:00',
          type: 'comment'
        }
      ],
      documents: [
        {
          id: 'ed3',
          name: 'Missing_Endpoints_List.xlsx',
          size: '45 KB',
          uploadedBy: 'Client Tech Lead',
          uploadedDate: '2024-03-10',
          type: 'evidence'
        },
        {
          id: 'ed4',
          name: 'API_Documentation_v1.pdf',
          size: '2.3 MB',
          uploadedBy: 'Sarah Johnson',
          uploadedDate: '2024-03-12',
          type: 'resolution'
        }
      ]
    },
    {
      id: 'es3',
      title: 'Client feedback delays impacting timeline',
      description: 'We have been waiting for UAT feedback from the client team for over 2 weeks. Multiple follow-ups sent but no response received. This is causing delays in the project timeline.',
      raisedBy: 'Mike Davis',
      raisedByType: 'implementor',
      raisedAgainst: 'client',
      raisedDate: '2024-03-15',
      priority: 'high',
      status: 'open',
      category: 'Communication',
      updates: [
        {
          id: 'u9',
          content: 'Escalation raised. Sent email to project sponsor for intervention.',
          author: 'Mike Davis',
          timestamp: '2024-03-15T10:00:00',
          type: 'comment'
        }
      ],
      documents: [
        {
          id: 'ed5',
          name: 'UAT_Signoff_Pending.pdf',
          size: '180 KB',
          uploadedBy: 'Mike Davis',
          uploadedDate: '2024-03-15',
          type: 'evidence'
        }
      ]
    },
    {
      id: 'es4',
      title: 'Poor code quality in recent delivery',
      description: 'The code delivered in Sprint 5 has multiple quality issues - no unit tests, hardcoded values, and does not follow agreed coding standards. This needs immediate attention.',
      raisedBy: 'Client QA Manager',
      raisedByType: 'client',
      raisedAgainst: 'implementor',
      raisedDate: '2024-03-18',
      priority: 'critical',
      status: 'open',
      category: 'Quality',
      updates: [],
      documents: [
        {
          id: 'ed6',
          name: 'Code_Review_Report.pdf',
          size: '670 KB',
          uploadedBy: 'Client QA Manager',
          uploadedDate: '2024-03-18',
          type: 'evidence'
        }
      ]
    }
  ];

  const statusBadge = getStatusBadge(projectStatus);

  return (
    <>
    <div className={`flex-1 h-full flex flex-col ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      {/* Header */}
      <div className={`border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-8 py-6">
          {/* Back Button & Title Row */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className={`text-2xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {project.name}
              </h1>
              <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                {project.client} • {project.partner} • {project.product} • {project.id}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              {/* Notification Button */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowMoreMenu(false);
                  }}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode ? 'hover:bg-neutral-700 text-neutral-300' : 'hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  <Bell className="w-5 h-5" strokeWidth={1.5} />
                </button>

                {/* Notification Dropdown */}
                {showNotifications && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowNotifications(false)} />
                    <div className={`absolute right-0 mt-2 w-80 rounded-xl shadow-lg border z-20 ${
                      isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}>
                      <div className={`p-4 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                        <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          Project Notifications
                        </h3>
                      </div>
                      <div className="p-4">
                        <div className={`text-sm text-center py-8 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          No new notifications
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Bookmark Button */}
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode ? 'hover:bg-neutral-700 text-neutral-300' : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <Bookmark 
                  className="w-5 h-5" 
                  strokeWidth={1.5} 
                  fill={isBookmarked ? 'currentColor' : 'none'}
                />
              </button>

              {/* More Menu */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowMoreMenu(!showMoreMenu);
                    setShowNotifications(false);
                  }}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode ? 'hover:bg-neutral-700 text-neutral-300' : 'hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  <MoreVertical className="w-5 h-5" strokeWidth={1.5} />
                </button>

                {/* More Menu Dropdown */}
                {showMoreMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowMoreMenu(false)} />
                    <div className={`absolute right-0 mt-2 w-56 rounded-xl shadow-lg border z-20 ${
                      isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}>
                      <div className="p-2">
                        {(userType === 'rockeye_admin' || userType === 'partner') && (
                          <>
                            <button 
                              onClick={() => {
                                setShowEditProjectModal(true);
                                setShowMoreMenu(false);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                                isDarkMode ? 'hover:bg-neutral-700 text-neutral-300' : 'hover:bg-slate-100 text-slate-700'
                              }`}
                            >
                              <Edit className="w-4 h-4" strokeWidth={1.5} />
                              Edit Project
                            </button>
                            <button 
                              onClick={() => {
                                setShowProjectSettings(true);
                                setShowMoreMenu(false);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                                isDarkMode ? 'hover:bg-neutral-700 text-neutral-300' : 'hover:bg-slate-100 text-slate-700'
                              }`}
                            >
                              <Settings className="w-4 h-4" strokeWidth={1.5} />
                              Project Settings
                            </button>
                            <div className={`h-px my-2 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`} />
                          </>
                        )}
                        <button 
                          onClick={() => {
                            setView('activity-log');
                            setShowMoreMenu(false);
                          }}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                            isDarkMode ? 'hover:bg-neutral-700 text-neutral-300' : 'hover:bg-slate-100 text-slate-700'
                          }`}
                        >
                          <Activity className="w-4 h-4" strokeWidth={1.5} />
                          View Activity Log
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Separator */}
              <div className={`h-6 w-px mx-1 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-300'}`} />
              
              {/* Back Button */}
              <button
                onClick={onBack}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-700 text-neutral-300'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Project Info Cards */}
          {/* Navigation Tabs */}
          <div className="flex items-center gap-1 border-b -mb-px overflow-x-auto" style={{ borderColor: isDarkMode ? '#404040' : '#e2e8f0' }}>
            {[
              { id: 'activity', label: 'Activity', icon: Activity },
              { id: 'messages', label: 'Message Board', icon: MessageSquare },
              { id: 'todos', label: 'To-Dos', icon: CheckCircle },
              { id: 'schedule', label: 'Schedule', icon: Calendar },
              { id: 'docs', label: 'Docs & Files', icon: FileText },
              { id: 'chat', label: 'Chat', icon: MessageSquare },
              { id: 'customizations', label: 'Customizations', icon: Settings },
              { id: 'escalations', label: 'Escalations', icon: Flag },
              { id: 'team', label: 'Team', icon: Users }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? isDarkMode
                        ? 'border-white text-white'
                        : 'border-black text-black'
                      : isDarkMode
                      ? 'border-transparent text-neutral-400 hover:text-neutral-200'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="grid grid-cols-[2fr_1fr] gap-6">
            {/* Main Content Column */}
            <div className="min-w-0">
              {/* Activity Tab */}
              {activeTab === 'activity' && (
                <ActivityTab project={project} isDarkMode={isDarkMode} messages={messages} todoLists={todoLists} events={events} setActiveTab={setActiveTab} />
              )}

              {/* Messages Tab */}
              {activeTab === 'messages' && (
                <MessagesTab messages={messages} isDarkMode={isDarkMode} userType={userType} />
              )}

              {/* To-Dos Tab */}
              {activeTab === 'todos' && (
                <TodosTab todoLists={todoLists} isDarkMode={isDarkMode} userType={userType} teamMembers={project.teamMembers} />
              )}

              {/* Schedule Tab */}
              {activeTab === 'schedule' && (
                <ScheduleTab events={events} isDarkMode={isDarkMode} userType={userType} todoLists={todoLists} project={project} />
              )}

              {/* Docs & Files Tab */}
              {activeTab === 'docs' && (
                <DocsFilesTab documents={documents} files={files} isDarkMode={isDarkMode} userType={userType} />
              )}

              {/* Chat Tab */}
              {activeTab === 'chat' && (
                <ChatTab messages={chatMessages} isDarkMode={isDarkMode} userType={userType} />
              )}

              {/* Customizations Tab */}
              {activeTab === 'customizations' && (
                <CustomizationsTab customizations={customizations} isDarkMode={isDarkMode} userType={userType} />
              )}

              {/* Escalations Tab */}
              {activeTab === 'escalations' && (
                <EscalationsTab escalations={escalations} isDarkMode={isDarkMode} userType={userType} />
              )}

              {/* Team Tab */}
              {activeTab === 'team' && (
                <TeamTab project={project} isDarkMode={isDarkMode} userType={userType} onClientClick={onClientClick} />
              )}
            </div>

            {/* Sidebar Column - Project Information */}
            <div className="space-y-4">
              {/* Project Details Card */}
              <div className={`rounded-xl border p-5 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Project Details
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Status</div>
                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium inline-flex border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusBadge.dotColor}`} />
                      {statusBadge.label}
                    </div>
                  </div>
                  <div>
                    <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Progress</div>
                    <div className="flex items-center gap-3">
                      <div className={`flex-1 h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                        <div className="h-full bg-blue-500 transition-all" style={{ width: `${project.progress}%` }} />
                      </div>
                      <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {project.progress}%
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Start Date</div>
                      <div className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        {new Date(project.startDate).toLocaleDateString()}
                      </div>
                    </div>
                    <div>
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Target Date</div>
                      <div className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        {new Date(project.targetDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats Card */}
              <div className={`rounded-xl border p-5 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Messages</span>
                    <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {messages.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>To-Dos</span>
                    <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {todoLists.reduce((sum: number, list: TodoList) => sum + list.completedCount, 0)}/{todoLists.reduce((sum: number, list: TodoList) => sum + list.totalCount, 0)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Events</span>
                    <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {events.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Customizations</span>
                    <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {customizations.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Escalations</span>
                    <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {escalations.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Lifecycle Card */}
              {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
                <div className={`rounded-xl border p-5 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                  <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Project Lifecycle
                  </h3>
                  <div className="space-y-2">
                    {/* Start/Resume Project */}
                    {(projectStatus === 'planning' || projectStatus === 'on-hold') && (
                      <button
                        onClick={() => handleLifecycleAction('start', 'in-progress', projectStatus === 'on-hold' ? 'Resume Project' : 'Start Project')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-green-500/10 text-green-500 hover:bg-green-500/20 border border-green-500/30'
                            : 'bg-green-50 text-green-600 hover:bg-green-100 border border-green-200'
                        }`}
                      >
                        <Play className="w-4 h-4" strokeWidth={1.5} />
                        {projectStatus === 'on-hold' ? 'Resume Project' : 'Start Project'}
                      </button>
                    )}

                    {/* Hold Project */}
                    {projectStatus === 'in-progress' && (
                      <button
                        onClick={() => handleLifecycleAction('hold', 'on-hold', 'Hold Project')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 border border-yellow-500/30'
                            : 'bg-yellow-50 text-yellow-600 hover:bg-yellow-100 border border-yellow-200'
                        }`}
                      >
                        <Pause className="w-4 h-4" strokeWidth={1.5} />
                        Hold Project
                      </button>
                    )}

                    {/* Complete Project */}
                    {(projectStatus === 'in-progress' || projectStatus === 'on-hold') && (
                      <button
                        onClick={() => handleLifecycleAction('complete', 'completed', 'Complete Project')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border border-blue-500/30'
                            : 'bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200'
                        }`}
                      >
                        <CheckCircle className="w-4 h-4" strokeWidth={1.5} />
                        Complete Project
                      </button>
                    )}

                    {/* Cancel Project */}
                    {projectStatus !== 'cancelled' && projectStatus !== 'completed' && (
                      <button
                        onClick={() => handleLifecycleAction('cancel', 'cancelled', 'Cancel Project')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/30'
                            : 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                        }`}
                      >
                        <StopCircle className="w-4 h-4" strokeWidth={1.5} />
                        Cancel Project
                      </button>
                    )}

                    {/* Reopen Project */}
                    {(projectStatus === 'completed' || projectStatus === 'cancelled') && (
                      <button
                        onClick={() => handleLifecycleAction('reopen', 'in-progress', 'Reopen Project')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isDarkMode
                            ? 'bg-purple-500/10 text-purple-500 hover:bg-purple-500/20 border border-purple-500/30'
                            : 'bg-purple-50 text-purple-600 hover:bg-purple-100 border border-purple-200'
                        }`}
                      >
                        <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
                        Reopen Project
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Team Card */}
              <div className={`rounded-xl border p-5 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
                <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Team
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Project Manager</div>
                    <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {project.teamLead}
                    </div>
                  </div>
                  {project.countryHead && (
                    <div>
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Country Head</div>
                      <div className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        {project.countryHead}
                      </div>
                    </div>
                  )}
                  {project.successManager && (
                    <div>
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Success Manager</div>
                      <div className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        {project.successManager}
                      </div>
                    </div>
                  )}
                  {project.accountManager && (
                    <div>
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Account Manager</div>
                      <div className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        {project.accountManager}
                      </div>
                    </div>
                  )}
                  <div>
                    <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Team Members</div>
                    <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {project.teamMembers.length} members
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Lifecycle Action Modal */}
    {showLifecycleActionModal && lifecycleAction && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className={`w-full max-w-md rounded-2xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
          <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
            <div className="flex items-center justify-between">
              <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {lifecycleAction.label}
              </h2>
              <button
                onClick={() => {
                  setShowLifecycleActionModal(false);
                  setLifecycleAction(null);
                  setLifecycleNotes('');
                }}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-700 text-neutral-400'
                    : 'hover:bg-slate-100 text-slate-500'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="mb-4">
              <p className={`text-sm mb-4 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                {lifecycleAction.type === 'cancel' 
                  ? 'Please provide a reason for cancelling this project. This will be recorded in the activity log.'
                  : lifecycleAction.type === 'hold'
                  ? 'Please explain why this project is being put on hold. This will help the team understand the context.'
                  : lifecycleAction.type === 'complete'
                  ? 'Add any final notes about the project completion. This will be recorded in the activity log.'
                  : lifecycleAction.type === 'reopen'
                  ? 'Please explain why this project is being reopened. This will help the team understand the context.'
                  : 'Add notes about why this project is starting. This will be recorded in the activity log.'}
              </p>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Notes {lifecycleAction.type === 'cancel' || lifecycleAction.type === 'hold' ? '(Required)' : '(Optional)'}
              </label>
              <textarea
                value={lifecycleNotes}
                onChange={(e) => setLifecycleNotes(e.target.value)}
                placeholder={`Enter ${lifecycleAction.type === 'cancel' ? 'cancellation reason' : lifecycleAction.type === 'hold' ? 'reason for hold' : 'notes'}...`}
                rows={4}
                className={`w-full px-3 py-2 rounded-lg border text-sm ${
                  isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                }`}
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowLifecycleActionModal(false);
                  setLifecycleAction(null);
                  setLifecycleNotes('');
                }}
                className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-200 text-slate-900 hover:bg-slate-300'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={confirmLifecycleAction}
                disabled={(lifecycleAction.type === 'cancel' || lifecycleAction.type === 'hold') && !lifecycleNotes.trim()}
                className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  (lifecycleAction.type === 'cancel' || lifecycleAction.type === 'hold') && !lifecycleNotes.trim()
                    ? isDarkMode
                      ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : lifecycleAction.type === 'cancel'
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : lifecycleAction.type === 'hold'
                    ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                    : lifecycleAction.type === 'complete'
                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                    : lifecycleAction.type === 'start'
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-purple-500 text-white hover:bg-purple-600'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>
    )}

    {/* Edit Project Modal */}
    {showEditProjectModal && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className={`w-full max-w-2xl rounded-2xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
          <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
            <div className="flex items-center justify-between">
              <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Edit Project
              </h2>
              <button
                onClick={() => setShowEditProjectModal(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
          <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Project Name
              </label>
              <input
                type="text"
                defaultValue={project.name}
                className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                  isDarkMode 
                    ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400' 
                    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                }`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Description
              </label>
              <textarea
                rows={4}
                defaultValue={project.description}
                className={`w-full px-4 py-2.5 rounded-lg border text-sm resize-none ${
                  isDarkMode 
                    ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400' 
                    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                }`}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Start Date
                </label>
                <input
                  type="date"
                  defaultValue={project.startDate}
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                    isDarkMode 
                      ? 'bg-neutral-700 border-neutral-600 text-white' 
                      : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Target Date
                </label>
                <input
                  type="date"
                  defaultValue={project.targetDate}
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                    isDarkMode 
                      ? 'bg-neutral-700 border-neutral-600 text-white' 
                      : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Priority
                </label>
                <select
                  defaultValue={project.priority}
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                    isDarkMode 
                      ? 'bg-neutral-700 border-neutral-600 text-white' 
                      : 'bg-white border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>
          </div>
          <div className={`p-6 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'} flex gap-3 justify-end`}>
            <button
              onClick={() => setShowEditProjectModal(false)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode 
                  ? 'bg-neutral-700 text-white hover:bg-neutral-600' 
                  : 'bg-white text-slate-900 border border-slate-300 hover:bg-slate-50'
              }`}
            >
              Cancel
            </button>
            <button
              onClick={() => {
                // Handle save logic here
                setShowEditProjectModal(false);
              }}
              className="px-4 py-2.5 rounded-lg text-sm font-medium bg-black text-white hover:bg-neutral-800 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    )}

    {/* Project Settings Modal */}
    {showProjectSettings && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className={`w-full max-w-2xl rounded-2xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
          <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
            <div className="flex items-center justify-between">
              <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Project Settings
              </h2>
              <button
                onClick={() => setShowProjectSettings(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
                }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
          <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
            {/* Notifications */}
            <div>
              <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Notifications
              </h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Email notifications for new messages
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Email notifications for task assignments
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Email notifications for milestone completions
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded"
                  />
                </label>
              </div>
            </div>

            {/* Access Control */}
            <div>
              <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Access Control
              </h3>
              <div className="space-y-3">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Project Visibility
                  </label>
                  <select
                    defaultValue="team"
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                      isDarkMode 
                        ? 'bg-neutral-700 border-neutral-600 text-white' 
                        : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="private">Private - Only team members</option>
                    <option value="team">Team - All team members and managers</option>
                    <option value="organization">Organization - Everyone in organization</option>
                  </select>
                </div>
                <label className="flex items-center justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Allow team members to invite others
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded"
                  />
                </label>
              </div>
            </div>

            {/* Project Preferences */}
            <div>
              <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Preferences
              </h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Enable automatic progress tracking
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Show completed tasks
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded"
                  />
                </label>
              </div>
            </div>

            {/* Danger Zone */}
            <div className={`p-4 rounded-lg border ${isDarkMode ? 'bg-red-900/10 border-red-800' : 'bg-red-50 border-red-200'}`}>
              <h3 className={`text-sm font-semibold mb-2 ${isDarkMode ? 'text-red-400' : 'text-red-900'}`}>
                Danger Zone
              </h3>
              <p className={`text-xs mb-3 ${isDarkMode ? 'text-red-300' : 'text-red-700'}`}>
                These actions cannot be undone. Please proceed with caution.
              </p>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  isDarkMode 
                    ? 'border-red-800 text-red-400 hover:bg-red-900/20' 
                    : 'border-red-300 text-red-700 hover:bg-red-100'
                }`}
              >
                Archive Project
              </button>
            </div>
          </div>
          <div className={`p-6 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'} flex gap-3 justify-end`}>
            <button
              onClick={() => setShowProjectSettings(false)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode 
                  ? 'bg-neutral-700 text-white hover:bg-neutral-600' 
                  : 'bg-white text-slate-900 border border-slate-300 hover:bg-slate-50'
              }`}
            >
              Cancel
            </button>
            <button
              onClick={() => {
                // Handle save logic here
                setShowProjectSettings(false);
              }}
              className="px-4 py-2.5 rounded-lg text-sm font-medium bg-black text-white hover:bg-neutral-800 transition-colors"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}

// Activity Tab Component
function ActivityTab({ project, isDarkMode, messages, todoLists, events, setActiveTab }: any) {
  const recentActivity = [
    { type: 'message', title: 'New message in Message Board', author: 'Sarah Johnson', time: '2 hours ago', icon: MessageSquare, targetTab: 'messages' },
    { type: 'todo', title: 'Task completed: Configure Finance module', author: 'Sarah Johnson', time: '4 hours ago', icon: CheckCircle, targetTab: 'todos' },
    { type: 'file', title: 'File uploaded: Architecture_Diagram.png', author: 'Mike Davis', time: '1 day ago', icon: Paperclip, targetTab: 'files' },
    { type: 'milestone', title: 'Milestone completed: Requirements Sign-off', author: 'John Smith', time: '2 days ago', icon: Target, targetTab: 'schedule' },
    { type: 'chat', title: 'New message in Chat', author: 'Emily Chen', time: '3 days ago', icon: MessageSquare, targetTab: 'chat' }
  ];

  const handleActivityClick = (targetTab: string) => {
    setActiveTab(targetTab);
  };

  return (
    <div className="space-y-6">
      {/* Recent Activity */}
      <div className={`rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}>
        <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Recent Activity
          </h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentActivity.map((activity, idx) => {
              const Icon = activity.icon;
              return (
                <div 
                  key={idx} 
                  onClick={() => handleActivityClick(activity.targetTab)}
                  className={`flex items-start gap-4 p-3 -mx-3 rounded-lg cursor-pointer transition-colors ${
                    isDarkMode 
                      ? 'hover:bg-neutral-700/50' 
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'}`}>
                    <Icon className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <div className={`text-sm font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {activity.title}
                    </div>
                    <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      {activity.author} • {activity.time}
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`} strokeWidth={1.5} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// Messages Tab Component
function MessagesTab({ messages, isDarkMode, userType }: any) {
  const [expandedMessage, setExpandedMessage] = useState<string | null>(null);
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [newComment, setNewComment] = useState<{ [key: string]: string }>({});

  return (
    <div className="space-y-4">
      {/* New Message Button */}
      {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
        <button 
          onClick={() => setShowNewMessageModal(true)}
          className={`w-full p-4 rounded-xl border-2 border-dashed flex items-center justify-center gap-2 transition-colors ${
            isDarkMode
              ? 'border-neutral-700 hover:border-neutral-600 hover:bg-neutral-800 text-neutral-400'
              : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-600'
          }`}>
          <Plus className="w-5 h-5" strokeWidth={1.5} />
          <span className="font-medium">New Message</span>
        </button>
      )}

      {/* New Message Modal */}
      {showNewMessageModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowNewMessageModal(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  New Message
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Post a message to the project board
                </p>
              </div>
              <button
                onClick={() => setShowNewMessageModal(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-700 text-neutral-300'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Title *
                  </label>
                  <input
                    type="text"
                    placeholder="Enter message title"
                    className={`w-full px-3 py-2 rounded-lg border text-sm ${
                      isDarkMode 
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400' 
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Category *
                  </label>
                  <select className={`w-full px-3 py-2 rounded-lg border text-sm ${
                    isDarkMode 
                      ? 'bg-neutral-700 border-neutral-600 text-white' 
                      : 'bg-white border-slate-200 text-slate-900'
                  }`}>
                    <option value="">Select category</option>
                    <option>announcement</option>
                    <option>discussion</option>
                    <option>question</option>
                    <option>update</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Message *
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Type your message here..."
                    className={`w-full px-3 py-2 rounded-lg border text-sm resize-none ${
                      isDarkMode 
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400' 
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Attachments
                  </label>
                  <div className="flex items-center gap-2">
                    <button className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${
                      isDarkMode 
                        ? 'border-neutral-600 hover:bg-neutral-700 text-neutral-300' 
                        : 'border-slate-300 hover:bg-slate-50 text-slate-600'
                    }`}>
                      <Paperclip className="w-4 h-4" strokeWidth={1.5} />
                      Attach files
                    </button>
                    <button className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${
                      isDarkMode 
                        ? 'border-neutral-600 hover:bg-neutral-700 text-neutral-300' 
                        : 'border-slate-300 hover:bg-slate-50 text-slate-600'
                    }`}>
                      <Image className="w-4 h-4" strokeWidth={1.5} />
                      Add image
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <button
                    onClick={() => setShowNewMessageModal(false)}
                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                      isDarkMode
                        ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                        : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShowNewMessageModal(false)}
                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                      isDarkMode
                        ? 'bg-white text-black hover:bg-neutral-200'
                        : 'bg-black text-white hover:bg-gray-800'
                    }`}
                  >
                    Post Message
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

      {/* Messages List */}
      {messages.map((message: Message) => (
        <div
          key={message.id}
          className={`rounded-xl overflow-hidden ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'
          }`}
        >
          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {message.pinned && (
                    <div className="p-1 rounded bg-amber-500/10">
                      <Flag className="w-3 h-3 text-amber-600" strokeWidth={1.5} fill="currentColor" />
                    </div>
                  )}
                  <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {message.title}
                  </h3>
                  <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      message.category === 'announcement' ? 'bg-blue-500' :
                      message.category === 'discussion' ? 'bg-purple-500' :
                      message.category === 'question' ? 'bg-amber-500' :
                      'bg-green-500'
                    }`} />
                    {message.category}
                  </span>
                </div>
                <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {message.author} • {message.authorRole} • {new Date(message.timestamp).toLocaleDateString()}
                </div>
              </div>
            </div>

            {/* Content */}
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
              {message.content}
            </p>

            {/* Attachments */}
            {message.attachments.length > 0 && (
              <div className="mb-4">
                {message.attachments.map((att) => (
                  <div key={att.id} className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg mr-2 ${
                    isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                  }`}>
                    <Paperclip className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-sm">{att.name}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className={`flex items-center gap-4 pt-4 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <button
                onClick={() => setExpandedMessage(expandedMessage === message.id ? null : message.id)}
                className={`flex items-center gap-2 text-sm ${isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                {message.comments.length} Comments
              </button>
            </div>
          </div>

          {/* Comments Section */}
          {expandedMessage === message.id && (
            <div className={`p-6 pt-4 space-y-4 border-t ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
              {/* Existing Comments */}
              {message.comments.length > 0 && (
                <div className="space-y-3">
                  {message.comments.map((comment) => (
                    <div key={comment.id} className={`p-4 rounded-lg ${isDarkMode ? 'bg-neutral-900 border border-neutral-700' : 'bg-slate-50 border border-slate-200'}`}>
                      <div className={`text-sm font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {comment.author}
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        {comment.content}
                      </p>
                      <div className={`text-xs mt-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        {new Date(comment.timestamp).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Comment Input */}
              <div className={`rounded-lg border overflow-hidden ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-white border-slate-300'}`}>
                <textarea
                  value={newComment[message.id] || ''}
                  onChange={(e) => setNewComment({ ...newComment, [message.id]: e.target.value })}
                  placeholder="Write a comment..."
                  rows={3}
                  className={`w-full px-4 py-3 border-0 focus:outline-none focus:ring-0 resize-none ${
                    isDarkMode 
                      ? 'bg-neutral-900 text-white placeholder-neutral-500' 
                      : 'bg-white text-slate-900 placeholder-slate-400'
                  }`}
                />
                <div className={`px-3 py-2.5 border-t flex items-center justify-end ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                  <button
                    onClick={() => {
                      if ((newComment[message.id] || '').trim()) {
                        setNewComment({ ...newComment, [message.id]: '' });
                      }
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                      (newComment[message.id] || '').trim()
                        ? 'bg-black hover:bg-neutral-800 text-white'
                        : isDarkMode
                        ? 'bg-neutral-800 text-neutral-600 cursor-not-allowed'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                    disabled={!(newComment[message.id] || '').trim()}
                  >
                    <Send className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-sm">Post Comment</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// To-Dos Tab Component
function TodosTab({ todoLists: initialTodoLists, isDarkMode, userType, teamMembers }: any) {
  const [expandedList, setExpandedList] = useState<string>('tl1');
  const [todoLists, setTodoLists] = useState<TodoList[]>(initialTodoLists);
  const [showNewListModal, setShowNewListModal] = useState(false);
  const [showTodoModal, setShowTodoModal] = useState(false);
  const [editingTodo, setEditingTodo] = useState<{ listId: string; todo?: Todo } | null>(null);
  const [editingList, setEditingList] = useState<TodoList | null>(null);

  // Toggle todo completion
  const toggleTodoComplete = (listId: string, todoId: string) => {
    setTodoLists(prevLists =>
      prevLists.map(list => {
        if (list.id === listId) {
          const updatedTodos = list.todos.map(todo =>
            todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
          );
          const completedCount = updatedTodos.filter(t => t.completed).length;
          return { ...list, todos: updatedTodos, completedCount };
        }
        return list;
      })
    );
  };

  // Delete todo
  const deleteTodo = (listId: string, todoId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    setTodoLists(prevLists =>
      prevLists.map(list => {
        if (list.id === listId) {
          const updatedTodos = list.todos.filter(todo => todo.id !== todoId);
          const completedCount = updatedTodos.filter(t => t.completed).length;
          return { ...list, todos: updatedTodos, totalCount: updatedTodos.length, completedCount };
        }
        return list;
      })
    );
  };

  // Delete list
  const deleteList = (listId: string) => {
    if (!confirm('Are you sure you want to delete this entire list?')) return;
    setTodoLists(prevLists => prevLists.filter(list => list.id !== listId));
  };

  // Get all todos for dependency selection
  const getAllTodos = () => {
    const allTodos: { id: string; title: string; listTitle: string }[] = [];
    todoLists.forEach(list => {
      list.todos.forEach(todo => {
        allTodos.push({ id: todo.id, title: todo.title, listTitle: list.title });
      });
    });
    return allTodos;
  };

  // Check if a todo has dependencies that are incomplete
  const hasIncompleteDependencies = (todo: Todo) => {
    if (!todo.dependencies || todo.dependencies.length === 0) return false;
    
    for (const list of todoLists) {
      for (const t of list.todos) {
        if (todo.dependencies.includes(t.id) && !t.completed) {
          return true;
        }
      }
    }
    return false;
  };

  // Get dependency names
  const getDependencyNames = (dependencies?: string[]) => {
    if (!dependencies || dependencies.length === 0) return [];
    
    const names: string[] = [];
    todoLists.forEach(list => {
      list.todos.forEach(todo => {
        if (dependencies.includes(todo.id)) {
          names.push(todo.title);
        }
      });
    });
    return names;
  };

  return (
    <div className="space-y-4">
      {/* New List Button */}
      {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
        <button 
          onClick={() => {
            setEditingList(null);
            setShowNewListModal(true);
          }}
          className={`w-full p-4 rounded-xl border-2 border-dashed flex items-center justify-center gap-2 transition-colors ${
            isDarkMode
              ? 'border-neutral-700 hover:border-neutral-600 hover:bg-neutral-800 text-neutral-400'
              : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-600'
          }`}
        >
          <Plus className="w-5 h-5" strokeWidth={1.5} />
          <span className="font-medium">New To-Do List</span>
        </button>
      )}

      {/* To-Do Lists */}
      {todoLists.map((list: TodoList) => (
        <div
          key={list.id}
          className={`rounded-xl overflow-hidden ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'
          }`}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div 
                className="flex-1 cursor-pointer"
                onClick={() => setExpandedList(expandedList === list.id ? '' : list.id)}
              >
                <div className="flex items-center gap-3 mb-2">
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 transition-transform ${
                      expandedList === list.id ? '' : '-rotate-90'
                    } ${isDarkMode ? 'text-neutral-400' : 'text-slate-400'}`}
                    strokeWidth={1.5}
                  />
                  <h3 className={`text-lg font-semibold truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {list.title}
                  </h3>
                </div>
                <p className={`text-sm ml-8 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {list.description}
                </p>
                {(list.startDate || list.endDate) && (
                  <div className={`flex items-center gap-3 ml-8 mt-1 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    {list.startDate && <span>Start: {new Date(list.startDate).toLocaleDateString()}</span>}
                    {list.endDate && <span>End: {new Date(list.endDate).toLocaleDateString()}</span>}
                  </div>
                )}
                {(list.phase || list.milestone) && (
                  <div className="flex items-center gap-2 ml-8 mt-2 flex-wrap">
                    {list.phase && (
                      <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs flex-shrink-0 border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                        {list.phase}
                      </span>
                    )}
                    {list.milestone && (
                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded text-xs flex-shrink-0 border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                        <Milestone className="w-3 h-3 flex-shrink-0 text-purple-500" strokeWidth={1.5} />
                        {list.milestone}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {list.completedCount}/{list.totalCount}
                  </div>
                  <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    {Math.round((list.completedCount / list.totalCount) * 100)}% complete
                  </div>
                </div>
                {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingList(list);
                        setShowNewListModal(true);
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Edit className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteList(list.id);
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        isDarkMode ? 'hover:bg-neutral-700 text-neutral-400 hover:text-red-400' : 'hover:bg-slate-100 text-slate-600 hover:text-red-600'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Progress Bar */}
            <div className={`w-full h-2 rounded-full overflow-hidden mb-4 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
              <div 
                className="h-full bg-blue-500 transition-all" 
                style={{ width: `${(list.completedCount / list.totalCount) * 100}%` }} 
              />
            </div>
          </div>

          {/* Tasks */}
          {expandedList === list.id && (
            <div className={`px-6 pb-6 ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
              {/* Add Task Button */}
              {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
                <button
                  onClick={() => {
                    setEditingTodo({ listId: list.id });
                    setShowTodoModal(true);
                  }}
                  className={`w-full p-3 rounded-lg border border-dashed mb-3 flex items-center justify-center gap-2 transition-colors ${
                    isDarkMode
                      ? 'border-neutral-700 hover:border-neutral-600 hover:bg-neutral-800 text-neutral-500'
                      : 'border-slate-300 hover:border-slate-400 hover:bg-white text-slate-600'
                  }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Add Task</span>
                </button>
              )}

              <div className="space-y-2">
                {list.todos.map((todo: Todo) => {
                  const hasBlockingDeps = hasIncompleteDependencies(todo);
                  const depNames = getDependencyNames(todo.dependencies);
                  
                  return (
                    <div
                      key={todo.id}
                      className={`group relative flex items-start gap-3 p-3 rounded-lg transition-all ${
                        todo.completed
                          ? isDarkMode ? 'bg-neutral-800/50' : 'bg-slate-100'
                          : isDarkMode ? 'bg-neutral-800' : 'bg-white'
                      } ${hasBlockingDeps && !todo.completed ? 'opacity-60' : ''}`}
                    >
                      <div className="pt-0.5 flex-shrink-0">
                        <button
                          onClick={() => toggleTodoComplete(list.id, todo.id)}
                          disabled={hasBlockingDeps && !todo.completed}
                          className="disabled:cursor-not-allowed"
                        >
                          {todo.completed ? (
                            <CheckCircle className="w-5 h-5 text-green-600" strokeWidth={1.5} fill="currentColor" />
                          ) : (
                            <Circle className={`w-5 h-5 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`} strokeWidth={1.5} />
                          )}
                        </button>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm font-medium ${
                          todo.completed
                            ? isDarkMode ? 'text-neutral-500 line-through' : 'text-slate-500 line-through'
                            : isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {todo.title}
                        </div>
                        {todo.description && (
                          <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            {todo.description}
                          </p>
                        )}
                        <div className={`flex items-center gap-3 mt-2 text-xs flex-wrap ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                          {todo.assignedTo && (
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3 flex-shrink-0" strokeWidth={1.5} />
                              <span className="truncate">{todo.assignedTo}</span>
                            </span>
                          )}
                          {todo.dueDate && (
                            <span className="flex items-center gap-1 flex-shrink-0">
                              <Calendar className="w-3 h-3 flex-shrink-0" strokeWidth={1.5} />
                              {new Date(todo.dueDate).toLocaleDateString()}
                            </span>
                          )}
                          {todo.estimatedHours && (
                            <span className="flex items-center gap-1 flex-shrink-0">
                              <Clock className="w-3 h-3 flex-shrink-0" strokeWidth={1.5} />
                              {todo.estimatedHours}h est.
                            </span>
                          )}
                          {depNames.length > 0 && (
                            <span className="flex items-center gap-1 flex-shrink-0">
                              <GitBranch className="w-3 h-3 flex-shrink-0" strokeWidth={1.5} />
                              {depNames.length} {depNames.length === 1 ? 'dependency' : 'dependencies'}
                            </span>
                          )}
                        </div>
                        {hasBlockingDeps && !todo.completed && (
                          <div className={`mt-2 text-xs ${isDarkMode ? 'text-amber-400' : 'text-amber-600'} flex items-center gap-1`}>
                            <AlertCircle className="w-3 h-3 flex-shrink-0" strokeWidth={1.5} />
                            Blocked by incomplete dependencies
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 self-start pt-0.5">
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{
                          backgroundColor: todo.priority === 'high' ? '#ef4444' : todo.priority === 'medium' ? '#f59e0b' : '#3b82f6'
                        }} />
                        {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
                          <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                            <button 
                              onClick={() => {
                                setEditingTodo({ listId: list.id, todo });
                                setShowTodoModal(true);
                              }}
                              className={`p-1.5 rounded transition-colors ${
                                isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-200 text-slate-600'
                              }`}
                            >
                              <Edit className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </button>
                            <button 
                              onClick={() => deleteTodo(list.id, todo.id)}
                              className={`p-1.5 rounded transition-colors ${
                                isDarkMode ? 'hover:bg-neutral-700 text-neutral-400 hover:text-red-400' : 'hover:bg-slate-200 text-slate-600 hover:text-red-600'
                              }`}
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* New Todo List Modal */}
      {showNewListModal && (
        <TodoListModal
          isDarkMode={isDarkMode}
          editingList={editingList}
          onClose={() => {
            setShowNewListModal(false);
            setEditingList(null);
          }}
          onSave={(listData) => {
            if (editingList) {
              setTodoLists(prevLists =>
                prevLists.map(list => list.id === editingList.id ? { ...list, ...listData } : list)
              );
            } else {
              const newList: TodoList = {
                id: `tl${todoLists.length + 1}`,
                ...listData,
                todos: [],
                completedCount: 0,
                totalCount: 0
              };
              setTodoLists([...todoLists, newList]);
            }
            setShowNewListModal(false);
            setEditingList(null);
          }}
        />
      )}

      {/* Add/Edit Todo Modal */}
      {showTodoModal && editingTodo && (
        <TodoModal
          isDarkMode={isDarkMode}
          listId={editingTodo.listId}
          editingTodo={editingTodo.todo}
          teamMembers={teamMembers}
          allTodos={getAllTodos().filter(t => t.id !== editingTodo.todo?.id)}
          onClose={() => {
            setShowTodoModal(false);
            setEditingTodo(null);
          }}
          onSave={(todoData) => {
            if (editingTodo.todo) {
              // Edit existing todo
              setTodoLists(prevLists =>
                prevLists.map(list => {
                  if (list.id === editingTodo.listId) {
                    const updatedTodos = list.todos.map(todo =>
                      todo.id === editingTodo.todo!.id ? { ...todo, ...todoData } : todo
                    );
                    const completedCount = updatedTodos.filter(t => t.completed).length;
                    return { ...list, todos: updatedTodos, completedCount };
                  }
                  return list;
                })
              );
            } else {
              // Add new todo
              setTodoLists(prevLists =>
                prevLists.map(list => {
                  if (list.id === editingTodo.listId) {
                    const newTodo: Todo = {
                      id: `t${Date.now()}`,
                      completed: false,
                      ...todoData
                    };
                    const updatedTodos = [...list.todos, newTodo];
                    const completedCount = updatedTodos.filter(t => t.completed).length;
                    return { 
                      ...list, 
                      todos: updatedTodos, 
                      totalCount: updatedTodos.length,
                      completedCount 
                    };
                  }
                  return list;
                })
              );
            }
            setShowTodoModal(false);
            setEditingTodo(null);
          }}
        />
      )}
    </div>
  );
}

// Todo List Modal Component
function TodoListModal({ isDarkMode, editingList, onClose, onSave }: any) {
  const [title, setTitle] = useState(editingList?.title || '');
  const [description, setDescription] = useState(editingList?.description || '');
  const [phase, setPhase] = useState(editingList?.phase || '');
  const [milestone, setMilestone] = useState(editingList?.milestone || '');
  const [startDate, setStartDate] = useState(editingList?.startDate || '');
  const [endDate, setEndDate] = useState(editingList?.endDate || '');

  const handleSubmit = () => {
    if (!title.trim()) {
      alert('Please enter a title');
      return;
    }
    onSave({ title, description, phase: phase || undefined, milestone: milestone || undefined, startDate: startDate || undefined, endDate: endDate || undefined });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className={`w-full max-w-2xl rounded-xl shadow-2xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {editingList ? 'Edit To-Do List' : 'New To-Do List'}
          </h2>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
            }`}
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
              List Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Phase 1: Requirements Gathering"
              className={`w-full px-4 py-2.5 rounded-lg text-sm ${
                isDarkMode
                  ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
              }`}
            />
          </div>

          {/* Description */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the purpose of this list..."
              rows={3}
              className={`w-full px-4 py-2.5 rounded-lg text-sm resize-none ${
                isDarkMode
                  ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
              }`}
            />
          </div>

          {/* Phase and Milestone */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Phase
              </label>
              <input
                type="text"
                value={phase}
                onChange={(e) => setPhase(e.target.value)}
                placeholder="e.g., Discovery"
                className={`w-full px-4 py-2.5 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                }`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Milestone
              </label>
              <input
                type="text"
                value={milestone}
                onChange={(e) => setMilestone(e.target.value)}
                placeholder="e.g., Requirements Sign-off"
                className={`w-full px-4 py-2.5 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                }`}
              />
            </div>
          </div>

          {/* Start and End Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white'
                    : 'bg-white border-slate-200 text-slate-900 border'
                }`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white'
                    : 'bg-white border-slate-200 text-slate-900 border'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`flex items-center justify-end gap-3 px-6 py-4 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          <button
            onClick={onClose}
            className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
              isDarkMode
                ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
              isDarkMode
                ? 'bg-white text-black hover:bg-neutral-200'
                : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            {editingList ? 'Update List' : 'Create List'}
          </button>
        </div>
      </div>
    </div>
  );
}

// Todo Modal Component
function TodoModal({ isDarkMode, listId, editingTodo, teamMembers, allTodos, onClose, onSave }: any) {
  const [title, setTitle] = useState(editingTodo?.title || '');
  const [description, setDescription] = useState(editingTodo?.description || '');
  const [assignedTo, setAssignedTo] = useState(editingTodo?.assignedTo || '');
  const [dueDate, setDueDate] = useState(editingTodo?.dueDate || '');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>(editingTodo?.priority || 'medium');
  const [estimatedHours, setEstimatedHours] = useState(editingTodo?.estimatedHours?.toString() || '');
  const [dependencies, setDependencies] = useState<string[]>(editingTodo?.dependencies || []);

  const handleSubmit = () => {
    if (!title.trim()) {
      alert('Please enter a task title');
      return;
    }
    
    onSave({
      title,
      description: description || undefined,
      assignedTo: assignedTo || undefined,
      dueDate: dueDate || undefined,
      priority,
      estimatedHours: estimatedHours ? parseFloat(estimatedHours) : undefined,
      dependencies: dependencies.length > 0 ? dependencies : undefined
    });
  };

  const toggleDependency = (todoId: string) => {
    setDependencies(prev =>
      prev.includes(todoId) ? prev.filter(id => id !== todoId) : [...prev, todoId]
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className={`w-full max-w-3xl rounded-xl shadow-2xl max-h-[90vh] overflow-y-auto ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
        {/* Header */}
        <div className={`sticky top-0 flex items-center justify-between p-6 border-b ${isDarkMode ? 'border-neutral-700 bg-neutral-800' : 'border-slate-200 bg-white'}`}>
          <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {editingTodo ? 'Edit Task' : 'New Task'}
          </h2>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
            }`}
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Title */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
              Task Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Configure user roles and permissions"
              className={`w-full px-4 py-2.5 rounded-lg text-sm ${
                isDarkMode
                  ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
              }`}
            />
          </div>

          {/* Description */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add task details, acceptance criteria, or notes..."
              rows={3}
              className={`w-full px-4 py-2.5 rounded-lg text-sm resize-none ${
                isDarkMode
                  ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
              }`}
            />
          </div>

          {/* Assigned To and Due Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Assign To
              </label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white'
                    : 'bg-white border-slate-200 text-slate-900 border'
                }`}
              >
                <option value="">Unassigned</option>
                {teamMembers.map((member: TeamMember) => (
                  <option key={member.id} value={member.name}>{member.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white'
                    : 'bg-white border-slate-200 text-slate-900 border'
                }`}
              />
            </div>
          </div>

          {/* Priority and Estimated Hours */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Priority
              </label>
              <div className="flex gap-2">
                {(['low', 'medium', 'high'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPriority(p)}
                    className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      priority === p
                        ? p === 'high'
                          ? 'bg-red-500/20 text-red-600 border border-red-500/30'
                          : p === 'medium'
                          ? 'bg-amber-500/20 text-amber-600 border border-amber-500/30'
                          : 'bg-blue-500/20 text-blue-600 border border-blue-500/30'
                        : isDarkMode
                        ? 'bg-neutral-700 text-neutral-400 hover:bg-neutral-600'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Estimated Hours
              </label>
              <input
                type="number"
                value={estimatedHours}
                onChange={(e) => setEstimatedHours(e.target.value)}
                placeholder="e.g., 8"
                min="0"
                step="0.5"
                className={`w-full px-4 py-2.5 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                }`}
              />
            </div>
          </div>

          {/* Dependencies */}
          {allTodos.length > 0 && (
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                <GitBranch className="w-4 h-4 inline mr-1" strokeWidth={1.5} />
                Dependencies (Tasks that must be completed first)
              </label>
              <div className={`max-h-48 overflow-y-auto rounded-lg border ${isDarkMode ? 'border-neutral-600 bg-neutral-700' : 'border-slate-200 bg-slate-50'}`}>
                {allTodos.map((todo: any) => (
                  <label
                    key={todo.id}
                    className={`flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-opacity-80 ${
                      isDarkMode ? 'hover:bg-neutral-600' : 'hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={dependencies.includes(todo.id)}
                      onChange={() => toggleDependency(todo.id)}
                      className="w-4 h-4 rounded"
                    />
                    <div className="flex-1">
                      <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {todo.title}
                      </div>
                      <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                        {todo.listTitle}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
              {dependencies.length > 0 && (
                <p className={`text-xs mt-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                  {dependencies.length} {dependencies.length === 1 ? 'dependency' : 'dependencies'} selected
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={`sticky bottom-0 flex items-center justify-end gap-3 px-6 py-4 border-t ${isDarkMode ? 'border-neutral-700 bg-neutral-800' : 'border-slate-200 bg-white'}`}>
          <button
            onClick={onClose}
            className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
              isDarkMode
                ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
              isDarkMode
                ? 'bg-white text-black hover:bg-neutral-200'
                : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            {editingTodo ? 'Update Task' : 'Create Task'}
          </button>
        </div>
      </div>
    </div>
  );
}

// Schedule Tab Component  
function ScheduleTab({ events: initialEvents, isDarkMode, userType, todoLists, project }: any) {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [viewMode, setViewMode] = useState<'timeline' | 'calendar'>('timeline');
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [showEventTypeDropdown, setShowEventTypeDropdown] = useState(false);
  const [selectedEventType, setSelectedEventType] = useState<'meeting' | 'milestone' | 'deadline' | 'review'>('meeting');

  // Group events by month for calendar view
  const eventsByMonth = events.reduce((acc: any, event: Event) => {
    const month = new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
    if (!acc[month]) acc[month] = [];
    acc[month].push(event);
    return acc;
  }, {});

  // Calculate project timeline
  const projectStart = new Date(project.startDate);
  const projectEnd = new Date(project.targetDate);
  const totalDays = Math.ceil((projectEnd.getTime() - projectStart.getTime()) / (1000 * 60 * 60 * 24));
  const today = new Date();
  const daysElapsed = Math.ceil((today.getTime() - projectStart.getTime()) / (1000 * 60 * 60 * 24));
  const progressPercentage = Math.min(Math.max((daysElapsed / totalDays) * 100, 0), 100);

  // Group todo lists by phase
  const phases = todoLists.reduce((acc: any, list: TodoList) => {
    if (list.phase) {
      if (!acc[list.phase]) {
        acc[list.phase] = {
          lists: [],
          totalTasks: 0,
          completedTasks: 0,
          startDate: list.startDate,
          endDate: list.endDate
        };
      }
      acc[list.phase].lists.push(list);
      acc[list.phase].totalTasks += list.totalCount;
      acc[list.phase].completedTasks += list.completedCount;
      
      // Update date range
      if (!acc[list.phase].startDate || (list.startDate && list.startDate < acc[list.phase].startDate)) {
        acc[list.phase].startDate = list.startDate;
      }
      if (!acc[list.phase].endDate || (list.endDate && list.endDate > acc[list.phase].endDate)) {
        acc[list.phase].endDate = list.endDate;
      }
    }
    return acc;
  }, {});

  const deleteEvent = (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    setEvents(prevEvents => prevEvents.filter(e => e.id !== eventId));
  };

  return (
    <div className="space-y-6">
      {/* Header with View Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('timeline')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'timeline'
                ? isDarkMode
                  ? 'bg-white text-black'
                  : 'bg-black text-white'
                : isDarkMode
                ? 'bg-neutral-800 text-neutral-400 hover:text-white'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <BarChart3 className="w-4 h-4 inline mr-1.5" strokeWidth={1.5} />
            Timeline
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'calendar'
                ? isDarkMode
                  ? 'bg-white text-black'
                  : 'bg-black text-white'
                : isDarkMode
                ? 'bg-neutral-800 text-neutral-400 hover:text-white'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <CalendarDays className="w-4 h-4 inline mr-1.5" strokeWidth={1.5} />
            Calendar
          </button>
        </div>

        {/* New Event Dropdown Button */}
        {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
          <div className="relative">
            <button 
              onClick={() => setShowEventTypeDropdown(!showEventTypeDropdown)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode
                  ? 'bg-neutral-800 text-white hover:bg-neutral-700'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <Plus className="w-4 h-4" strokeWidth={1.5} />
              New Event
              <ChevronDown className={`w-4 h-4 transition-transform ${showEventTypeDropdown ? 'rotate-180' : ''}`} strokeWidth={1.5} />
            </button>

            {/* Event Type Dropdown */}
            {showEventTypeDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowEventTypeDropdown(false)}
                />
                <div className={`absolute right-0 mt-2 w-56 rounded-lg shadow-lg z-50 overflow-hidden ${
                  isDarkMode ? 'bg-neutral-800 border border-neutral-700' : 'bg-white border border-slate-200'
                }`}>
                  <button
                    onClick={() => {
                      setSelectedEventType('meeting');
                      setEditingEvent(null);
                      setShowEventTypeDropdown(false);
                      setShowEventModal(true);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                      isDarkMode ? 'hover:bg-neutral-700 text-white' : 'hover:bg-slate-50 text-slate-900'
                    }`}
                  >
                    <Users className="w-4 h-4 text-blue-500" strokeWidth={1.5} />
                    <div>
                      <div className="text-sm font-medium">Meeting</div>
                      <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                        Schedule a team meeting
                      </div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => {
                      setSelectedEventType('milestone');
                      setEditingEvent(null);
                      setShowEventTypeDropdown(false);
                      setShowEventModal(true);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                      isDarkMode ? 'hover:bg-neutral-700 text-white' : 'hover:bg-slate-50 text-slate-900'
                    }`}
                  >
                    <Flag className="w-4 h-4 text-green-500" strokeWidth={1.5} />
                    <div>
                      <div className="text-sm font-medium">Milestone</div>
                      <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                        Mark a project milestone
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedEventType('deadline');
                      setEditingEvent(null);
                      setShowEventTypeDropdown(false);
                      setShowEventModal(true);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                      isDarkMode ? 'hover:bg-neutral-700 text-white' : 'hover:bg-slate-50 text-slate-900'
                    }`}
                  >
                    <AlertCircle className="w-4 h-4 text-red-500" strokeWidth={1.5} />
                    <div>
                      <div className="text-sm font-medium">Deadline</div>
                      <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                        Set an important deadline
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedEventType('review');
                      setEditingEvent(null);
                      setShowEventTypeDropdown(false);
                      setShowEventModal(true);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                      isDarkMode ? 'hover:bg-neutral-700 text-white' : 'hover:bg-slate-50 text-slate-900'
                    }`}
                  >
                    <CheckCircle className="w-4 h-4 text-purple-500" strokeWidth={1.5} />
                    <div>
                      <div className="text-sm font-medium">Review</div>
                      <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                        Schedule a review session
                      </div>
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Project Timeline Overview */}
      <div className={`p-6 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Project Timeline
            </h3>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              {new Date(project.startDate).toLocaleDateString()} - {new Date(project.targetDate).toLocaleDateString()}
            </p>
          </div>
          <div className="text-right">
            <div className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {Math.round(progressPercentage)}%
            </div>
            <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
              {daysElapsed} of {totalDays} days
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className={`relative w-full h-3 rounded-full overflow-hidden ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
          <div className="h-full bg-blue-500 transition-all" style={{ width: `${progressPercentage}%` }} />
          {/* Today marker */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-red-500"
            style={{ left: `${progressPercentage}%` }}
          >
            <div className={`absolute -top-1 left-1/2 transform -translate-x-1/2 px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap ${isDarkMode ? 'bg-red-500 text-white' : 'bg-red-500 text-white'}`}>
              Today
            </div>
          </div>
        </div>
      </div>

      {/* Timeline View */}
      {viewMode === 'timeline' && (
        <div className="space-y-6">
          {/* Phases */}
          {Object.keys(phases).length > 0 && (
            <div>
              <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                IMPLEMENTATION PHASES
              </h3>
              <div className="space-y-3">
                {Object.entries(phases).map(([phaseName, phaseData]: [string, any]) => {
                  const phaseProgress = phaseData.totalTasks > 0 
                    ? (phaseData.completedTasks / phaseData.totalTasks) * 100 
                    : 0;
                  
                  return (
                    <div
                      key={phaseName}
                      className={`p-5 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`px-3 py-1.5 rounded-lg ${isDarkMode ? 'bg-blue-500/10 border border-blue-500/20' : 'bg-blue-50 border border-blue-200'}`}>
                            <Target className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} strokeWidth={1.5} />
                          </div>
                          <div>
                            <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {phaseName}
                            </h4>
                            {(phaseData.startDate || phaseData.endDate) && (
                              <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                {phaseData.startDate && new Date(phaseData.startDate).toLocaleDateString()}
                                {phaseData.startDate && phaseData.endDate && ' - '}
                                {phaseData.endDate && new Date(phaseData.endDate).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {phaseData.completedTasks}/{phaseData.totalTasks}
                          </div>
                          <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            {Math.round(phaseProgress)}% complete
                          </div>
                        </div>
                      </div>
                      <div className={`w-full h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-200'}`}>
                        <div className="h-full bg-blue-500 transition-all" style={{ width: `${phaseProgress}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Milestones */}
          {events.filter(e => e.type === 'milestone').length > 0 && (
            <div>
              <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                KEY MILESTONES
              </h3>
              <div className="space-y-3">
                {events
                  .filter((e: Event) => e.type === 'milestone')
                  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                  .map((event: Event) => {
                    const eventDate = new Date(event.date);
                    const isPast = eventDate < today;
                    
                    return (
                      <div
                        key={event.id}
                        className={`group p-4 rounded-xl flex items-center gap-4 ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}
                      >
                        <div className={`flex-shrink-0 w-16 h-16 rounded-lg flex flex-col items-center justify-center ${isPast ? 'bg-green-500/10' : 'bg-purple-500/10'}`}>
                          <div className={`text-xs font-medium ${isPast ? 'text-green-600' : 'text-purple-600'}`}>
                            {eventDate.toLocaleDateString('en-US', { month: 'short' })}
                          </div>
                          <div className={`text-2xl font-bold ${isPast ? 'text-green-600' : 'text-purple-600'}`}>
                            {eventDate.getDate()}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {isPast && <CheckCircle className="w-4 h-4 text-green-600" strokeWidth={1.5} />}
                            <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {event.title}
                            </h4>
                          </div>
                          <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            {event.description}
                          </p>
                        </div>
                        {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
                          <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                            <button 
                              onClick={() => {
                                setEditingEvent(event);
                                setShowEventModal(true);
                              }}
                              className={`p-2 rounded-lg transition-colors ${
                                isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                              }`}
                            >
                              <Edit className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                            <button 
                              onClick={() => deleteEvent(event.id)}
                              className={`p-2 rounded-lg transition-colors ${
                                isDarkMode ? 'hover:bg-neutral-700 text-neutral-400 hover:text-red-400' : 'hover:bg-slate-100 text-slate-600 hover:text-red-600'
                              }`}
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* All Events */}
          <div>
            <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              ALL EVENTS & MEETINGS
            </h3>
            <div className="space-y-3">
              {events
                .filter((e: Event) => e.type !== 'milestone')
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .map((event: Event) => (
                  <div
                    key={event.id}
                    className={`group p-4 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`flex-shrink-0 px-3 py-2 rounded-lg text-center ${
                        event.type === 'meeting' ? 'bg-blue-500/10' :
                        event.type === 'deadline' ? 'bg-red-500/10' :
                        'bg-green-500/10'
                      }`}>
                        <div className={`text-xs font-medium ${
                          event.type === 'meeting' ? 'text-blue-600' :
                          event.type === 'deadline' ? 'text-red-600' :
                          'text-green-600'
                        }`}>
                          {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                        </div>
                        <div className={`text-xl font-bold ${
                          event.type === 'meeting' ? 'text-blue-600' :
                          event.type === 'deadline' ? 'text-red-600' :
                          'text-green-600'
                        }`}>
                          {new Date(event.date).getDate()}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {event.title}
                          </h4>
                          <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                              event.type === 'meeting' ? 'bg-blue-500' :
                              event.type === 'deadline' ? 'bg-red-500' :
                              'bg-green-500'
                            }`} />
                            {event.type}
                          </span>
                        </div>
                        <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {event.description}
                        </p>
                        {event.attendees && (
                          <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            Attendees: {event.attendees.join(', ')}
                          </div>
                        )}
                      </div>
                      {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
                        <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                          <button 
                            onClick={() => {
                              setEditingEvent(event);
                              setShowEventModal(true);
                            }}
                            className={`p-2 rounded-lg transition-colors ${
                              isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                            }`}
                          >
                            <Edit className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                          <button 
                            onClick={() => deleteEvent(event.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              isDarkMode ? 'hover:bg-neutral-700 text-neutral-400 hover:text-red-400' : 'hover:bg-slate-100 text-slate-600 hover:text-red-600'
                            }`}
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <div className="space-y-6">
          {Object.entries(eventsByMonth).map(([month, monthEvents]: [string, any]) => (
            <div key={month}>
              <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                {month.toUpperCase()}
              </h3>
              <div className="space-y-3">
                {monthEvents.map((event: Event) => (
                  <div
                    key={event.id}
                    className={`group p-4 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`flex-shrink-0 px-3 py-2 rounded-lg text-center ${
                        event.type === 'milestone' ? 'bg-purple-500/10' :
                        event.type === 'meeting' ? 'bg-blue-500/10' :
                        event.type === 'deadline' ? 'bg-red-500/10' :
                        'bg-green-500/10'
                      }`}>
                        <div className={`text-xl font-bold ${
                          event.type === 'milestone' ? 'text-purple-600' :
                          event.type === 'meeting' ? 'text-blue-600' :
                          event.type === 'deadline' ? 'text-red-600' :
                          'text-green-600'
                        }`}>
                          {new Date(event.date).getDate()}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {event.title}
                          </h4>
                          <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                              event.type === 'milestone' ? 'bg-purple-500' :
                              event.type === 'meeting' ? 'bg-blue-500' :
                              event.type === 'deadline' ? 'bg-red-500' :
                              'bg-green-500'
                            }`} />
                            {event.type}
                          </span>
                        </div>
                        <p className={`text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {event.description}
                        </p>
                        {event.attendees && (
                          <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            Attendees: {event.attendees.join(', ')}
                          </div>
                        )}
                      </div>
                      {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
                        <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                          <button 
                            onClick={() => {
                              setEditingEvent(event);
                              setShowEventModal(true);
                            }}
                            className={`p-2 rounded-lg transition-colors ${
                              isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                            }`}
                          >
                            <Edit className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                          <button 
                            onClick={() => deleteEvent(event.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              isDarkMode ? 'hover:bg-neutral-700 text-neutral-400 hover:text-red-400' : 'hover:bg-slate-100 text-slate-600 hover:text-red-600'
                            }`}
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Event Modal */}
      {showEventModal && (
        <EventModal
          isDarkMode={isDarkMode}
          editingEvent={editingEvent}
          teamMembers={project.teamMembers}
          preSelectedType={selectedEventType}
          onClose={() => {
            setShowEventModal(false);
            setEditingEvent(null);
          }}
          onSave={(eventData) => {
            if (editingEvent) {
              setEvents(prevEvents =>
                prevEvents.map(e => e.id === editingEvent.id ? { ...e, ...eventData } : e)
              );
            } else {
              const newEvent: Event = {
                id: `e${Date.now()}`,
                ...eventData
              };
              setEvents([...events, newEvent]);
            }
            setShowEventModal(false);
            setEditingEvent(null);
          }}
        />
      )}
    </div>
  );
}

// Event Modal Component
function EventModal({ isDarkMode, editingEvent, teamMembers, onClose, onSave, preSelectedType }: any) {
  const [title, setTitle] = useState(editingEvent?.title || '');
  const [description, setDescription] = useState(editingEvent?.description || '');
  const [date, setDate] = useState(editingEvent?.date || '');
  const [time, setTime] = useState(editingEvent?.time || '');
  const [endDate, setEndDate] = useState(editingEvent?.endDate || '');
  const [endTime, setEndTime] = useState(editingEvent?.endTime || '');
  const [type, setType] = useState<'milestone' | 'meeting' | 'deadline' | 'review'>(editingEvent?.type || preSelectedType || 'meeting');
  const [attendees, setAttendees] = useState<string[]>(editingEvent?.attendees || []);
  const [meetingType, setMeetingType] = useState<'online' | 'offline'>(editingEvent?.meetingType || 'online');
  const [meetingLink, setMeetingLink] = useState(editingEvent?.meetingLink || '');
  const [location, setLocation] = useState(editingEvent?.location || '');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = () => {
    if (!title.trim() || !date) {
      alert('Please enter a title and date');
      return;
    }
    
    const eventData: any = { 
      title, 
      description, 
      date, 
      time: time || undefined,
      endDate: endDate || undefined,
      endTime: endTime || undefined,
      type, 
      attendees: attendees.length > 0 ? attendees : undefined
    };

    // Add meeting-specific fields
    if (type === 'meeting') {
      eventData.meetingType = meetingType;
      if (meetingType === 'online') {
        eventData.meetingLink = meetingLink || undefined;
      } else {
        eventData.location = location || undefined;
      }
    }

    onSave(eventData);
  };

  const toggleAttendee = (name: string) => {
    setAttendees(prev =>
      prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
    );
  };

  const selectAllAttendees = () => {
    setAttendees(teamMembers.map((m: TeamMember) => m.name));
  };

  const clearAllAttendees = () => {
    setAttendees([]);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
      <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-xl shadow-2xl z-50 ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          <div>
            <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {editingEvent ? 'Edit Event' : 'New Event'}
            </h2>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              {type === 'meeting' ? 'Schedule a meeting with your team' : 
               type === 'milestone' ? 'Set a project milestone' :
               type === 'deadline' ? 'Add a deadline' : 'Create an event'}
            </p>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
            }`}
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* Title */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {type === 'meeting' ? 'Meeting Title' : type === 'milestone' ? 'Milestone Title' : type === 'deadline' ? 'Deadline Title' : 'Review Title'} *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                type === 'meeting' ? 'e.g., Sprint Planning Meeting' :
                type === 'milestone' ? 'e.g., Beta Release' :
                type === 'deadline' ? 'e.g., Submit Final Report' :
                'e.g., Quarterly Review'
              }
              className={`w-full px-3 py-2.5 rounded-lg text-sm ${
                isDarkMode
                  ? 'bg-neutral-700 border border-neutral-600 text-white placeholder-neutral-400'
                  : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>

          {/* Meeting Type - Only for meetings */}
          {type === 'meeting' && (
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Meeting Type *
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setMeetingType('online')}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    meetingType === 'online'
                      ? isDarkMode
                        ? 'bg-white text-black'
                        : 'bg-black text-white'
                      : isDarkMode
                      ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600 border border-neutral-700'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  Online
                </button>
                <button
                  onClick={() => setMeetingType('offline')}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    meetingType === 'offline'
                      ? isDarkMode
                        ? 'bg-white text-black'
                        : 'bg-black text-white'
                      : isDarkMode
                      ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600 border border-neutral-700'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  In-Person
                </button>
              </div>
            </div>
          )}

          {/* Meeting Link - Only for online meetings */}
          {type === 'meeting' && meetingType === 'online' && (
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Meeting Link
              </label>
              <input
                type="url"
                value={meetingLink}
                onChange={(e) => setMeetingLink(e.target.value)}
                placeholder="e.g., https://zoom.us/j/123456789 or https://meet.google.com/abc-defg-hij"
                className={`w-full px-3 py-2.5 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border border-neutral-600 text-white placeholder-neutral-400'
                    : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400'
                }`}
              />
            </div>
          )}

          {/* Location - Only for offline meetings */}
          {type === 'meeting' && meetingType === 'offline' && (
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Conference Room A, Building 2, 3rd Floor"
                className={`w-full px-3 py-2.5 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border border-neutral-600 text-white placeholder-neutral-400'
                    : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400'
                }`}
              />
            </div>
          )}

          {/* Date and Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Start Date *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={`w-full px-3 py-2.5 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border border-neutral-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-900'
                }`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Start Time
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={`w-full px-3 py-2.5 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border border-neutral-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-900'
                }`}
              />
            </div>
          </div>

          {type === 'meeting' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border border-neutral-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-900'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  End Time
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border border-neutral-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-900'
                  }`}
                />
              </div>
            </div>
          )}

          {/* Description */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={`Add details about this ${type}...`}
              rows={3}
              className={`w-full px-3 py-2.5 rounded-lg text-sm resize-none ${
                isDarkMode
                  ? 'bg-neutral-700 border border-neutral-600 text-white placeholder-neutral-400'
                  : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>

          {/* Attendees - Only for meetings */}
          {type === 'meeting' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Attendees ({attendees.length} selected)
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={selectAllAttendees}
                    className={`text-xs font-medium px-2 py-1 rounded ${
                      isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Select All
                  </button>
                  <button
                    onClick={clearAllAttendees}
                    className={`text-xs font-medium px-2 py-1 rounded ${
                      isDarkMode ? 'text-neutral-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Clear
                  </button>
                </div>
              </div>
              
              {/* Search Input */}
              <div className="relative mb-2">
                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
                  isDarkMode ? 'text-neutral-500' : 'text-slate-400'
                }`} strokeWidth={1.5} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search team members..."
                  className={`w-full pl-9 pr-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              {/* Team Members Grid */}
              <div className={`rounded-lg border max-h-56 overflow-y-auto ${
                isDarkMode ? 'border-neutral-600 bg-neutral-700/50' : 'border-slate-200 bg-slate-50'
              }`}>
                {teamMembers
                  .filter((member: TeamMember) => 
                    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    member.role.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((member: TeamMember) => (
                    <label
                      key={member.id}
                      className={`grid grid-cols-[auto_1fr_1fr] gap-3 items-center px-3 py-2 cursor-pointer transition-colors border-b last:border-b-0 ${
                        isDarkMode 
                          ? 'hover:bg-neutral-600/50 border-neutral-600' 
                          : 'hover:bg-white border-slate-100'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={attendees.includes(member.name)}
                        onChange={() => toggleAttendee(member.name)}
                        className="w-4 h-4 rounded"
                      />
                      <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {member.name}
                      </div>
                      <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        {member.role}
                      </div>
                    </label>
                  ))}
                {teamMembers.filter((member: TeamMember) => 
                  member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  member.role.toLowerCase().includes(searchQuery.toLowerCase())
                ).length === 0 && (
                  <div className={`text-center py-6 text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                    No team members found
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={`flex items-center justify-end gap-3 px-6 py-4 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          <button
            onClick={onClose}
            className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
              isDarkMode
                ? 'bg-neutral-700 text-white hover:bg-neutral-600 border border-neutral-700'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim() || !date}
            className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
              !title.trim() || !date
                ? isDarkMode
                  ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : isDarkMode
                ? 'bg-white text-black hover:bg-neutral-200'
                : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            {editingEvent ? 'Save Changes' : 'Create Event'}
          </button>
        </div>
      </div>
    </>
  );
}

// Docs & Files Tab Component
function DocsFilesTab({ documents: initialDocuments, files: initialFiles, isDarkMode, userType }: any) {
  const [activeSubTab, setActiveSubTab] = useState<'docs' | 'files'>('docs');
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [files, setFiles] = useState<FileUpload[]>(initialFiles);
  const [showNewDocModal, setShowNewDocModal] = useState(false);
  const [showUploadFileModal, setShowUploadFileModal] = useState(false);
  const [editingDoc, setEditingDoc] = useState<Document | null>(null);
  const [editingFile, setEditingFile] = useState<FileUpload | null>(null);

  return (
    <div className="space-y-6">
      {/* Sub Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setActiveSubTab('docs')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeSubTab === 'docs'
              ? isDarkMode
                ? 'bg-white text-black'
                : 'bg-black text-white'
              : isDarkMode
              ? 'bg-neutral-800 text-neutral-400 hover:text-white'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          Documents
        </button>
        <button
          onClick={() => setActiveSubTab('files')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeSubTab === 'files'
              ? isDarkMode
                ? 'bg-white text-black'
                : 'bg-black text-white'
              : isDarkMode
              ? 'bg-neutral-800 text-neutral-400 hover:text-white'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          Files
        </button>
      </div>

      {/* Documents */}
      {activeSubTab === 'docs' && (
        <div className="space-y-4">
          {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
            <button 
              onClick={() => {
                setEditingDoc(null);
                setShowNewDocModal(true);
              }}
              className={`w-full p-4 rounded-xl border-2 border-dashed flex items-center justify-center gap-2 transition-colors ${
                isDarkMode
                  ? 'border-neutral-700 hover:border-neutral-600 hover:bg-neutral-800 text-neutral-400'
                  : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-600'
              }`}
            >
              <Plus className="w-5 h-5" strokeWidth={1.5} />
              <span className="font-medium">New Document</span>
            </button>
          )}

          {documents.map((doc: Document) => (
            <div
              key={doc.id}
              className={`p-5 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'}`}>
                  <FileText className={`w-6 h-6 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {doc.title}
                      </h3>
                      <span className={`px-2 py-0.5 rounded text-xs ${isDarkMode ? 'bg-neutral-700 text-neutral-400' : 'bg-slate-100 text-slate-600'}`}>
                        {doc.category}
                      </span>
                    </div>
                    {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={() => {
                            setEditingDoc(doc);
                            setShowNewDocModal(true);
                          }}
                          className={`p-2 rounded-lg transition-colors ${
                            isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                          }`}
                        >
                          <Edit className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                        <button 
                          onClick={() => {
                            if (confirm('Are you sure you want to delete this document?')) {
                              setDocuments(documents.filter(d => d.id !== doc.id));
                            }
                          }}
                          className={`p-2 rounded-lg transition-colors ${
                            isDarkMode ? 'hover:bg-neutral-700 text-red-400' : 'hover:bg-red-50 text-red-600'
                          }`}
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    )}
                  </div>
                  <p className={`text-sm mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    {doc.content}
                  </p>
                  <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Created by {doc.author} on {new Date(doc.createdDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Files */}
      {activeSubTab === 'files' && (
        <div className="space-y-4">
          {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
            <button 
              onClick={() => {
                setEditingFile(null);
                setShowUploadFileModal(true);
              }}
              className={`w-full p-4 rounded-xl border-2 border-dashed flex items-center justify-center gap-2 transition-colors ${
                isDarkMode
                  ? 'border-neutral-700 hover:border-neutral-600 hover:bg-neutral-800 text-neutral-400'
                  : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-600'
              }`}
            >
              <Upload className="w-5 h-5" strokeWidth={1.5} />
              <span className="font-medium">Upload File</span>
            </button>
          )}

          {files.map((file: FileUpload) => (
            <div
              key={file.id}
              className={`p-5 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'}`}>
                    {file.category === 'image' ? (
                      <Image className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                    ) : file.category === 'video' ? (
                      <Video className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                    ) : (
                      <FileText className={`w-5 h-5 ${isDarkMode ? 'text-neutral-300' : 'text-slate-600'}`} strokeWidth={1.5} />
                    )}
                  </div>
                  <div>
                    <div className={`font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {file.name}
                    </div>
                    <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      {file.size} • Uploaded by {file.uploadedBy} on {new Date(file.uploadedDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => {
                      // Simulate download
                      alert(`Downloading ${file.name}...`);
                    }}
                    className={`p-2 rounded-lg transition-colors ${
                      isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Upload className="w-4 h-4 rotate-180" strokeWidth={1.5} />
                  </button>
                  {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
                    <button 
                      onClick={() => {
                        if (confirm('Are you sure you want to delete this file?')) {
                          setFiles(files.filter(f => f.id !== file.id));
                        }
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        isDarkMode ? 'hover:bg-neutral-700 text-red-400' : 'hover:bg-red-50 text-red-600'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Document Modal */}
      {showNewDocModal && (
        <DocumentModal
          isDarkMode={isDarkMode}
          editingDoc={editingDoc}
          onClose={() => {
            setShowNewDocModal(false);
            setEditingDoc(null);
          }}
          onSave={(docData) => {
            if (editingDoc) {
              setDocuments(prevDocs =>
                prevDocs.map(d => d.id === editingDoc.id ? { ...d, ...docData } : d)
              );
            } else {
              const newDoc: Document = {
                id: `doc${Date.now()}`,
                ...docData,
                createdDate: new Date().toISOString(),
                author: 'Current User'
              };
              setDocuments([...documents, newDoc]);
            }
            setShowNewDocModal(false);
            setEditingDoc(null);
          }}
        />
      )}

      {/* Upload File Modal */}
      {showUploadFileModal && (
        <FileUploadModal
          isDarkMode={isDarkMode}
          onClose={() => {
            setShowUploadFileModal(false);
            setEditingFile(null);
          }}
          onSave={(fileData) => {
            const newFile: FileUpload = {
              id: `file${Date.now()}`,
              ...fileData,
              uploadedDate: new Date().toISOString(),
              uploadedBy: 'Current User'
            };
            setFiles([...files, newFile]);
            setShowUploadFileModal(false);
            setEditingFile(null);
          }}
        />
      )}
    </div>
  );
}

// Document Modal Component
function DocumentModal({ isDarkMode, editingDoc, onClose, onSave }: any) {
  const [title, setTitle] = useState(editingDoc?.title || '');
  const [category, setCategory] = useState(editingDoc?.category || 'Requirements');
  const [content, setContent] = useState(editingDoc?.content || '');

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      alert('Please enter a title and content');
      return;
    }
    
    onSave({
      title: title.trim(),
      category,
      content: content.trim()
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className={`w-full max-w-2xl rounded-xl ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {editingDoc ? 'Edit Document' : 'New Document'}
          </h2>
          <button 
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              isDarkMode ? 'hover:bg-neutral-800 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
            }`}
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* Title */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Document Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Project Requirements"
              className={`w-full px-3 py-2.5 rounded-lg text-sm ${
                isDarkMode
                  ? 'bg-neutral-700 border border-neutral-600 text-white placeholder-neutral-400'
                  : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>

          {/* Category */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`w-full px-3 py-2.5 rounded-lg text-sm ${
                isDarkMode
                  ? 'bg-neutral-700 border border-neutral-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-900'
              }`}
            >
              <option value="Requirements">Requirements</option>
              <option value="Specifications">Specifications</option>
              <option value="Design">Design</option>
              <option value="Meeting Notes">Meeting Notes</option>
              <option value="Technical">Technical</option>
              <option value="General">General</option>
            </select>
          </div>

          {/* Content */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Content *
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter document content..."
              rows={8}
              className={`w-full px-3 py-2.5 rounded-lg text-sm resize-none ${
                isDarkMode
                  ? 'bg-neutral-700 border border-neutral-600 text-white placeholder-neutral-400'
                  : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>
        </div>

        {/* Footer */}
        <div className={`flex items-center justify-end gap-3 p-6 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          <button
            onClick={onClose}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isDarkMode
                ? 'bg-neutral-800 text-white hover:bg-neutral-700'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isDarkMode
                ? 'bg-white text-black hover:bg-neutral-100'
                : 'bg-black text-white hover:bg-slate-800'
            }`}
          >
            {editingDoc ? 'Update Document' : 'Create Document'}
          </button>
        </div>
      </div>
    </div>
  );
}

// File Upload Modal Component
function FileUploadModal({ isDarkMode, onClose, onSave }: any) {
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [fileCategory, setFileCategory] = useState<'document' | 'image' | 'video'>('document');

  const handleSubmit = () => {
    if (!fileName.trim() || !fileSize.trim()) {
      alert('Please enter file name and size');
      return;
    }
    
    onSave({
      name: fileName.trim(),
      size: fileSize.trim(),
      category: fileCategory
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className={`w-full max-w-lg rounded-xl ${isDarkMode ? 'bg-neutral-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Upload File
          </h2>
          <button 
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              isDarkMode ? 'hover:bg-neutral-800 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
            }`}
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* File Upload Area */}
          <div className={`border-2 border-dashed rounded-xl p-8 text-center ${
            isDarkMode ? 'border-neutral-700 bg-neutral-800' : 'border-slate-300 bg-slate-50'
          }`}>
            <Upload className={`w-12 h-12 mx-auto mb-3 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
            <p className={`text-sm mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Click to upload or drag and drop
            </p>
            <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
              Maximum file size: 50MB
            </p>
          </div>

          {/* File Name */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              File Name *
            </label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="e.g., project-mockup.pdf"
              className={`w-full px-3 py-2.5 rounded-lg text-sm ${
                isDarkMode
                  ? 'bg-neutral-700 border border-neutral-600 text-white placeholder-neutral-400'
                  : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>

          {/* File Size */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              File Size *
            </label>
            <input
              type="text"
              value={fileSize}
              onChange={(e) => setFileSize(e.target.value)}
              placeholder="e.g., 2.5 MB"
              className={`w-full px-3 py-2.5 rounded-lg text-sm ${
                isDarkMode
                  ? 'bg-neutral-700 border border-neutral-600 text-white placeholder-neutral-400'
                  : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>

          {/* Category */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              File Type *
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['document', 'image', 'video'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFileCategory(cat)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    fileCategory === cat
                      ? isDarkMode
                        ? 'bg-white text-black'
                        : 'bg-black text-white'
                      : isDarkMode
                      ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600 border border-neutral-700'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`flex items-center justify-end gap-3 p-6 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          <button
            onClick={onClose}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isDarkMode
                ? 'bg-neutral-800 text-white hover:bg-neutral-700'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isDarkMode
                ? 'bg-white text-black hover:bg-neutral-100'
                : 'bg-black text-white hover:bg-slate-800'
            }`}
          >
            Upload File
          </button>
        </div>
      </div>
    </div>
  );
}

// Chat Tab Component
function ChatTab({ messages: initialMessages, isDarkMode, userType }: any) {
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const messagesEndRef = useState<HTMLDivElement | null>(null);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg${Date.now()}`,
      author: 'Current User',
      content: newMessage.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages([...messages, newMsg]);
    setNewMessage('');

    // Auto-scroll to bottom
    setTimeout(() => {
      messagesEndRef[0]?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleDeleteMessage = (msgId: string) => {
    if (confirm('Are you sure you want to delete this message?')) {
      setMessages(messages.filter(m => m.id !== msgId));
    }
  };

  return (
    <div className={`rounded-xl overflow-hidden ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}>
      {/* Chat Messages */}
      <div className="p-6 h-[500px] overflow-y-auto space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full">
            <MessageSquare className={`w-12 h-12 mb-3 ${isDarkMode ? 'text-neutral-600' : 'text-slate-300'}`} strokeWidth={1.5} />
            <p className={`text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
              No messages yet. Start the conversation!
            </p>
          </div>
        ) : (
          <>
            {messages.map((msg: ChatMessage) => {
              const isCurrentUser = msg.author === 'Current User';
              const canDelete = isCurrentUser || userType === 'rockeye_admin';

              return (
                <div key={msg.id} className="flex items-start gap-3 group">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                    isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {msg.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                        <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{msg.author}</span>
                        {' • '}
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </div>
                      {canDelete && (
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className={`opacity-0 group-hover:opacity-100 p-1 rounded transition-all ${
                            isDarkMode ? 'hover:bg-neutral-700 text-red-400' : 'hover:bg-red-50 text-red-600'
                          }`}
                        >
                          <Trash2 className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                      )}
                    </div>
                    <div className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={(el) => (messagesEndRef[0] = el)} />
          </>
        )}
      </div>

      {/* Message Input */}
      <div className={`p-4 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className={`flex-1 px-4 py-2 rounded-lg text-sm ${
              isDarkMode
                ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
            }`}
          />
          <button 
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className={`p-2 rounded-lg transition-colors ${
              !newMessage.trim()
                ? isDarkMode
                  ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : isDarkMode
                ? 'bg-white text-black hover:bg-neutral-200'
                : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            <Send className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
        {newMessage.length > 0 && (
          <div className={`text-xs mt-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
            {newMessage.length} characters • Press Enter to send
          </div>
        )}
      </div>
    </div>
  );
}

// Customizations Tab Component
function CustomizationsTab({ customizations: initialCustomizations, isDarkMode, userType }: any) {
  const [customizations, setCustomizations] = useState<Customization[]>(initialCustomizations);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCustomization, setSelectedCustomization] = useState<Customization | null>(null);
  const [newRequest, setNewRequest] = useState({
    module: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    requirements: '',
    estimatedHours: 0
  });

  const handleCreateRequest = () => {
    if (!newRequest.module || !newRequest.description) {
      alert('Please fill in all required fields');
      return;
    }

    const newCustomization: Customization = {
      id: `c${Date.now()}`,
      module: newRequest.module,
      description: newRequest.description,
      priority: newRequest.priority,
      requirements: newRequest.requirements,
      estimatedHours: newRequest.estimatedHours || 0,
      requestedBy: 'Current User',
      status: 'requested',
      requestDate: new Date().toISOString().split('T')[0],
      comments: [],
      documents: []
    };

    setCustomizations([newCustomization, ...customizations]);
    setShowCreateModal(false);
    setNewRequest({ module: '', description: '', priority: 'medium', requirements: '', estimatedHours: 0 });
  };

  return (
    <>
      <div className="space-y-4">
        {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
          <button 
            onClick={() => setShowCreateModal(true)}
            className={`w-full p-4 rounded-xl border-2 border-dashed flex items-center justify-center gap-2 transition-colors ${
              isDarkMode
                ? 'border-neutral-700 hover:border-neutral-600 hover:bg-neutral-800 text-neutral-400'
                : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-600'
            }`}
          >
            <Plus className="w-5 h-5" strokeWidth={1.5} />
            <span className="font-medium">Request Customization</span>
          </button>
        )}

        {customizations.map((custom: Customization) => (
          <div
            key={custom.id}
            onClick={() => setSelectedCustomization(custom)}
            className={`p-5 rounded-xl cursor-pointer transition-all hover:shadow-lg ${isDarkMode ? 'bg-neutral-800 hover:bg-neutral-750' : 'bg-white border border-slate-200 hover:border-slate-300'}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-100 text-slate-700'}`}>
                    {custom.module}
                  </span>
                  <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      custom.status === 'deployed' ? 'bg-green-500' :
                      custom.status === 'in-development' ? 'bg-amber-500' :
                      custom.status === 'testing' ? 'bg-blue-500' :
                      custom.status === 'approved' ? 'bg-purple-500' :
                      custom.status === 'rejected' ? 'bg-red-500' :
                      'bg-gray-500'
                    }`} />
                    {custom.status}
                  </span>
                  <div className="w-2 h-2 rounded-full" style={{
                    backgroundColor: custom.priority === 'high' ? '#ef4444' : custom.priority === 'medium' ? '#f59e0b' : '#3b82f6'
                  }} />
                </div>
                <h3 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {custom.description}
                </h3>
                <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  <div>Requested by: {custom.requestedBy}</div>
                  <div>Estimated: {custom.estimatedHours}h {custom.actualHours && `• Actual: ${custom.actualHours}h`}</div>
                  {custom.assignedTo && <div>Assigned to: {custom.assignedTo}</div>}
                  {custom.estimatedDelivery && <div>Est. Delivery: {new Date(custom.estimatedDelivery).toLocaleDateString()}</div>}
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                      {custom.comments?.length || 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <Paperclip className="w-3.5 h-3.5" strokeWidth={1.5} />
                      {custom.documents?.length || 0}
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`} strokeWidth={1.5} />
            </div>
          </div>
        ))}
      </div>

      {/* Create Customization Request Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-2xl rounded-xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
            <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Request Customization
              </h2>
            </div>

            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Module *
                </label>
                <input
                  type="text"
                  value={newRequest.module}
                  onChange={(e) => setNewRequest({ ...newRequest, module: e.target.value })}
                  placeholder="e.g., Finance, HR, Inventory"
                  className={`w-full px-4 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Description *
                </label>
                <input
                  type="text"
                  value={newRequest.description}
                  onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
                  placeholder="Brief description of the customization"
                  className={`w-full px-4 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Detailed Requirements
                </label>
                <textarea
                  value={newRequest.requirements}
                  onChange={(e) => setNewRequest({ ...newRequest, requirements: e.target.value })}
                  placeholder="Provide detailed requirements, expected functionality, integrations needed, etc."
                  rows={4}
                  className={`w-full px-4 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Priority
                </label>
                <div className="flex gap-3">
                  {(['low', 'medium', 'high'] as const).map((priority) => (
                    <button
                      key={priority}
                      onClick={() => setNewRequest({ ...newRequest, priority })}
                      className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        newRequest.priority === priority
                          ? isDarkMode
                            ? 'bg-white text-black'
                            : 'bg-black text-white'
                          : isDarkMode
                          ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {priority.charAt(0).toUpperCase() + priority.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className={`p-6 border-t flex gap-3 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setNewRequest({ module: '', description: '', priority: 'medium', requirements: '', estimatedHours: 0 });
                }}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleCreateRequest}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Customization Detail Modal */}
      {selectedCustomization && (
        <CustomizationDetailModal
          customization={selectedCustomization}
          isDarkMode={isDarkMode}
          userType={userType}
          onClose={() => setSelectedCustomization(null)}
          onUpdate={(updated) => {
            setCustomizations(customizations.map(c => c.id === updated.id ? updated : c));
            setSelectedCustomization(updated);
          }}
        />
      )}
    </>
  );
}

// Customization Detail Modal Component
function CustomizationDetailModal({ customization, isDarkMode, userType, onClose, onUpdate }: any) {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    status: customization.status,
    assignedTo: customization.assignedTo || '',
    estimatedHours: customization.estimatedHours,
    actualHours: customization.actualHours || 0,
    estimatedDelivery: customization.estimatedDelivery || ''
  });
  const [newComment, setNewComment] = useState('');
  const [showUploadDoc, setShowUploadDoc] = useState(false);
  const [newDoc, setNewDoc] = useState({ name: '', type: 'requirement' as 'requirement' | 'design' | 'code' | 'other' });

  const handleUpdateCustomization = () => {
    const updated = {
      ...customization,
      ...formData,
      actualHours: formData.actualHours || undefined
    };
    onUpdate(updated);
    setEditMode(false);
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: CustomizationComment = {
      id: `cc${Date.now()}`,
      author: 'Current User',
      content: newComment.trim(),
      timestamp: new Date().toISOString(),
      userType: userType === 'rockeye_admin' ? 'rockeye_admin' : 'partner'
    };

    const updated = {
      ...customization,
      comments: [...(customization.comments || []), comment]
    };
    onUpdate(updated);
    setNewComment('');
  };

  const handleAddDocument = () => {
    if (!newDoc.name) {
      alert('Please enter document name');
      return;
    }

    const doc: CustomizationDocument = {
      id: `cd${Date.now()}`,
      name: newDoc.name,
      size: '0 KB',
      uploadedBy: 'Current User',
      uploadedDate: new Date().toISOString().split('T')[0],
      type: newDoc.type
    };

    const updated = {
      ...customization,
      documents: [...(customization.documents || []), doc]
    };
    onUpdate(updated);
    setShowUploadDoc(false);
    setNewDoc({ name: '', type: 'requirement' });
  };

  const handleDeleteComment = (commentId: string) => {
    if (confirm('Delete this comment?')) {
      const updated = {
        ...customization,
        comments: customization.comments?.filter((c: CustomizationComment) => c.id !== commentId)
      };
      onUpdate(updated);
    }
  };

  const handleDeleteDocument = (docId: string) => {
    if (confirm('Delete this document?')) {
      const updated = {
        ...customization,
        documents: customization.documents?.filter((d: CustomizationDocument) => d.id !== docId)
      };
      onUpdate(updated);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className={`w-full max-w-4xl my-8 rounded-xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
        {/* Header */}
        <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-100 text-slate-700'}`}>
                  {customization.module}
                </span>
                <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    customization.status === 'deployed' ? 'bg-green-500' :
                    customization.status === 'in-development' ? 'bg-amber-500' :
                    customization.status === 'testing' ? 'bg-blue-500' :
                    customization.status === 'approved' ? 'bg-purple-500' :
                    customization.status === 'rejected' ? 'bg-red-500' :
                    'bg-gray-500'
                  }`} />
                  {customization.status}
                </span>
              </div>
              <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {customization.description}
              </h2>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
              }`}
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Request Info */}
          <div>
            <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Request Information
            </h3>
            <div className={`p-4 rounded-lg space-y-2 text-sm ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'}`}>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Requested by:</span>
                <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>{customization.requestedBy}</span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Request Date:</span>
                <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>
                  {new Date(customization.requestDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Priority:</span>
                <span className={`font-medium ${
                  customization.priority === 'high' ? 'text-red-500' :
                  customization.priority === 'medium' ? 'text-amber-500' : 'text-blue-500'
                }`}>
                  {customization.priority.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* Requirements */}
          {customization.requirements && (
            <div>
              <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Requirements
              </h3>
              <div className={`p-4 rounded-lg text-sm ${isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-50 text-slate-700'}`}>
                {customization.requirements}
              </div>
            </div>
          )}

          {/* Development Info - Editable by Rockeye Admin */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Development Information
              </h3>
              {userType === 'rockeye_admin' && (
                <button
                  onClick={() => editMode ? handleUpdateCustomization() : setEditMode(true)}
                  className={`text-xs px-3 py-1 rounded-lg transition-colors ${
                    editMode
                      ? isDarkMode ? 'bg-white text-black' : 'bg-black text-white'
                      : isDarkMode ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {editMode ? 'Save Changes' : 'Edit'}
                </button>
              )}
            </div>
            <div className={`p-4 rounded-lg space-y-3 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'}`}>
              {editMode ? (
                <>
                  <div>
                    <label className={`block text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                      className={`w-full px-3 py-2 rounded-lg text-sm ${
                        isDarkMode ? 'bg-neutral-600 text-white border-neutral-500' : 'bg-white text-slate-900 border-slate-200 border'
                      }`}
                    >
                      <option value="requested">Requested</option>
                      <option value="approved">Approved</option>
                      <option value="in-development">In Development</option>
                      <option value="testing">Testing</option>
                      <option value="deployed">Deployed</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                  <div>
                    <label className={`block text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Assigned To</label>
                    <input
                      type="text"
                      value={formData.assignedTo}
                      onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                      placeholder="Developer name"
                      className={`w-full px-3 py-2 rounded-lg text-sm ${
                        isDarkMode ? 'bg-neutral-600 text-white border-neutral-500' : 'bg-white text-slate-900 border-slate-200 border'
                      }`}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={`block text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Estimated Hours</label>
                      <input
                        type="number"
                        value={formData.estimatedHours}
                        onChange={(e) => setFormData({ ...formData, estimatedHours: parseInt(e.target.value) || 0 })}
                        className={`w-full px-3 py-2 rounded-lg text-sm ${
                          isDarkMode ? 'bg-neutral-600 text-white border-neutral-500' : 'bg-white text-slate-900 border-slate-200 border'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Actual Hours</label>
                      <input
                        type="number"
                        value={formData.actualHours}
                        onChange={(e) => setFormData({ ...formData, actualHours: parseInt(e.target.value) || 0 })}
                        className={`w-full px-3 py-2 rounded-lg text-sm ${
                          isDarkMode ? 'bg-neutral-600 text-white border-neutral-500' : 'bg-white text-slate-900 border-slate-200 border'
                        }`}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Estimated Delivery</label>
                    <input
                      type="date"
                      value={formData.estimatedDelivery}
                      onChange={(e) => setFormData({ ...formData, estimatedDelivery: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg text-sm ${
                        isDarkMode ? 'bg-neutral-600 text-white border-neutral-500' : 'bg-white text-slate-900 border-slate-200 border'
                      }`}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between text-sm">
                    <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Assigned to:</span>
                    <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>
                      {customization.assignedTo || 'Not assigned'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Estimated Hours:</span>
                    <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>{customization.estimatedHours}h</span>
                  </div>
                  {customization.actualHours && (
                    <div className="flex justify-between text-sm">
                      <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Actual Hours:</span>
                      <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>{customization.actualHours}h</span>
                    </div>
                  )}
                  {customization.estimatedDelivery && (
                    <div className="flex justify-between text-sm">
                      <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Est. Delivery:</span>
                      <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>
                        {new Date(customization.estimatedDelivery).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Documents */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Documents ({customization.documents?.length || 0})
              </h3>
              <button
                onClick={() => setShowUploadDoc(true)}
                className={`text-xs px-3 py-1 rounded-lg transition-colors ${
                  isDarkMode ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Plus className="w-3 h-3 inline mr-1" strokeWidth={1.5} />
                Upload
              </button>
            </div>
            <div className="space-y-2">
              {customization.documents?.map((doc: CustomizationDocument) => (
                <div
                  key={doc.id}
                  className={`p-3 rounded-lg flex items-center justify-between group ${
                    isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Paperclip className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                    <div>
                      <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {doc.name}
                      </div>
                      <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                        {doc.size} • Uploaded by {doc.uploadedBy} • {new Date(doc.uploadedDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteDocument(doc.id)}
                    className={`opacity-0 group-hover:opacity-100 p-1 rounded transition-all ${
                      isDarkMode ? 'hover:bg-neutral-600 text-red-400' : 'hover:bg-red-50 text-red-600'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              ))}
              {(!customization.documents || customization.documents.length === 0) && (
                <div className={`text-sm text-center py-6 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  No documents uploaded yet
                </div>
              )}
            </div>
          </div>

          {/* Comments/Queries */}
          <div>
            <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Comments & Queries ({customization.comments?.length || 0})
            </h3>
            <div className="space-y-3 mb-4">
              {customization.comments?.map((comment: CustomizationComment) => {
                const isCurrentUser = comment.author === 'Current User';
                const canDelete = isCurrentUser || userType === 'rockeye_admin';

                return (
                  <div
                    key={comment.id}
                    className={`p-3 rounded-lg group ${
                      comment.userType === 'rockeye_admin'
                        ? isDarkMode ? 'bg-blue-900/20 border border-blue-800/30' : 'bg-blue-50 border border-blue-200'
                        : isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {comment.author}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded ${
                            comment.userType === 'rockeye_admin'
                              ? 'bg-blue-500 text-white'
                              : isDarkMode ? 'bg-neutral-600 text-neutral-300' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {comment.userType === 'rockeye_admin' ? 'Rockeye Team' : 'Partner'}
                          </span>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            {new Date(comment.timestamp).toLocaleString()}
                          </span>
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                          {comment.content}
                        </div>
                      </div>
                      {canDelete && (
                        <button
                          onClick={() => handleDeleteComment(comment.id)}
                          className={`opacity-0 group-hover:opacity-100 p-1 rounded transition-all ${
                            isDarkMode ? 'hover:bg-neutral-600 text-red-400' : 'hover:bg-red-50 text-red-600'
                          }`}
                        >
                          <Trash2 className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              {(!customization.comments || customization.comments.length === 0) && (
                <div className={`text-sm text-center py-6 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  No comments yet
                </div>
              )}
            </div>

            {/* Add Comment */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                placeholder="Add a comment or query..."
                className={`flex-1 px-4 py-2 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                }`}
              />
              <button
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  !newComment.trim()
                    ? isDarkMode
                      ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Send className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Document Modal */}
      {showUploadDoc && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
          <div className={`w-full max-w-md rounded-xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
            <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Upload Document
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Document Name
                </label>
                <input
                  type="text"
                  value={newDoc.name}
                  onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })}
                  placeholder="e.g., Requirements_v1.pdf"
                  className={`w-full px-4 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Document Type
                </label>
                <select
                  value={newDoc.type}
                  onChange={(e) => setNewDoc({ ...newDoc, type: e.target.value as any })}
                  className={`w-full px-4 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white'
                      : 'bg-white border-slate-200 text-slate-900 border'
                  }`}
                >
                  <option value="requirement">Requirement</option>
                  <option value="design">Design</option>
                  <option value="code">Code</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className={`p-6 border-t flex gap-3 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <button
                onClick={() => {
                  setShowUploadDoc(false);
                  setNewDoc({ name: '', type: 'requirement' });
                }}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleAddDocument}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Escalations Tab Component
function EscalationsTab({ escalations: initialEscalations, isDarkMode, userType }: any) {
  const [escalations, setEscalations] = useState<Escalation[]>(initialEscalations);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedEscalation, setSelectedEscalation] = useState<Escalation | null>(null);
  const [newEscalation, setNewEscalation] = useState({
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'critical',
    category: '',
    raisedAgainst: 'client' as 'client' | 'implementor'
  });

  const handleCreateEscalation = () => {
    if (!newEscalation.title || !newEscalation.description) {
      alert('Please fill in all required fields');
      return;
    }

    const isImplementor = userType === 'rockeye_admin' || userType === 'execution_team';
    
    const escalation: Escalation = {
      id: `es${Date.now()}`,
      title: newEscalation.title,
      description: newEscalation.description,
      priority: newEscalation.priority,
      category: newEscalation.category,
      raisedBy: 'Current User',
      raisedByType: isImplementor ? 'implementor' : 'client',
      raisedAgainst: newEscalation.raisedAgainst,
      raisedDate: new Date().toISOString().split('T')[0],
      status: 'open',
      updates: [],
      documents: []
    };

    setEscalations([escalation, ...escalations]);
    setShowCreateModal(false);
    setNewEscalation({ title: '', description: '', priority: 'medium', category: '', raisedAgainst: 'client' });
  };

  const isImplementor = userType === 'rockeye_admin' || userType === 'execution_team';
  const buttonText = isImplementor ? 'Raise Escalation' : 'Raise Concern';

  return (
    <>
      <div className="space-y-4">
        {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager' || userType === 'execution_team') && (
          <button 
            onClick={() => setShowCreateModal(true)}
            className={`w-full p-4 rounded-xl border-2 border-dashed flex items-center justify-center gap-2 transition-colors ${
              isDarkMode
                ? 'border-neutral-700 hover:border-neutral-600 hover:bg-neutral-800 text-neutral-400'
                : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-600'
            }`}
          >
            <Plus className="w-5 h-5" strokeWidth={1.5} />
            <span className="font-medium">{buttonText}</span>
          </button>
        )}

        {escalations.map((esc: Escalation) => (
          <div
            key={esc.id}
            onClick={() => setSelectedEscalation(esc)}
            className={`rounded-xl overflow-hidden cursor-pointer transition-all hover:shadow-lg ${isDarkMode ? 'bg-neutral-800 hover:bg-neutral-750' : 'bg-white border border-slate-200 hover:border-slate-300'}`}
          >
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {esc.title}
                    </h3>
                    <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                        esc.status === 'resolved' ? 'bg-green-500' :
                        esc.status === 'in-progress' ? 'bg-amber-500' :
                        esc.status === 'closed' ? 'bg-gray-500' :
                        'bg-red-500'
                      }`} />
                      {esc.status}
                    </span>
                    <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{
                        backgroundColor: 
                          esc.priority === 'critical' ? '#dc2626' :
                          esc.priority === 'high' ? '#ef4444' : 
                          esc.priority === 'medium' ? '#f59e0b' : '#3b82f6'
                      }} />
                      {esc.priority}
                    </span>
                    {esc.category && (
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-100 text-slate-700'}`}>
                        {esc.category}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm mb-3 line-clamp-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    {esc.description}
                  </p>
                  <div className={`text-xs flex items-center gap-3 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    <span>Raised by {esc.raisedBy} ({esc.raisedByType})</span>
                    <span>Against: {esc.raisedAgainst} team</span>
                    {esc.assignedTo && <span>• Assigned to {esc.assignedTo}</span>}
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className={`flex items-center gap-1 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                      {esc.updates?.length || 0}
                    </span>
                    <span className={`flex items-center gap-1 text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                      <Paperclip className="w-3.5 h-3.5" strokeWidth={1.5} />
                      {esc.documents?.length || 0}
                    </span>
                  </div>
                </div>
                <ChevronRight className={`w-5 h-5 ${isDarkMode ? 'text-neutral-600' : 'text-slate-400'}`} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Escalation Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-lg rounded-xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
            <div className={`p-5 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {buttonText}
              </h2>
            </div>

            <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Title *
                </label>
                <input
                  type="text"
                  value={newEscalation.title}
                  onChange={(e) => setNewEscalation({ ...newEscalation, title: e.target.value })}
                  placeholder="Brief title for the escalation"
                  className={`w-full px-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Description *
                </label>
                <textarea
                  value={newEscalation.description}
                  onChange={(e) => setNewEscalation({ ...newEscalation, description: e.target.value })}
                  placeholder="Detailed description of the issue, impact, and any supporting details"
                  rows={3}
                  className={`w-full px-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Raised Against
                  </label>
                  <select
                    value={newEscalation.raisedAgainst}
                    onChange={(e) => setNewEscalation({ ...newEscalation, raisedAgainst: e.target.value as 'client' | 'implementor' })}
                    className={`w-full px-3 py-2 rounded-lg text-sm ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white'
                        : 'bg-white border-slate-200 text-slate-900 border'
                    }`}
                  >
                    <option value="client">Client Team</option>
                    <option value="implementor">Implementation Team</option>
                  </select>
                </div>

                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Priority
                  </label>
                  <select
                    value={newEscalation.priority}
                    onChange={(e) => setNewEscalation({ ...newEscalation, priority: e.target.value as any })}
                    className={`w-full px-3 py-2 rounded-lg text-sm ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white'
                        : 'bg-white border-slate-200 text-slate-900 border'
                    }`}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Category (Optional)
                </label>
                <input
                  type="text"
                  value={newEscalation.category}
                  onChange={(e) => setNewEscalation({ ...newEscalation, category: e.target.value })}
                  placeholder="e.g., Infrastructure, Communication, Quality, Timeline"
                  className={`w-full px-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>
            </div>

            <div className={`p-5 border-t flex gap-3 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setNewEscalation({ title: '', description: '', priority: 'medium', category: '', raisedAgainst: 'client' });
                }}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleCreateEscalation}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                Submit {isImplementor ? 'Escalation' : 'Concern'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Escalation Detail Modal */}
      {selectedEscalation && (
        <EscalationDetailModal
          escalation={selectedEscalation}
          isDarkMode={isDarkMode}
          userType={userType}
          onClose={() => setSelectedEscalation(null)}
          onUpdate={(updated) => {
            setEscalations(escalations.map(e => e.id === updated.id ? updated : e));
            setSelectedEscalation(updated);
          }}
        />
      )}
    </>
  );
}

// Escalation Detail Modal Component
function EscalationDetailModal({ escalation, isDarkMode, userType, onClose, onUpdate }: any) {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    status: escalation.status,
    assignedTo: escalation.assignedTo || '',
    priority: escalation.priority
  });
  const [newUpdate, setNewUpdate] = useState('');
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [resolution, setResolution] = useState('');
  const [showUploadDoc, setShowUploadDoc] = useState(false);
  const [newDoc, setNewDoc] = useState({ name: '', type: 'evidence' as 'evidence' | 'resolution' | 'other' });

  const canEdit = userType === 'rockeye_admin' || userType === 'account_manager';

  const handleUpdateEscalation = () => {
    const updated = {
      ...escalation,
      ...formData
    };
    
    // Add status change update
    if (formData.status !== escalation.status) {
      const statusUpdate: EscalationUpdate = {
        id: `u${Date.now()}`,
        content: `Status changed from ${escalation.status} to ${formData.status}`,
        author: 'Current User',
        timestamp: new Date().toISOString(),
        type: 'status_change'
      };
      updated.updates = [...(escalation.updates || []), statusUpdate];
    }

    // Add assignment update
    if (formData.assignedTo !== escalation.assignedTo) {
      const assignmentUpdate: EscalationUpdate = {
        id: `u${Date.now() + 1}`,
        content: `Assigned to ${formData.assignedTo}`,
        author: 'Current User',
        timestamp: new Date().toISOString(),
        type: 'assignment'
      };
      updated.updates = [...(updated.updates || escalation.updates || []), assignmentUpdate];
    }

    onUpdate(updated);
    setEditMode(false);
  };

  const handleAddUpdate = () => {
    if (!newUpdate.trim()) return;

    const update: EscalationUpdate = {
      id: `u${Date.now()}`,
      content: newUpdate.trim(),
      author: 'Current User',
      timestamp: new Date().toISOString(),
      type: 'comment'
    };

    const updated = {
      ...escalation,
      updates: [...(escalation.updates || []), update]
    };
    onUpdate(updated);
    setNewUpdate('');
  };

  const handleResolve = () => {
    if (!resolution.trim()) {
      alert('Please provide resolution details');
      return;
    }

    const resolutionUpdate: EscalationUpdate = {
      id: `u${Date.now()}`,
      content: `Escalation resolved: ${resolution}`,
      author: 'Current User',
      timestamp: new Date().toISOString(),
      type: 'resolution'
    };

    const updated = {
      ...escalation,
      status: 'resolved',
      resolution: resolution.trim(),
      resolvedBy: 'Current User',
      resolvedDate: new Date().toISOString().split('T')[0],
      updates: [...(escalation.updates || []), resolutionUpdate]
    };

    onUpdate(updated);
    setShowResolveModal(false);
    setResolution('');
  };

  const handleCloseEscalation = () => {
    if (confirm('Are you sure you want to close this escalation?')) {
      const closeUpdate: EscalationUpdate = {
        id: `u${Date.now()}`,
        content: 'Escalation closed',
        author: 'Current User',
        timestamp: new Date().toISOString(),
        type: 'status_change'
      };

      const updated = {
        ...escalation,
        status: 'closed',
        closedDate: new Date().toISOString().split('T')[0],
        updates: [...(escalation.updates || []), closeUpdate]
      };
      onUpdate(updated);
    }
  };

  const handleAddDocument = () => {
    if (!newDoc.name) {
      alert('Please enter document name');
      return;
    }

    const doc: EscalationDocument = {
      id: `ed${Date.now()}`,
      name: newDoc.name,
      size: '0 KB',
      uploadedBy: 'Current User',
      uploadedDate: new Date().toISOString().split('T')[0],
      type: newDoc.type
    };

    const updated = {
      ...escalation,
      documents: [...(escalation.documents || []), doc]
    };
    onUpdate(updated);
    setShowUploadDoc(false);
    setNewDoc({ name: '', type: 'evidence' });
  };

  const handleDeleteDocument = (docId: string) => {
    if (confirm('Delete this document?')) {
      const updated = {
        ...escalation,
        documents: escalation.documents?.filter((d: EscalationDocument) => d.id !== docId)
      };
      onUpdate(updated);
    }
  };

  const handleDeleteUpdate = (updateId: string) => {
    if (confirm('Delete this update?')) {
      const updated = {
        ...escalation,
        updates: escalation.updates?.filter((u: EscalationUpdate) => u.id !== updateId)
      };
      onUpdate(updated);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className={`w-full max-w-4xl my-8 rounded-xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
        {/* Header */}
        <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                {escalation.category && (
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-100 text-slate-700'}`}>
                    {escalation.category}
                  </span>
                )}
                <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    escalation.status === 'resolved' ? 'bg-green-500' :
                    escalation.status === 'in-progress' ? 'bg-amber-500' :
                    escalation.status === 'closed' ? 'bg-gray-500' :
                    'bg-red-500'
                  }`} />
                  {escalation.status}
                </span>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  escalation.priority === 'critical' ? 'bg-red-500 text-white' :
                  escalation.priority === 'high' ? 'bg-orange-500 text-white' :
                  escalation.priority === 'medium' ? 'bg-amber-500 text-white' :
                  'bg-blue-500 text-white'
                }`}>
                  {escalation.priority.toUpperCase()}
                </span>
              </div>
              <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {escalation.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
              }`}
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Escalation Info */}
          <div>
            <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Escalation Details
            </h3>
            <div className={`p-4 rounded-lg space-y-2 text-sm ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'}`}>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Raised by:</span>
                <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>
                  {escalation.raisedBy} ({escalation.raisedByType})
                </span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Raised against:</span>
                <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>{escalation.raisedAgainst} team</span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Raised on:</span>
                <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>
                  {new Date(escalation.raisedDate).toLocaleDateString()}
                </span>
              </div>
              {escalation.resolvedDate && (
                <div className="flex justify-between">
                  <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Resolved on:</span>
                  <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>
                    {new Date(escalation.resolvedDate).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Description
            </h3>
            <div className={`p-4 rounded-lg text-sm ${isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-50 text-slate-700'}`}>
              {escalation.description}
            </div>
          </div>

          {/* Management Info - Editable by Admins */}
          {canEdit && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Management
                </h3>
                <button
                  onClick={() => editMode ? handleUpdateEscalation() : setEditMode(true)}
                  className={`text-xs px-3 py-1 rounded-lg transition-colors ${
                    editMode
                      ? isDarkMode ? 'bg-white text-black' : 'bg-black text-white'
                      : isDarkMode ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {editMode ? 'Save Changes' : 'Edit'}
                </button>
              </div>
              <div className={`p-4 rounded-lg space-y-3 ${isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'}`}>
                {editMode ? (
                  <>
                    <div>
                      <label className={`block text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Status</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                        className={`w-full px-3 py-2 rounded-lg text-sm ${
                          isDarkMode ? 'bg-neutral-600 text-white border-neutral-500' : 'bg-white text-slate-900 border-slate-200 border'
                        }`}
                      >
                        <option value="open">Open</option>
                        <option value="in-progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                    <div>
                      <label className={`block text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Assigned To</label>
                      <input
                        type="text"
                        value={formData.assignedTo}
                        onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                        placeholder="Person handling this escalation"
                        className={`w-full px-3 py-2 rounded-lg text-sm ${
                          isDarkMode ? 'bg-neutral-600 text-white border-neutral-500' : 'bg-white text-slate-900 border-slate-200 border'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-xs mb-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>Priority</label>
                      <select
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                        className={`w-full px-3 py-2 rounded-lg text-sm ${
                          isDarkMode ? 'bg-neutral-600 text-white border-neutral-500' : 'bg-white text-slate-900 border-slate-200 border'
                        }`}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                      </select>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between text-sm">
                      <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>Assigned to:</span>
                      <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>
                        {escalation.assignedTo || 'Not assigned'}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Resolution */}
          {escalation.resolution && (
            <div>
              <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Resolution
              </h3>
              <div className={`p-4 rounded-lg text-sm ${isDarkMode ? 'bg-green-900/20 border border-green-800/30 text-neutral-300' : 'bg-green-50 border border-green-200 text-slate-700'}`}>
                {escalation.resolution}
                {escalation.resolvedBy && (
                  <div className={`text-xs mt-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                    Resolved by {escalation.resolvedBy} on {new Date(escalation.resolvedDate).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Documents */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Documents ({escalation.documents?.length || 0})
              </h3>
              <button
                onClick={() => setShowUploadDoc(true)}
                className={`text-xs px-3 py-1 rounded-lg transition-colors ${
                  isDarkMode ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Plus className="w-3 h-3 inline mr-1" strokeWidth={1.5} />
                Upload
              </button>
            </div>
            <div className="space-y-2">
              {escalation.documents?.map((doc: EscalationDocument) => (
                <div
                  key={doc.id}
                  className={`p-3 rounded-lg flex items-center justify-between group ${
                    isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Paperclip className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                    <div>
                      <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {doc.name}
                      </div>
                      <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                        {doc.type} • {doc.size} • {doc.uploadedBy} • {new Date(doc.uploadedDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteDocument(doc.id)}
                    className={`opacity-0 group-hover:opacity-100 p-1 rounded transition-all ${
                      isDarkMode ? 'hover:bg-neutral-600 text-red-400' : 'hover:bg-red-50 text-red-600'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              ))}
              {(!escalation.documents || escalation.documents.length === 0) && (
                <div className={`text-sm text-center py-6 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  No documents uploaded yet
                </div>
              )}
            </div>
          </div>

          {/* Updates Timeline */}
          <div>
            <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Updates & Activity ({escalation.updates?.length || 0})
            </h3>
            <div className="space-y-3 mb-4">
              {escalation.updates?.map((update: EscalationUpdate) => {
                const isCurrentUser = update.author === 'Current User';
                const canDelete = isCurrentUser || canEdit;

                return (
                  <div
                    key={update.id}
                    className={`p-3 rounded-lg group ${
                      update.type === 'resolution' 
                        ? isDarkMode ? 'bg-green-900/20 border border-green-800/30' : 'bg-green-50 border border-green-200'
                        : update.type === 'status_change'
                        ? isDarkMode ? 'bg-blue-900/20 border border-blue-800/30' : 'bg-blue-50 border border-blue-200'
                        : isDarkMode ? 'bg-neutral-700' : 'bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {update.author}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded ${
                            update.type === 'resolution' ? 'bg-green-500 text-white' :
                            update.type === 'status_change' ? 'bg-blue-500 text-white' :
                            update.type === 'assignment' ? 'bg-purple-500 text-white' :
                            isDarkMode ? 'bg-neutral-600 text-neutral-300' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {update.type.replace('_', ' ')}
                          </span>
                          <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                            {new Date(update.timestamp).toLocaleString()}
                          </span>
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                          {update.content}
                        </div>
                      </div>
                      {canDelete && update.type === 'comment' && (
                        <button
                          onClick={() => handleDeleteUpdate(update.id)}
                          className={`opacity-0 group-hover:opacity-100 p-1 rounded transition-all ${
                            isDarkMode ? 'hover:bg-neutral-600 text-red-400' : 'hover:bg-red-50 text-red-600'
                          }`}
                        >
                          <Trash2 className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              {(!escalation.updates || escalation.updates.length === 0) && (
                <div className={`text-sm text-center py-6 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  No updates yet
                </div>
              )}
            </div>

            {/* Add Update */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newUpdate}
                onChange={(e) => setNewUpdate(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddUpdate()}
                placeholder="Add an update or comment..."
                className={`flex-1 px-4 py-2 rounded-lg text-sm ${
                  isDarkMode
                    ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                }`}
              />
              <button
                onClick={handleAddUpdate}
                disabled={!newUpdate.trim()}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  !newUpdate.trim()
                    ? isDarkMode
                      ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <Send className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          {canEdit && escalation.status !== 'closed' && (
            <div className="flex gap-3">
              {escalation.status !== 'resolved' && (
                <button
                  onClick={() => setShowResolveModal(true)}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                    isDarkMode
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  Mark as Resolved
                </button>
              )}
              {escalation.status === 'resolved' && (
                <button
                  onClick={handleCloseEscalation}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-700 text-white hover:bg-slate-800'
                  }`}
                >
                  Close Escalation
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Resolve Modal */}
      {showResolveModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
          <div className={`w-full max-w-md rounded-xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
            <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Resolve Escalation
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Resolution Details
                </label>
                <textarea
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  placeholder="Describe how this escalation was resolved, actions taken, and outcome..."
                  rows={4}
                  className={`w-full px-4 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>
            </div>
            <div className={`p-6 border-t flex gap-3 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <button
                onClick={() => {
                  setShowResolveModal(false);
                  setResolution('');
                }}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleResolve}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                Resolve
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Document Modal */}
      {showUploadDoc && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
          <div className={`w-full max-w-md rounded-xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
            <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Upload Document
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Document Name
                </label>
                <input
                  type="text"
                  value={newDoc.name}
                  onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })}
                  placeholder="e.g., Evidence_Screenshot.png"
                  className={`w-full px-4 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                  Document Type
                </label>
                <select
                  value={newDoc.type}
                  onChange={(e) => setNewDoc({ ...newDoc, type: e.target.value as any })}
                  className={`w-full px-4 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white'
                      : 'bg-white border-slate-200 text-slate-900 border'
                  }`}
                >
                  <option value="evidence">Evidence</option>
                  <option value="resolution">Resolution</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className={`p-6 border-t flex gap-3 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <button
                onClick={() => {
                  setShowUploadDoc(false);
                  setNewDoc({ name: '', type: 'evidence' });
                }}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleAddDocument}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Team Tab Component
function TeamTab({ project, isDarkMode, userType, onClientClick }: any) {
  const [showAddInternalModal, setShowAddInternalModal] = useState(false);
  const [showAddClientModal, setShowAddClientModal] = useState(false);
  const [showAddFollowerModal, setShowAddFollowerModal] = useState(false);
  const [showEditClientModal, setShowEditClientModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState<any>(null);
  
  const [internalTeam, setInternalTeam] = useState([
    ...project.teamMembers.slice(0, 3)
  ]);
  
  const [clientTeam, setClientTeam] = useState([
    { id: 1, name: 'John Smith', role: 'Product Owner', email: 'john.smith@client.com', access: 'Full Access' },
    { id: 2, name: 'Emily Davis', role: 'Stakeholder', email: 'emily.davis@client.com', access: 'Read Only' },
    { id: 3, name: 'Michael Chen', role: 'Technical Lead', email: 'michael.chen@client.com', access: 'Full Access' }
  ]);
  
  const [followers, setFollowers] = useState([
    { id: 1, name: 'David Wilson', role: 'Senior Consultant', email: 'david.wilson@rockeye.com' },
    { id: 2, name: 'Lisa Anderson', role: 'Account Executive', email: 'lisa.anderson@rockeye.com' }
  ]);

  const [newClientUser, setNewClientUser] = useState({
    name: '',
    email: '',
    role: '',
    access: 'Read Only' as 'Full Access' | 'Read Only'
  });

  // Available internal users from user management
  const availableInternalUsers = [
    { id: 4, name: 'Robert Taylor', role: 'Backend Developer', email: 'robert.taylor@rockeye.com' },
    { id: 5, name: 'Jennifer Martinez', role: 'QA Engineer', email: 'jennifer.martinez@rockeye.com' },
    { id: 6, name: 'William Anderson', role: 'DevOps Engineer', email: 'william.anderson@rockeye.com' },
    { id: 7, name: 'Patricia Thomas', role: 'UI/UX Designer', email: 'patricia.thomas@rockeye.com' }
  ];

  // Available followers from user management
  const availableFollowers = [
    { id: 8, name: 'James Jackson', role: 'Project Coordinator', email: 'james.jackson@rockeye.com' },
    { id: 9, name: 'Mary White', role: 'Business Analyst', email: 'mary.white@rockeye.com' },
    { id: 10, name: 'Charles Harris', role: 'Technical Writer', email: 'charles.harris@rockeye.com' }
  ];

  const handleAddInternalMember = (user: any) => {
    setInternalTeam([...internalTeam, user]);
    setShowAddInternalModal(false);
  };

  const handleRemoveInternalMember = (id: number) => {
    setInternalTeam(internalTeam.filter(m => m.id !== id));
  };

  const handleAddClientUser = () => {
    if (newClientUser.name && newClientUser.email && newClientUser.role) {
      const newClient = {
        id: clientTeam.length + 1,
        ...newClientUser
      };
      setClientTeam([...clientTeam, newClient]);
      setNewClientUser({ name: '', email: '', role: '', access: 'Read Only' });
      setShowAddClientModal(false);
    }
  };

  const handleUpdateClientUser = () => {
    if (selectedClient) {
      setClientTeam(clientTeam.map(c => c.id === selectedClient.id ? selectedClient : c));
      setShowEditClientModal(false);
      setSelectedClient(null);
    }
  };

  const handleRemoveClientUser = (id: number) => {
    setClientTeam(clientTeam.filter(c => c.id !== id));
  };

  const handleAddFollower = (user: any) => {
    setFollowers([...followers, user]);
    setShowAddFollowerModal(false);
  };

  const handleRemoveFollower = (id: number) => {
    setFollowers(followers.filter(f => f.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Internal Team */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Internal Team
            </h3>
            <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
              Team members from your organization
            </p>
          </div>
          {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
            <button 
              onClick={() => setShowAddInternalModal(true)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              isDarkMode
                ? 'bg-white text-black hover:bg-neutral-200'
                : 'bg-black text-white hover:bg-gray-800'
            }`}>
              <UserPlus className="w-4 h-4" strokeWidth={1.5} />
              Add Member
            </button>
          )}
        </div>

        <div className="grid gap-3">
          {/* Project Manager */}
          <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {project.teamLead.split(' ').map((n: string) => n[0]).join('')}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {project.teamLead}
                  </span>
                  <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-purple-500" />
                    Project Manager
                  </span>
                </div>
                <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                  sarah.johnson@rockeye.com
                </div>
              </div>
            </div>
          </div>

          {/* Internal Team Members */}
          {internalTeam.map((member: TeamMember) => (
            <div
              key={member.id}
              className={`p-4 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
                }`}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {member.name}
                    </span>
                    <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-blue-500" />
                      {member.role}
                    </span>
                  </div>
                  <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    {member.email}
                  </div>
                </div>
                {(userType === 'rockeye_admin' || userType === 'partner') && (
                  <button 
                    onClick={() => handleRemoveInternalMember(member.id)}
                    className={`p-1.5 rounded-lg transition-colors ${
                    isDarkMode ? 'hover:bg-neutral-700 text-neutral-500' : 'hover:bg-slate-100 text-slate-400'
                  }`}>
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Client Team */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Client Team
            </h3>
            <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
              Client users with project-only access
            </p>
          </div>
          {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
            <button 
              onClick={() => setShowAddClientModal(true)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              isDarkMode
                ? 'bg-white text-black hover:bg-neutral-200'
                : 'bg-black text-white hover:bg-gray-800'
            }`}>
              <UserPlus className="w-4 h-4" strokeWidth={1.5} />
              Add Client User
            </button>
          )}
        </div>

        <div className="grid gap-3">
          {clientTeam.map((client) => (
            <div
              key={client.id}
              className={`p-4 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
                }`}>
                  {client.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={() => onClientClick && onClientClick(client)}
                      className={`font-medium hover:underline cursor-pointer ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
                    >
                      {client.name}
                    </button>
                    <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-green-500" />
                      {client.role}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-100 text-slate-700'}`}>
                      {client.access}
                    </span>
                  </div>
                  <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    {client.email} • <button onClick={() => onClientClick && onClientClick(client)} className="hover:underline">View Portfolio</button>
                  </div>
                </div>
                {(userType === 'rockeye_admin' || userType === 'partner') && (
                  <button 
                    onClick={() => {
                      setSelectedClient(client);
                      setShowEditClientModal(true);
                    }}
                    className={`p-1.5 rounded-lg transition-colors ${
                    isDarkMode ? 'hover:bg-neutral-700 text-neutral-500' : 'hover:bg-slate-100 text-slate-400'
                  }`}>
                    <Settings className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Followers */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Followers
            </h3>
            <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
              Team members following project updates
            </p>
          </div>
          {(userType === 'rockeye_admin' || userType === 'partner' || userType === 'account_manager') && (
            <button 
              onClick={() => setShowAddFollowerModal(true)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              isDarkMode
                ? 'bg-white text-black hover:bg-neutral-200'
                : 'bg-black text-white hover:bg-gray-800'
            }`}>
              <UserPlus className="w-4 h-4" strokeWidth={1.5} />
              Add Follower
            </button>
          )}
        </div>

        <div className="grid gap-3">
          {followers.map((follower) => (
            <div
              key={follower.id}
              className={`p-4 rounded-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white border border-slate-200'}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  isDarkMode ? 'bg-neutral-700 text-white' : 'bg-slate-200 text-slate-700'
                }`}>
                  {follower.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {follower.name}
                    </span>
                    <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                      <Bell className="w-3 h-3" strokeWidth={1.5} />
                      Following
                    </span>
                  </div>
                  <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    {follower.email}
                  </div>
                </div>
                {(userType === 'rockeye_admin' || userType === 'partner') && (
                  <button 
                    onClick={() => handleRemoveFollower(follower.id)}
                    className={`p-1.5 rounded-lg transition-colors ${
                    isDarkMode ? 'hover:bg-neutral-700 text-neutral-500' : 'hover:bg-slate-100 text-slate-400'
                  }`}>
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Internal Member Modal */}
      {showAddInternalModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-lg rounded-xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
            <div className={`p-5 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Add Internal Team Member
              </h2>
            </div>

            <div className="p-5 max-h-[60vh] overflow-y-auto">
              <p className={`text-xs mb-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                Select team members from your organization
              </p>
              <div className="space-y-2">
                {availableInternalUsers.filter(u => !internalTeam.find(t => t.id === u.id)).map((user) => (
                  <div
                    key={user.id}
                    onClick={() => handleAddInternalMember(user)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      isDarkMode ? 'hover:bg-neutral-700 bg-neutral-750' : 'hover:bg-slate-50 border border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                        isDarkMode ? 'bg-neutral-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {user.name}
                        </div>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {user.role} • {user.email}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-5 border-t flex gap-3 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <button
                onClick={() => setShowAddInternalModal(false)}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Client User Modal */}
      {showAddClientModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-lg rounded-xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
            <div className={`p-5 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Add Client User
              </h2>
            </div>

            <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
              <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                Create a new client user with project-only access
              </p>
              
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Full Name *
                </label>
                <input
                  type="text"
                  value={newClientUser.name}
                  onChange={(e) => setNewClientUser({ ...newClientUser, name: e.target.value })}
                  placeholder="John Doe"
                  className={`w-full px-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Email *
                </label>
                <input
                  type="email"
                  value={newClientUser.email}
                  onChange={(e) => setNewClientUser({ ...newClientUser, email: e.target.value })}
                  placeholder="john.doe@client.com"
                  className={`w-full px-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Role *
                </label>
                <input
                  type="text"
                  value={newClientUser.role}
                  onChange={(e) => setNewClientUser({ ...newClientUser, role: e.target.value })}
                  placeholder="e.g., Product Owner, Stakeholder"
                  className={`w-full px-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 border'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Access Level
                </label>
                <select
                  value={newClientUser.access}
                  onChange={(e) => setNewClientUser({ ...newClientUser, access: e.target.value as any })}
                  className={`w-full px-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white'
                      : 'bg-white border-slate-200 text-slate-900 border'
                  }`}
                >
                  <option value="Read Only">Read Only</option>
                  <option value="Full Access">Full Access</option>
                </select>
              </div>
            </div>

            <div className={`p-5 border-t flex gap-3 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <button
                onClick={() => {
                  setShowAddClientModal(false);
                  setNewClientUser({ name: '', email: '', role: '', access: 'Read Only' });
                }}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleAddClientUser}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                Add User
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Client User Modal */}
      {showEditClientModal && selectedClient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-lg rounded-xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
            <div className={`p-5 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Edit Client User
              </h2>
            </div>

            <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={selectedClient.name}
                  onChange={(e) => setSelectedClient({ ...selectedClient, name: e.target.value })}
                  className={`w-full px-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white'
                      : 'bg-white border-slate-200 text-slate-900 border'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Email
                </label>
                <input
                  type="email"
                  value={selectedClient.email}
                  onChange={(e) => setSelectedClient({ ...selectedClient, email: e.target.value })}
                  className={`w-full px-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white'
                      : 'bg-white border-slate-200 text-slate-900 border'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Role
                </label>
                <input
                  type="text"
                  value={selectedClient.role}
                  onChange={(e) => setSelectedClient({ ...selectedClient, role: e.target.value })}
                  className={`w-full px-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white'
                      : 'bg-white border-slate-200 text-slate-900 border'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Access Level
                </label>
                <select
                  value={selectedClient.access}
                  onChange={(e) => setSelectedClient({ ...selectedClient, access: e.target.value })}
                  className={`w-full px-3 py-2 rounded-lg text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white'
                      : 'bg-white border-slate-200 text-slate-900 border'
                  }`}
                >
                  <option value="Read Only">Read Only</option>
                  <option value="Full Access">Full Access</option>
                </select>
              </div>
            </div>

            <div className={`p-5 border-t flex gap-3 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <button
                onClick={() => handleRemoveClientUser(selectedClient.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
                    : 'bg-red-50 text-red-600 hover:bg-red-100'
                }`}
              >
                Remove User
              </button>
              <div className="flex-1" />
              <button
                onClick={() => {
                  setShowEditClientModal(false);
                  setSelectedClient(null);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateClientUser}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Follower Modal */}
      {showAddFollowerModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-lg rounded-xl shadow-xl ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
            <div className={`p-5 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Add Follower
              </h2>
            </div>

            <div className="p-5 max-h-[60vh] overflow-y-auto">
              <p className={`text-xs mb-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                Select team members to follow this project
              </p>
              <div className="space-y-2">
                {availableFollowers.filter(u => !followers.find(f => f.id === u.id)).map((user) => (
                  <div
                    key={user.id}
                    onClick={() => handleAddFollower(user)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      isDarkMode ? 'hover:bg-neutral-700 bg-neutral-750' : 'hover:bg-slate-50 border border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                        isDarkMode ? 'bg-neutral-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {user.name}
                        </div>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {user.role} • {user.email}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-5 border-t flex gap-3 ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <button
                onClick={() => setShowAddFollowerModal(false)}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getStatusBadge(status: Project['status']) {
  const configs = {
    'planning': { label: 'Planning', dotColor: 'bg-blue-500' },
    'in-progress': { label: 'In Progress', dotColor: 'bg-amber-500' },
    'on-hold': { label: 'On Hold', dotColor: 'bg-gray-500' },
    'completed': { label: 'Completed', dotColor: 'bg-green-500' },
    'cancelled': { label: 'Cancelled', dotColor: 'bg-red-500' }
  };
  return configs[status];
}

export default Projects;
