import { useState } from 'react';
import { ArrowLeft, Calendar, Users, Folder, AlertCircle, CheckCircle, X, ChevronDown, Search, User, UserPlus } from 'lucide-react';

interface NewProjectProps {
  isDarkMode: boolean;
  userType: 'rockeye_admin' | 'partner' | 'country_head' | 'success_manager' | 'account_manager' | 'execution_team';
  onBack: () => void;
  onCreateProject: (projectData: any) => void;
}

interface WonLead {
  id: string;
  name: string;
  company: string;
  product: string;
  dealValue: string;
  wonDate: string;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  avatar?: string;
}

export function NewProject({ isDarkMode, userType, onBack, onCreateProject }: NewProjectProps) {
  // Mock won leads data
  const wonLeads: WonLead[] = [
    { id: 'L-001', name: 'John Smith', company: 'TechCorp Solutions', product: 'VectorEHS Core', dealValue: '$45,000', wonDate: '2024-01-15' },
    { id: 'L-002', name: 'Sarah Johnson', company: 'Global Industries', product: 'VectorEHS Plus', dealValue: '$78,000', wonDate: '2024-01-10' },
    { id: 'L-003', name: 'Michael Chen', company: 'SafeWork Inc', product: 'VectorEHS Enterprise', dealValue: '$125,000', wonDate: '2024-01-05' },
    { id: 'L-004', name: 'Emma Williams', company: 'Industrial Safety Co', product: 'VectorEHS Core', dealValue: '$52,000', wonDate: '2023-12-28' },
    { id: 'L-005', name: 'David Martinez', company: 'Compliance Plus', product: 'VectorEHS Plus', dealValue: '$89,000', wonDate: '2023-12-20' },
  ];

  // Mock team members data
  const availableTeamMembers: TeamMember[] = [
    { id: 'tm-1', name: 'Alice Johnson', role: 'Senior Implementation Lead', email: 'alice.johnson@rockeye.com' },
    { id: 'tm-2', name: 'Bob Williams', role: 'Implementation Specialist', email: 'bob.williams@rockeye.com' },
    { id: 'tm-3', name: 'Carol Davis', role: 'Technical Consultant', email: 'carol.davis@rockeye.com' },
    { id: 'tm-4', name: 'Daniel Brown', role: 'Solutions Architect', email: 'daniel.brown@rockeye.com' },
    { id: 'tm-5', name: 'Eva Martinez', role: 'Implementation Coordinator', email: 'eva.martinez@rockeye.com' },
    { id: 'tm-6', name: 'Frank Wilson', role: 'Technical Lead', email: 'frank.wilson@rockeye.com' },
    { id: 'tm-7', name: 'Grace Lee', role: 'Business Analyst', email: 'grace.lee@rockeye.com' },
    { id: 'tm-8', name: 'Henry Taylor', role: 'Project Coordinator', email: 'henry.taylor@rockeye.com' },
  ];

  const projectManagers = availableTeamMembers.filter(member => 
    member.role.includes('Lead') || member.role.includes('Manager') || member.role.includes('Coordinator')
  );

  // Form state
  const [selectedLead, setSelectedLead] = useState<WonLead | null>(null);
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [projectManager, setProjectManager] = useState<TeamMember | null>(null);
  const [selectedMembers, setSelectedMembers] = useState<TeamMember[]>([]);
  const [selectedFollowers, setSelectedFollowers] = useState<TeamMember[]>([]);
  const [startDate, setStartDate] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [budget, setBudget] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');

  // Dropdown states
  const [showLeadDropdown, setShowLeadDropdown] = useState(false);
  const [showPMDropdown, setShowPMDropdown] = useState(false);
  const [showMembersDropdown, setShowMembersDropdown] = useState(false);
  const [showFollowersDropdown, setShowFollowersDropdown] = useState(false);
  const [showPriorityDropdown, setShowPriorityDropdown] = useState(false);

  // Search states
  const [leadSearchQuery, setLeadSearchQuery] = useState('');
  const [memberSearchQuery, setMemberSearchQuery] = useState('');
  const [followerSearchQuery, setFollowerSearchQuery] = useState('');

  const filteredLeads = wonLeads.filter(lead =>
    lead.name.toLowerCase().includes(leadSearchQuery.toLowerCase()) ||
    lead.company.toLowerCase().includes(leadSearchQuery.toLowerCase()) ||
    lead.id.toLowerCase().includes(leadSearchQuery.toLowerCase())
  );

  const filteredMembers = availableTeamMembers.filter(member =>
    !selectedMembers.find(sm => sm.id === member.id) &&
    member.id !== projectManager?.id &&
    (member.name.toLowerCase().includes(memberSearchQuery.toLowerCase()) ||
     member.role.toLowerCase().includes(memberSearchQuery.toLowerCase()))
  );

  const filteredFollowers = availableTeamMembers.filter(member =>
    !selectedFollowers.find(sf => sf.id === member.id) &&
    member.id !== projectManager?.id &&
    !selectedMembers.find(sm => sm.id === member.id) &&
    (member.name.toLowerCase().includes(followerSearchQuery.toLowerCase()) ||
     member.role.toLowerCase().includes(followerSearchQuery.toLowerCase()))
  );

  const handleSelectLead = (lead: WonLead) => {
    setSelectedLead(lead);
    setProjectName(`${lead.product} Implementation - ${lead.company}`);
    setShowLeadDropdown(false);
    setLeadSearchQuery('');
  };

  const handleSelectPM = (member: TeamMember) => {
    setProjectManager(member);
    setShowPMDropdown(false);
  };

  const handleAddMember = (member: TeamMember) => {
    setSelectedMembers([...selectedMembers, member]);
    setMemberSearchQuery('');
  };

  const handleRemoveMember = (memberId: string) => {
    setSelectedMembers(selectedMembers.filter(m => m.id !== memberId));
  };

  const handleAddFollower = (member: TeamMember) => {
    setSelectedFollowers([...selectedFollowers, member]);
    setFollowerSearchQuery('');
  };

  const handleRemoveFollower = (memberId: string) => {
    setSelectedFollowers(selectedFollowers.filter(m => m.id !== memberId));
  };

  const handleCreateProject = () => {
    if (!selectedLead || !projectName || !projectManager || !startDate || !targetDate) {
      alert('Please fill in all required fields');
      return;
    }

    const projectData = {
      lead: selectedLead,
      name: projectName,
      description: projectDescription,
      projectManager,
      members: selectedMembers,
      followers: selectedFollowers,
      startDate,
      targetDate,
      budget,
      priority,
    };

    onCreateProject(projectData);
  };

  const getPriorityBadge = (p: typeof priority) => {
    const configs = {
      'low': { label: 'Low', dotColor: 'bg-blue-500' },
      'medium': { label: 'Medium', dotColor: 'bg-amber-500' },
      'high': { label: 'High', dotColor: 'bg-orange-500' },
      'critical': { label: 'Critical', dotColor: 'bg-red-500' }
    };
    return configs[p];
  };

  const isFormValid = selectedLead && projectName && projectManager && startDate && targetDate;

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-4xl mx-auto px-8 py-6">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={onBack}
            className={`flex items-center gap-2 mb-4 text-sm transition-colors ${
              isDarkMode ? 'text-neutral-400 hover:text-neutral-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back to Projects
          </button>
          <h1 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Create New Project
          </h1>
          <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
            Start a new implementation project from a won lead
          </p>
        </div>

        {/* Form */}
        <div className={`rounded-xl border p-6 ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
          {/* Select Won Lead */}
          <div className="mb-6">
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Select Won Lead <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <button
                onClick={() => setShowLeadDropdown(!showLeadDropdown)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border text-left transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-white hover:border-neutral-600'
                    : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                }`}
              >
                {selectedLead ? (
                  <div>
                    <div className="font-medium">{selectedLead.company}</div>
                    <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                      {selectedLead.name} • {selectedLead.product} • {selectedLead.dealValue}
                    </div>
                  </div>
                ) : (
                  <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-400'}>
                    Select a won lead to start project...
                  </span>
                )}
                <ChevronDown className={`w-4 h-4 transition-transform ${showLeadDropdown ? 'rotate-180' : ''} ${
                  isDarkMode ? 'text-neutral-400' : 'text-slate-500'
                }`} strokeWidth={1.5} />
              </button>

              {showLeadDropdown && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowLeadDropdown(false)} />
                  <div className={`absolute top-full left-0 right-0 mt-2 rounded-lg border shadow-lg z-20 overflow-hidden ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    {/* Search */}
                    <div className={`p-3 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                        isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                      }`}>
                        <Search className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                        <input
                          type="text"
                          value={leadSearchQuery}
                          onChange={(e) => setLeadSearchQuery(e.target.value)}
                          placeholder="Search leads..."
                          className={`flex-1 bg-transparent outline-none text-sm ${
                            isDarkMode ? 'text-white placeholder-neutral-500' : 'text-slate-900 placeholder-slate-400'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Leads List */}
                    <div className="max-h-80 overflow-y-auto p-2">
                      {filteredLeads.length > 0 ? (
                        filteredLeads.map((lead) => (
                          <button
                            key={lead.id}
                            onClick={() => handleSelectLead(lead)}
                            className={`w-full text-left px-3 py-3 rounded-lg transition-colors ${
                              isDarkMode
                                ? 'hover:bg-neutral-700 text-white'
                                : 'hover:bg-slate-50 text-slate-900'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <div className="font-medium">{lead.company}</div>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                isDarkMode ? 'bg-neutral-700 text-neutral-400' : 'bg-slate-100 text-slate-600'
                              }`}>
                                {lead.id}
                              </span>
                            </div>
                            <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                              {lead.name} • {lead.product}
                            </div>
                            <div className="flex items-center gap-3 mt-1">
                              <span className={`text-xs font-medium ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
                                {lead.dealValue}
                              </span>
                              <span className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`}>
                                Won on {new Date(lead.wonDate).toLocaleDateString()}
                              </span>
                            </div>
                          </button>
                        ))
                      ) : (
                        <div className={`text-center py-8 text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`}>
                          No won leads found
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Project Name */}
          <div className="mb-6">
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Project Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="Enter project name..."
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                isDarkMode
                  ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500 focus:border-neutral-600'
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300'
              } outline-none`}
            />
          </div>

          {/* Project Description */}
          <div className="mb-6">
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Project Description
            </label>
            <textarea
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              placeholder="Enter project description..."
              rows={4}
              className={`w-full px-4 py-3 rounded-lg border transition-colors resize-none ${
                isDarkMode
                  ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500 focus:border-neutral-600'
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300'
              } outline-none`}
            />
          </div>

          {/* Project Manager */}
          <div className="mb-6">
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Project Manager <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <button
                onClick={() => setShowPMDropdown(!showPMDropdown)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border text-left transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-white hover:border-neutral-600'
                    : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                }`}
              >
                {projectManager ? (
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {projectManager.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-medium">{projectManager.name}</div>
                      <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                        {projectManager.role}
                      </div>
                    </div>
                  </div>
                ) : (
                  <span className={isDarkMode ? 'text-neutral-500' : 'text-slate-400'}>
                    Select project manager...
                  </span>
                )}
                <ChevronDown className={`w-4 h-4 transition-transform ${showPMDropdown ? 'rotate-180' : ''} ${
                  isDarkMode ? 'text-neutral-400' : 'text-slate-500'
                }`} strokeWidth={1.5} />
              </button>

              {showPMDropdown && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowPMDropdown(false)} />
                  <div className={`absolute top-full left-0 right-0 mt-2 rounded-lg border shadow-lg z-20 overflow-hidden ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    <div className="max-h-80 overflow-y-auto p-2">
                      {projectManagers.map((member) => (
                        <button
                          key={member.id}
                          onClick={() => handleSelectPM(member)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                            isDarkMode
                              ? 'hover:bg-neutral-700 text-white'
                              : 'hover:bg-slate-50 text-slate-900'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${
                            isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="flex-1 text-left">
                            <div className="font-medium">{member.name}</div>
                            <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                              {member.role}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Team Members */}
          <div className="mb-6">
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Team Members
            </label>
            
            {/* Selected Members */}
            {selectedMembers.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedMembers.map((member) => (
                  <div
                    key={member.id}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
                      isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                      isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {member.name}
                    </span>
                    <button
                      onClick={() => handleRemoveMember(member.id)}
                      className={`ml-1 ${isDarkMode ? 'text-neutral-400 hover:text-neutral-200' : 'text-slate-400 hover:text-slate-700'}`}
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={2} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="relative">
              <button
                onClick={() => setShowMembersDropdown(!showMembersDropdown)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border text-left transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-neutral-400 hover:border-neutral-600'
                    : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <UserPlus className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-sm">Add team members...</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${showMembersDropdown ? 'rotate-180' : ''}`} strokeWidth={1.5} />
              </button>

              {showMembersDropdown && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowMembersDropdown(false)} />
                  <div className={`absolute top-full left-0 right-0 mt-2 rounded-lg border shadow-lg z-20 overflow-hidden ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    {/* Search */}
                    <div className={`p-3 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                        isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                      }`}>
                        <Search className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                        <input
                          type="text"
                          value={memberSearchQuery}
                          onChange={(e) => setMemberSearchQuery(e.target.value)}
                          placeholder="Search team members..."
                          className={`flex-1 bg-transparent outline-none text-sm ${
                            isDarkMode ? 'text-white placeholder-neutral-500' : 'text-slate-900 placeholder-slate-400'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="max-h-80 overflow-y-auto p-2">
                      {filteredMembers.map((member) => (
                        <button
                          key={member.id}
                          onClick={() => handleAddMember(member)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                            isDarkMode
                              ? 'hover:bg-neutral-700 text-white'
                              : 'hover:bg-slate-50 text-slate-900'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${
                            isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="flex-1 text-left">
                            <div className="font-medium">{member.name}</div>
                            <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                              {member.role}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Followers */}
          <div className="mb-6">
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Followers
            </label>
            <p className={`text-xs mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
              People who will receive notifications but won't have active tasks
            </p>
            
            {/* Selected Followers */}
            {selectedFollowers.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedFollowers.map((follower) => (
                  <div
                    key={follower.id}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
                      isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                      isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {follower.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className={`text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {follower.name}
                    </span>
                    <button
                      onClick={() => handleRemoveFollower(follower.id)}
                      className={`ml-1 ${isDarkMode ? 'text-neutral-400 hover:text-neutral-200' : 'text-slate-400 hover:text-slate-700'}`}
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={2} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="relative">
              <button
                onClick={() => setShowFollowersDropdown(!showFollowersDropdown)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border text-left transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-neutral-400 hover:border-neutral-600'
                    : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <UserPlus className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-sm">Add followers...</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFollowersDropdown ? 'rotate-180' : ''}`} strokeWidth={1.5} />
              </button>

              {showFollowersDropdown && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowFollowersDropdown(false)} />
                  <div className={`absolute top-full left-0 right-0 mt-2 rounded-lg border shadow-lg z-20 overflow-hidden ${
                    isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                  }`}>
                    {/* Search */}
                    <div className={`p-3 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
                      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                        isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                      }`}>
                        <Search className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                        <input
                          type="text"
                          value={followerSearchQuery}
                          onChange={(e) => setFollowerSearchQuery(e.target.value)}
                          placeholder="Search followers..."
                          className={`flex-1 bg-transparent outline-none text-sm ${
                            isDarkMode ? 'text-white placeholder-neutral-500' : 'text-slate-900 placeholder-slate-400'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="max-h-80 overflow-y-auto p-2">
                      {filteredFollowers.map((follower) => (
                        <button
                          key={follower.id}
                          onClick={() => handleAddFollower(follower)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                            isDarkMode
                              ? 'hover:bg-neutral-700 text-white'
                              : 'hover:bg-slate-50 text-slate-900'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${
                            isDarkMode ? 'bg-neutral-700 text-neutral-300' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {follower.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="flex-1 text-left">
                            <div className="font-medium">{follower.name}</div>
                            <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                              {follower.role}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Dates Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Start Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-900 border-neutral-700 text-white focus:border-neutral-600'
                      : 'bg-white border-slate-200 text-slate-900 focus:border-slate-300'
                  } outline-none`}
                />
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Target Completion Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-900 border-neutral-700 text-white focus:border-neutral-600'
                      : 'bg-white border-slate-200 text-slate-900 focus:border-slate-300'
                  } outline-none`}
                />
              </div>
            </div>
          </div>

          {/* Budget and Priority Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Budget
              </label>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="e.g., $50,000"
                className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500 focus:border-neutral-600'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300'
                } outline-none`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Priority
              </label>
              <div className="relative">
                <button
                  onClick={() => setShowPriorityDropdown(!showPriorityDropdown)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border text-left transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-900 border-neutral-700 text-white hover:border-neutral-600'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getPriorityBadge(priority).dotColor}`} />
                    <span>{getPriorityBadge(priority).label}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showPriorityDropdown ? 'rotate-180' : ''} ${
                    isDarkMode ? 'text-neutral-400' : 'text-slate-500'
                  }`} strokeWidth={1.5} />
                </button>

                {showPriorityDropdown && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowPriorityDropdown(false)} />
                    <div className={`absolute top-full left-0 right-0 mt-2 rounded-lg border shadow-lg z-20 overflow-hidden ${
                      isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}>
                      <div className="p-2">
                        {(['low', 'medium', 'high', 'critical'] as const).map((p) => {
                          const badge = getPriorityBadge(p);
                          return (
                            <button
                              key={p}
                              onClick={() => {
                                setPriority(p);
                                setShowPriorityDropdown(false);
                              }}
                              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg transition-colors ${
                                isDarkMode
                                  ? 'hover:bg-neutral-700 text-white'
                                  : 'hover:bg-slate-50 text-slate-900'
                              }`}
                            >
                              <div className={`w-2 h-2 rounded-full ${badge.dotColor}`} />
                              <span>{badge.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className={`flex items-center justify-between pt-6 border-t ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
            <button
              onClick={onBack}
              className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                isDarkMode
                  ? 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handleCreateProject}
              disabled={!isFormValid}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                isFormValid
                  ? isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                  : isDarkMode
                  ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <CheckCircle className="w-4 h-4" strokeWidth={2} />
              Create Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
