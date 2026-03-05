import { useState } from 'react';
import { Users, Plus, Shield, UserPlus, X, Mail, Phone, Building2, Edit2, Trash2, CheckCircle, AlertCircle, Key, Lock } from 'lucide-react';
import { PageHeader } from '../common/PageHeader';

interface UserManagementProps {
  isDarkMode: boolean;
  userType: 'rockeye_admin' | 'partner'; // Determines if ROCKEYE admin or partner user
}

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  userGroup?: string; // Only for ROCKEYE users
  status: 'active' | 'inactive' | 'pending';
  lastLogin: string;
  createdDate: string;
  deleted?: boolean; // Soft delete flag
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  type: 'system' | 'custom'; // system = predefined, custom = created by admin
  deleted?: boolean; // Soft delete flag
}

interface UserGroup {
  id: string;
  name: string;
  description: string;
  userCount: number;
  roles: string[];
  deleted?: boolean; // Soft delete flag
}

interface AdvancedFilter {
  id: string;
  whereId: string;
  whereLabel: string;
  whatId: string;
  whatLabel: string;
}

interface FilterDimension {
  id: string;
  label: string;
  values: Array<{ id: string; label: string; }>;
}

export function UserManagement({ isDarkMode, userType = 'rockeye_admin' }: UserManagementProps) {
  const [activeTab, setActiveTab] = useState<'users' | 'roles' | 'groups'>('users');
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showCreateRoleModal, setShowCreateRoleModal] = useState(false);
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false);
  
  // Edit states
  const [showEditUserModal, setShowEditUserModal] = useState(false);
  const [showEditRoleModal, setShowEditRoleModal] = useState(false);
  const [showEditGroupModal, setShowEditGroupModal] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editingRoleId, setEditingRoleId] = useState<string | null>(null);
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  
  // Delete confirmation states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'user' | 'role' | 'group';
    id: string;
    name: string;
  } | null>(null);
  
  // Smart Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedFilters, setAppliedFilters] = useState<AdvancedFilter[]>([]);
  
  // Legacy states (kept for backward compatibility)
  const [filterRole, setFilterRole] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive' | 'pending'>('all');

  // New user form state
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    userGroup: '',
    sendInvite: true
  });

  // New role form state
  const [newRole, setNewRole] = useState({
    name: '',
    description: '',
    permissions: {
      Products: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
      Partners: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
      Leads: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
      Pipeline: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
      Projects: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
      Learning: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
      Users: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
      Analytics: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
      Feedback: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
    } as Record<string, Record<string, boolean>>
  });

  // New group form state
  const [newGroup, setNewGroup] = useState({
    name: '',
    description: '',
    roles: [] as string[]
  });

  // Filter Dimensions (WHERE options)
  const filterDimensions: FilterDimension[] = [
    {
      id: 'role',
      label: 'Role',
      values: [] // Will be populated dynamically based on userType
    },
    {
      id: 'status',
      label: 'Status',
      values: [
        { id: 'active', label: 'Active' },
        { id: 'inactive', label: 'Inactive' },
        { id: 'pending', label: 'Pending' },
      ]
    },
    ...(userType === 'rockeye_admin' ? [{
      id: 'userGroup',
      label: 'User Group',
      values: [] // Will be populated dynamically
    }] : []),
    {
      id: 'lastLogin',
      label: 'Last Login',
      values: [
        { id: 'today', label: 'Today' },
        { id: 'this-week', label: 'This Week' },
        { id: 'this-month', label: 'This Month' },
        { id: 'never', label: 'Never Logged In' },
      ]
    },
  ];

  const handleAddFilter = (filter: { id: string; whereId: string; whereLabel: string; whatId: string; whatLabel: string; }) => {
    const newFilter: AdvancedFilter = {
      id: filter.id,
      whereId: filter.whereId,
      whereLabel: filter.whereLabel,
      whatId: filter.whatId,
      whatLabel: filter.whatLabel,
    };
    setAppliedFilters([...appliedFilters, newFilter]);
  };

  const handleRemoveFilter = (filterId: string) => {
    setAppliedFilters(appliedFilters.filter(f => f.id !== filterId));
  };

  const handleClearAllFilters = () => {
    setAppliedFilters([]);
  };

  // ROCKEYE Admin - Custom roles and groups
  const [rockeyeRoles, setRockeyeRoles] = useState<Role[]>([
    {
      id: 'r1',
      name: 'Super Admin',
      description: 'Full system access and control',
      permissions: ['all'],
      userCount: 3,
      type: 'system'
    },
    {
      id: 'r2',
      name: 'Product Manager',
      description: 'Manage products, analytics, and partner access',
      permissions: ['products.create', 'products.edit', 'products.delete', 'analytics.view', 'partners.view'],
      userCount: 5,
      type: 'custom'
    },
    {
      id: 'r3',
      name: 'Partner Success Manager',
      description: 'Manage partner relationships and onboarding',
      permissions: ['partners.create', 'partners.edit', 'partners.view', 'feedback.view', 'feedback.respond'],
      userCount: 8,
      type: 'custom'
    },
    {
      id: 'r4',
      name: 'Analytics Manager',
      description: 'View all analytics and generate reports',
      permissions: ['analytics.view', 'analytics.export', 'reports.view'],
      userCount: 4,
      type: 'custom'
    },
  ]);

  const [rockeyeGroups, setRockeyeGroups] = useState<UserGroup[]>([
    {
      id: 'g1',
      name: 'Product Team',
      description: 'Product management and development team',
      userCount: 12,
      roles: ['Product Manager', 'Super Admin']
    },
    {
      id: 'g2',
      name: 'Partner Relations',
      description: 'Partner onboarding and support team',
      userCount: 15,
      roles: ['Partner Success Manager']
    },
    {
      id: 'g3',
      name: 'Analytics Team',
      description: 'Data and analytics specialists',
      userCount: 6,
      roles: ['Analytics Manager', 'Super Admin']
    },
  ]);

  // Partner - Predefined roles only
  const [partnerRoles, setPartnerRoles] = useState<Role[]>([
    {
      id: 'pr1',
      name: 'Partner Admin',
      description: 'Full partner portal access',
      permissions: ['portal.full_access'],
      userCount: 2,
      type: 'system'
    },
    {
      id: 'pr2',
      name: 'Sales User',
      description: 'Access to products, materials, and demo accounts',
      permissions: ['products.view', 'materials.download', 'demos.create', 'feedback.submit'],
      userCount: 15,
      type: 'system'
    },
    {
      id: 'pr3',
      name: 'Marketing User',
      description: 'Access to marketing materials and social media content',
      permissions: ['marketing.view', 'materials.download', 'social.view'],
      userCount: 8,
      type: 'system'
    },
    {
      id: 'pr4',
      name: 'Support User',
      description: 'Access to knowledge base and support materials',
      permissions: ['knowledge.view', 'support.view', 'demos.view'],
      userCount: 5,
      type: 'system'
    },
  ]);

  const currentRoles = (userType === 'rockeye_admin' ? rockeyeRoles : partnerRoles).filter(role => !role.deleted);
  const activeGroups = rockeyeGroups.filter(group => !group.deleted);

  // Update filter dimensions with dynamic values
  const updatedFilterDimensions: FilterDimension[] = filterDimensions.map(dim => {
    if (dim.id === 'role') {
      return {
        ...dim,
        values: currentRoles.map(role => ({ id: role.name, label: role.name }))
      };
    }
    if (dim.id === 'userGroup' && userType === 'rockeye_admin') {
      return {
        ...dim,
        values: activeGroups.map(group => ({ id: group.name, label: group.name }))
      };
    }
    return dim;
  });

  // Mock users
  const [allUsers, setAllUsers] = useState<User[]>(userType === 'rockeye_admin' ? [
    {
      id: 'u1',
      name: 'Sarah Chen',
      email: 'sarah.chen@rockeye.com',
      phone: '+1 (555) 100-0001',
      company: 'ROCKEYE',
      role: 'Super Admin',
      userGroup: 'Product Team',
      status: 'active',
      lastLogin: '2024-01-29T14:30:00',
      createdDate: '2023-01-15'
    },
    {
      id: 'u2',
      name: 'Mike Johnson',
      email: 'mike.j@rockeye.com',
      phone: '+1 (555) 100-0002',
      company: 'ROCKEYE',
      role: 'Product Manager',
      userGroup: 'Product Team',
      status: 'active',
      lastLogin: '2024-01-29T09:15:00',
      createdDate: '2023-03-20'
    },
    {
      id: 'u3',
      name: 'Emily Davis',
      email: 'emily.d@rockeye.com',
      phone: '+1 (555) 100-0003',
      company: 'ROCKEYE',
      role: 'Partner Success Manager',
      userGroup: 'Partner Relations',
      status: 'active',
      lastLogin: '2024-01-28T16:45:00',
      createdDate: '2023-05-10'
    },
  ] : [
    {
      id: 'pu1',
      name: 'John Smith',
      email: 'john.smith@acme.com',
      phone: '+1 (555) 123-4567',
      company: 'Acme Corporation',
      role: 'Partner Admin',
      status: 'active',
      lastLogin: '2024-01-29T10:20:00',
      createdDate: '2023-06-15'
    },
    {
      id: 'pu2',
      name: 'Lisa Anderson',
      email: 'lisa.a@acme.com',
      phone: '+1 (555) 123-4568',
      company: 'Acme Corporation',
      role: 'Sales User',
      status: 'active',
      lastLogin: '2024-01-29T11:30:00',
      createdDate: '2023-06-20'
    },
    {
      id: 'pu3',
      name: 'Robert Wilson',
      email: 'robert.w@acme.com',
      phone: '+1 (555) 123-4569',
      company: 'Acme Corporation',
      role: 'Marketing User',
      status: 'pending',
      lastLogin: '',
      createdDate: '2024-01-25'
    },
  ]);

  const filteredUsers = allUsers.filter(user => {
    // Exclude soft-deleted users
    if (user.deleted) return false;
    
    // Search filter
    const matchesSearch = searchQuery === '' || 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.company.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Advanced filters
    if (appliedFilters.length === 0) {
      return matchesSearch;
    }

    const matchesFilters = appliedFilters.every((filter) => {
      switch (filter.whereId) {
        case 'role':
          return user.role === filter.whatLabel;
        
        case 'status':
          return user.status === filter.whatId;
        
        case 'userGroup':
          return user.userGroup === filter.whatLabel;
        
        case 'lastLogin':
          if (filter.whatId === 'never') {
            return user.lastLogin === '';
          }
          // For time-based filters, you would implement date comparison logic here
          // This is a simplified version
          return true;
        
        default:
          return true;
      }
    });
    
    return matchesSearch && matchesFilters;
  });

  const stats = {
    total: allUsers.length,
    active: allUsers.filter(u => u.status === 'active').length,
    pending: allUsers.filter(u => u.status === 'pending').length,
    roles: currentRoles.length,
    groups: userType === 'rockeye_admin' ? rockeyeGroups.length : 0
  };

  const getStatusBadge = (status: User['status']) => {
    switch (status) {
      case 'active':
        return { label: 'Active', color: 'green', icon: CheckCircle };
      case 'inactive':
        return { label: 'Inactive', color: 'gray', icon: AlertCircle };
      case 'pending':
        return { label: 'Pending', color: 'orange', icon: AlertCircle };
    }
  };

  const allPermissions = [
    // Products Module
    { id: 'products.create', label: 'Create', category: 'Products' },
    { id: 'products.read', label: 'Read', category: 'Products' },
    { id: 'products.update', label: 'Update', category: 'Products' },
    { id: 'products.delete', label: 'Delete', category: 'Products' },
    { id: 'products.search', label: 'Search', category: 'Products' },
    { id: 'products.view', label: 'View', category: 'Products' },
    { id: 'products.export', label: 'Export', category: 'Products' },
    
    // Partners Module
    { id: 'partners.create', label: 'Create', category: 'Partners' },
    { id: 'partners.read', label: 'Read', category: 'Partners' },
    { id: 'partners.update', label: 'Update', category: 'Partners' },
    { id: 'partners.delete', label: 'Delete', category: 'Partners' },
    { id: 'partners.search', label: 'Search', category: 'Partners' },
    { id: 'partners.view', label: 'View', category: 'Partners' },
    { id: 'partners.export', label: 'Export', category: 'Partners' },
    
    // Leads Module
    { id: 'leads.create', label: 'Create', category: 'Leads' },
    { id: 'leads.read', label: 'Read', category: 'Leads' },
    { id: 'leads.update', label: 'Update', category: 'Leads' },
    { id: 'leads.delete', label: 'Delete', category: 'Leads' },
    { id: 'leads.search', label: 'Search', category: 'Leads' },
    { id: 'leads.view', label: 'View', category: 'Leads' },
    { id: 'leads.export', label: 'Export', category: 'Leads' },
    
    // Pipeline Module
    { id: 'pipeline.create', label: 'Create', category: 'Pipeline' },
    { id: 'pipeline.read', label: 'Read', category: 'Pipeline' },
    { id: 'pipeline.update', label: 'Update', category: 'Pipeline' },
    { id: 'pipeline.delete', label: 'Delete', category: 'Pipeline' },
    { id: 'pipeline.search', label: 'Search', category: 'Pipeline' },
    { id: 'pipeline.view', label: 'View', category: 'Pipeline' },
    { id: 'pipeline.export', label: 'Export', category: 'Pipeline' },
    
    // Projects Module
    { id: 'projects.create', label: 'Create', category: 'Projects' },
    { id: 'projects.read', label: 'Read', category: 'Projects' },
    { id: 'projects.update', label: 'Update', category: 'Projects' },
    { id: 'projects.delete', label: 'Delete', category: 'Projects' },
    { id: 'projects.search', label: 'Search', category: 'Projects' },
    { id: 'projects.view', label: 'View', category: 'Projects' },
    { id: 'projects.export', label: 'Export', category: 'Projects' },
    
    // Learning Module
    { id: 'learning.create', label: 'Create', category: 'Learning' },
    { id: 'learning.read', label: 'Read', category: 'Learning' },
    { id: 'learning.update', label: 'Update', category: 'Learning' },
    { id: 'learning.delete', label: 'Delete', category: 'Learning' },
    { id: 'learning.search', label: 'Search', category: 'Learning' },
    { id: 'learning.view', label: 'View', category: 'Learning' },
    
    // Users Module
    { id: 'users.create', label: 'Create', category: 'Users' },
    { id: 'users.read', label: 'Read', category: 'Users' },
    { id: 'users.update', label: 'Update', category: 'Users' },
    { id: 'users.delete', label: 'Delete', category: 'Users' },
    { id: 'users.search', label: 'Search', category: 'Users' },
    { id: 'users.view', label: 'View', category: 'Users' },
    { id: 'users.export', label: 'Export', category: 'Users' },
    
    // Analytics Module
    { id: 'analytics.read', label: 'Read', category: 'Analytics' },
    { id: 'analytics.view', label: 'View', category: 'Analytics' },
    { id: 'analytics.export', label: 'Export', category: 'Analytics' },
    
    // Feedback Module
    { id: 'feedback.read', label: 'Read', category: 'Feedback' },
    { id: 'feedback.view', label: 'View', category: 'Feedback' },
    { id: 'feedback.search', label: 'Search', category: 'Feedback' },
  ];

  const handleAddUser = () => {
    console.log('Adding user:', newUser);
    setShowAddUserModal(false);
    setNewUser({ name: '', email: '', phone: '', role: '', userGroup: '', sendInvite: true });
  };

  const handleCreateRole = () => {
    console.log('Creating role:', newRole);
    setShowCreateRoleModal(false);
    setNewRole({
      name: '',
      description: '',
      permissions: {
        Products: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
        Partners: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
        Leads: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
        Pipeline: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
        Projects: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
        Learning: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
        Users: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
        Analytics: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
        Feedback: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
      } as Record<string, Record<string, boolean>>
    });
  };

  const handleCreateGroup = () => {
    console.log('Creating group:', newGroup);
    setShowCreateGroupModal(false);
    setNewGroup({ name: '', description: '', roles: [] });
  };

  // Edit handlers
  const handleEditUser = (userId: string) => {
    const user = allUsers.find(u => u.id === userId);
    if (user) {
      setEditingUserId(userId);
      setNewUser({
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        userGroup: user.userGroup || '',
        sendInvite: false
      });
      setShowEditUserModal(true);
    }
  };

  const handleSaveEditUser = () => {
    if (editingUserId) {
      setAllUsers(allUsers.map(user => 
        user.id === editingUserId
          ? { ...user, ...newUser }
          : user
      ));
      setShowEditUserModal(false);
      setEditingUserId(null);
      setNewUser({ name: '', email: '', phone: '', role: '', userGroup: '', sendInvite: true });
    }
  };

  const handleEditRole = (roleId: string) => {
    const rolesList = userType === 'rockeye_admin' ? rockeyeRoles : partnerRoles;
    const role = rolesList.find(r => r.id === roleId);
    if (role && role.type === 'custom') {
      setEditingRoleId(roleId);
      setNewRole({
        name: role.name,
        description: role.description,
        permissions: newRole.permissions // Keep the structure for permissions
      });
      setShowEditRoleModal(true);
    }
  };

  const handleSaveEditRole = () => {
    if (editingRoleId) {
      if (userType === 'rockeye_admin') {
        setRockeyeRoles(rockeyeRoles.map(role => 
          role.id === editingRoleId
            ? { ...role, name: newRole.name, description: newRole.description }
            : role
        ));
      }
      setShowEditRoleModal(false);
      setEditingRoleId(null);
      setNewRole({
        name: '',
        description: '',
        permissions: {
          Products: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
          Partners: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
          Leads: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
          Pipeline: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
          Projects: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
          Learning: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
          Users: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
          Analytics: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
          Feedback: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
        } as Record<string, Record<string, boolean>>
      });
    }
  };

  const handleEditGroup = (groupId: string) => {
    const group = rockeyeGroups.find(g => g.id === groupId);
    if (group) {
      setEditingGroupId(groupId);
      setNewGroup({
        name: group.name,
        description: group.description,
        roles: group.roles
      });
      setShowEditGroupModal(true);
    }
  };

  const handleSaveEditGroup = () => {
    if (editingGroupId) {
      setRockeyeGroups(rockeyeGroups.map(group => 
        group.id === editingGroupId
          ? { ...group, name: newGroup.name, description: newGroup.description, roles: newGroup.roles }
          : group
      ));
      setShowEditGroupModal(false);
      setEditingGroupId(null);
      setNewGroup({ name: '', description: '', roles: [] });
    }
  };

  // Delete handlers
  const handleInitiateDelete = (type: 'user' | 'role' | 'group', id: string, name: string) => {
    setDeleteTarget({ type, id, name });
    setDeleteConfirmText('');
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget || deleteConfirmText.toLowerCase() !== 'delete') return;

    const { type, id } = deleteTarget;

    if (type === 'user') {
      setAllUsers(allUsers.map(user => 
        user.id === id ? { ...user, deleted: true } : user
      ));
    } else if (type === 'role') {
      if (userType === 'rockeye_admin') {
        setRockeyeRoles(rockeyeRoles.map(role => 
          role.id === id ? { ...role, deleted: true } : role
        ));
      }
    } else if (type === 'group') {
      setRockeyeGroups(rockeyeGroups.map(group => 
        group.id === id ? { ...group, deleted: true } : group
      ));
    }

    setShowDeleteModal(false);
    setDeleteTarget(null);
    setDeleteConfirmText('');
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteTarget(null);
    setDeleteConfirmText('');
  };

  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      {!showCreateRoleModal && !showEditRoleModal ? (
        <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Page Header with Search & Filter */}
        <PageHeader
          title="User Management"
          description={userType === 'rockeye_admin' 
            ? 'Manage ROCKEYE users, custom roles, and user groups'
            : 'Manage partner users with predefined roles'}
          isDarkMode={isDarkMode}
          showStats={true}
          stats={[
            { id: 'total', label: 'Total Users', value: stats.total },
            { id: 'active', label: 'Active', value: stats.active, color: '#22c55e' },
            { id: 'pending', label: 'Pending', value: stats.pending, color: '#f97316' },
            { id: 'roles', label: 'Roles', value: stats.roles, color: '#3b82f6' },
            ...(userType === 'rockeye_admin' ? [{ id: 'groups', label: 'Groups', value: stats.groups, color: '#a855f7' }] : [])
          ]}
          showSearch={true}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder={
            activeTab === 'users' ? 'Search users...' : 
            activeTab === 'roles' ? 'Search roles...' : 
            'Search groups...'
          }
          showFilter={true}
          filterDimensions={updatedFilterDimensions}
          appliedFilters={appliedFilters}
          onAddFilter={handleAddFilter}
          onRemoveFilter={handleRemoveFilter}
          onClearAllFilters={handleClearAllFilters}
          actionButtons={
            <>
              {activeTab === 'users' && (
                <button
                  onClick={() => setShowAddUserModal(true)}
                  className={`p-2.5 rounded-lg transition-colors flex items-center gap-2 ${
                    isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Add New</span>
                </button>
              )}
              {activeTab === 'roles' && userType === 'rockeye_admin' && (
                <button
                  onClick={() => setShowCreateRoleModal(true)}
                  className={`p-2.5 rounded-lg transition-colors flex items-center gap-2 ${
                    isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Add New</span>
                </button>
              )}
              {activeTab === 'groups' && userType === 'rockeye_admin' && (
                <button
                  onClick={() => setShowCreateGroupModal(true)}
                  className={`p-2.5 rounded-lg transition-colors flex items-center gap-2 ${
                    isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Add New</span>
                </button>
              )}
            </>
          }
        />

        {/* Tabs */}
        <div className={`flex items-center justify-between mb-6 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}`}>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-3 text-sm font-medium transition-colors relative ${
                activeTab === 'users'
                  ? isDarkMode
                    ? 'text-white'
                    : 'text-slate-900'
                  : isDarkMode
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Users
              {activeTab === 'users' && (
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
              )}
            </button>

            <button
              onClick={() => setActiveTab('roles')}
              className={`px-4 py-3 text-sm font-medium transition-colors relative ${
                activeTab === 'roles'
                  ? isDarkMode
                    ? 'text-white'
                    : 'text-slate-900'
                  : isDarkMode
                  ? 'text-neutral-500 hover:text-neutral-300'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Roles
              {activeTab === 'roles' && (
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
              )}
            </button>

            {userType === 'rockeye_admin' && (
              <button
                onClick={() => setActiveTab('groups')}
                className={`px-4 py-3 text-sm font-medium transition-colors relative ${
                  activeTab === 'groups'
                    ? isDarkMode
                      ? 'text-white'
                      : 'text-slate-900'
                    : isDarkMode
                    ? 'text-neutral-500 hover:text-neutral-300'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Groups
                {activeTab === 'groups' && (
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <>
            {/* Users List */}
            <div className="space-y-3">
              {filteredUsers.map((user) => {
                const statusBadge = getStatusBadge(user.status);
                const StatusIcon = statusBadge.icon;

                return (
                  <div
                    key={user.id}
                    className={`p-5 rounded-xl border ${
                      isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className={`p-3 rounded-lg ${
                          isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                        }`}>
                          <Users className={`w-5 h-5 ${
                            isDarkMode ? 'text-neutral-300' : 'text-slate-600'
                          }`} strokeWidth={1.5} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {user.name}
                            </h3>
                            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                              statusBadge.color === 'green'
                                ? 'bg-green-500/10 text-green-600'
                                : statusBadge.color === 'orange'
                                ? 'bg-orange-500/10 text-orange-600'
                                : 'bg-gray-500/10 text-gray-600'
                            }`}>
                              <StatusIcon className="w-3 h-3" strokeWidth={2} />
                              {statusBadge.label}
                            </div>
                          </div>
                          <div className={`flex flex-wrap items-center gap-3 text-sm mb-2 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                            <span className="flex items-center gap-1">
                              <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                              {user.email}
                            </span>
                            <span className="flex items-center gap-1">
                              <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
                              {user.phone}
                            </span>
                            <span className="flex items-center gap-1">
                              <Building2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                              {user.company}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`px-2 py-0.5 rounded-full border text-xs ${
                              isDarkMode ? 'border-neutral-600 bg-neutral-800' : 'border-slate-300 bg-slate-50'
                            }`}>
                              <div className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                                  {user.role}
                                </span>
                              </div>
                            </div>
                            {user.userGroup && (
                              <div className={`px-2 py-0.5 rounded-full border text-xs ${
                                isDarkMode ? 'border-neutral-600 bg-neutral-800' : 'border-slate-300 bg-slate-50'
                              }`}>
                                <div className="flex items-center gap-1.5">
                                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                  <span className={isDarkMode ? 'text-neutral-400' : 'text-slate-600'}>
                                    {user.userGroup}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleEditUser(user.id)}
                          className={`p-2 rounded-lg transition-colors ${
                            isDarkMode
                              ? 'hover:bg-neutral-700 text-neutral-300'
                              : 'hover:bg-slate-100 text-slate-600'
                          }`}
                        >
                          <Edit2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                        <button 
                          onClick={() => handleInitiateDelete('user', user.id, user.name)}
                          className={`p-2 rounded-lg transition-colors ${
                            isDarkMode
                              ? 'hover:bg-red-500/10 text-red-400'
                              : 'hover:bg-red-50 text-red-600'
                          }`}
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Roles Tab */}
        {activeTab === 'roles' && (
          <div className="space-y-4">
            {userType === 'partner' && (
              <div className={`p-4 rounded-xl border ${
                isDarkMode ? 'bg-blue-500/5 border-blue-500/20' : 'bg-blue-50 border-blue-200'
              }`}>
                <p className={`text-sm ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
                  Partner users have access to predefined roles only. Contact ROCKEYE administrator if you need additional permissions.
                </p>
              </div>
            )}

            {currentRoles.map((role) => (
              <div
                key={role.id}
                className={`p-6 rounded-xl border ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${
                      isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                    }`}>
                      <Shield className={`w-5 h-5 ${
                        isDarkMode ? 'text-neutral-300' : 'text-slate-600'
                      }`} strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {role.name}
                        </h3>
                        {role.type === 'system' && (
                          <div className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            isDarkMode ? 'bg-neutral-700 text-neutral-400' : 'bg-slate-100 text-slate-600'
                          }`}>
                            System Role
                          </div>
                        )}
                        {role.type === 'custom' && (
                          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${isDarkMode ? 'border-neutral-600 text-neutral-400' : 'border-slate-300 text-slate-600'}`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                            Custom Role
                          </div>
                        )}
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        {role.description}
                      </p>
                    </div>
                  </div>

                  {role.type === 'custom' && userType === 'rockeye_admin' && (
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleEditRole(role.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          isDarkMode
                            ? 'hover:bg-neutral-700 text-neutral-300'
                            : 'hover:bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Edit2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                      <button 
                        onClick={() => handleInitiateDelete('role', role.id, role.name)}
                        className={`p-2 rounded-lg transition-colors ${
                          isDarkMode
                            ? 'hover:bg-red-500/10 text-red-400'
                            : 'hover:bg-red-50 text-red-600'
                        }`}
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  )}
                </div>

                <div className={`p-4 rounded-lg mb-3 ${
                  isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                }`}>
                  <div className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Permissions ({role.permissions.length})
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {role.permissions.map((perm) => (
                      <div
                        key={perm}
                        className={`px-2 py-1 rounded-lg text-xs ${
                          isDarkMode ? 'bg-neutral-800 text-neutral-300' : 'bg-white text-slate-700'
                        }`}
                      >
                        {perm === 'all' ? 'All Permissions' : perm}
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {role.userCount} users with this role
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Groups Tab (ROCKEYE Admin Only) */}
        {activeTab === 'groups' && userType === 'rockeye_admin' && (
          <div className="space-y-4">
            {activeGroups.map((group) => (
              <div
                key={group.id}
                className={`p-6 rounded-xl border ${
                  isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${
                      isDarkMode ? 'bg-neutral-700' : 'bg-slate-100'
                    }`}>
                      <Users className={`w-5 h-5 ${
                        isDarkMode ? 'text-neutral-300' : 'text-slate-600'
                      }`} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {group.name}
                      </h3>
                      <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleEditGroup(group.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        isDarkMode
                          ? 'hover:bg-neutral-700 text-neutral-300'
                          : 'hover:bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Edit2 className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                    <button 
                      onClick={() => handleInitiateDelete('group', group.id, group.name)}
                      className={`p-2 rounded-lg transition-colors ${
                        isDarkMode
                          ? 'hover:bg-red-500/10 text-red-400'
                          : 'hover:bg-red-50 text-red-600'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                <div className={`p-4 rounded-lg mb-3 ${
                  isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'
                }`}>
                  <div className={`text-xs font-medium mb-2 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                    Assigned Roles
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.roles.map((role) => (
                      <div
                        key={role}
                        className={`px-2 py-1 rounded-lg text-xs ${
                          isDarkMode ? 'bg-neutral-800 text-neutral-300' : 'bg-white text-slate-700'
                        }`}
                      >
                        {role}
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  {group.userCount} users in this group
                </div>
              </div>
            ))}
          </div>
        )}
        </div>
      ) : showCreateRoleModal && userType === 'rockeye_admin' ? (
        /* Create Role Full Page View */
        <div className="max-w-7xl mx-auto px-8 py-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className={`text-xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Create Custom Role
                </h1>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Define a custom role with specific module permissions
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowCreateRoleModal(false)}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-800 text-white hover:bg-neutral-700'
                      : 'bg-white text-slate-900 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateRole}
                  disabled={!newRole.name || !newRole.description}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                    !newRole.name || !newRole.description
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  <Plus className="w-4 h-4 inline mr-1.5" strokeWidth={1.5} />
                  Create Role
                </button>
              </div>
            </div>
          </div>

          {/* Role Basic Info */}
          <div className={`p-6 rounded-xl border mb-6 ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Role Information
            </h3>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Role Name *
                </label>
                <input
                  type="text"
                  value={newRole.name}
                  onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                  placeholder="e.g., Senior Sales Manager"
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Description *
                </label>
                <textarea
                  value={newRole.description}
                  onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                  placeholder="Describe the role and its responsibilities..."
                  rows={3}
                  className={`w-full px-3 py-2 rounded-lg border text-sm resize-none ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Permissions Table */}
          <div className={`rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Module Permissions
              </h3>
              <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                Configure granular permissions for each module
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}>
                  <tr>
                    <th className={`px-6 py-3 text-left text-xs font-semibold ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Module
                    </th>
                    {['Create', 'Read', 'Update', 'Delete', 'Search', 'View', 'Export'].map((permission) => (
                      <th key={permission} className={`px-4 py-3 text-center text-xs font-semibold ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        <div className="flex flex-col items-center gap-1">
                          <span>{permission}</span>
                          <input
                            type="checkbox"
                            checked={Object.values(newRole.permissions).every(p => p[permission.toLowerCase()])}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              const updatedPermissions = { ...newRole.permissions };
                              Object.keys(updatedPermissions).forEach(module => {
                                updatedPermissions[module] = {
                                  ...updatedPermissions[module],
                                  [permission.toLowerCase()]: checked
                                };
                              });
                              setNewRole({ ...newRole, permissions: updatedPermissions });
                            }}
                            className="w-4 h-4"
                          />
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className={`divide-y ${isDarkMode ? 'divide-neutral-700' : 'divide-slate-200'}`}>
                  {Object.entries(newRole.permissions).map(([module, perms]) => (
                    <tr key={module} className={isDarkMode ? 'hover:bg-neutral-900/50' : 'hover:bg-slate-50'}>
                      <td className={`px-6 py-3 text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {module}
                      </td>
                      {['create', 'read', 'update', 'delete', 'search', 'view', 'export'].map((permission) => (
                        <td key={permission} className="px-4 py-3 text-center">
                          <input
                            type="checkbox"
                            checked={perms[permission]}
                            onChange={(e) => setNewRole({
                              ...newRole,
                              permissions: {
                                ...newRole.permissions,
                                [module]: {
                                  ...newRole.permissions[module],
                                  [permission]: e.target.checked
                                }
                              }
                            })}
                            className="w-4 h-4"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : showEditRoleModal && userType === 'rockeye_admin' ? (
        /* Edit Role Full Page View */
        <div className="max-w-7xl mx-auto px-8 py-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className={`text-xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Edit Custom Role
                </h1>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Update role details and module permissions
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setShowEditRoleModal(false);
                    setEditingRoleId(null);
                    setNewRole({
                      name: '',
                      description: '',
                      permissions: {
                        Products: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
                        Partners: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
                        Leads: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
                        Pipeline: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
                        Projects: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
                        Learning: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
                        Users: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
                        Analytics: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
                        Feedback: { create: false, read: false, update: false, delete: false, search: false, view: false, export: false },
                      } as Record<string, Record<string, boolean>>
                    });
                  }}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-800 text-white hover:bg-neutral-700'
                      : 'bg-white text-slate-900 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEditRole}
                  disabled={!newRole.name || !newRole.description}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                    !newRole.name || !newRole.description
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  <CheckCircle className="w-4 h-4 inline mr-1.5" strokeWidth={1.5} />
                  Save Changes
                </button>
              </div>
            </div>
          </div>

          {/* Role Basic Info */}
          <div className={`p-6 rounded-xl border mb-6 ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Role Information
            </h3>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Role Name *
                </label>
                <input
                  type="text"
                  value={newRole.name}
                  onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                  placeholder="e.g., Senior Sales Manager"
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Description *
                </label>
                <textarea
                  value={newRole.description}
                  onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                  placeholder="Describe the role and its responsibilities..."
                  rows={3}
                  className={`w-full px-3 py-2 rounded-lg border text-sm resize-none ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Permissions Table */}
          <div className={`rounded-xl border ${
            isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
          }`}>
            <div className={`p-6 border-b ${isDarkMode ? 'border-neutral-700' : 'border-slate-200'}`}>
              <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Module Permissions
              </h3>
              <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                Configure granular permissions for each module
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}>
                  <tr>
                    <th className={`px-6 py-3 text-left text-xs font-semibold ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                      Module
                    </th>
                    {['Create', 'Read', 'Update', 'Delete', 'Search', 'View', 'Export'].map((permission) => (
                      <th key={permission} className={`px-4 py-3 text-center text-xs font-semibold ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        <div className="flex flex-col items-center gap-1">
                          <span>{permission}</span>
                          <input
                            type="checkbox"
                            checked={Object.values(newRole.permissions).every(p => p[permission.toLowerCase()])}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              const updatedPermissions = { ...newRole.permissions };
                              Object.keys(updatedPermissions).forEach(module => {
                                updatedPermissions[module] = {
                                  ...updatedPermissions[module],
                                  [permission.toLowerCase()]: checked
                                };
                              });
                              setNewRole({ ...newRole, permissions: updatedPermissions });
                            }}
                            className="w-4 h-4"
                          />
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className={`divide-y ${isDarkMode ? 'divide-neutral-700' : 'divide-slate-200'}`}>
                  {Object.entries(newRole.permissions).map(([module, perms]) => (
                    <tr key={module} className={isDarkMode ? 'hover:bg-neutral-900/50' : 'hover:bg-slate-50'}>
                      <td className={`px-6 py-3 text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {module}
                      </td>
                      {['create', 'read', 'update', 'delete', 'search', 'view', 'export'].map((permission) => (
                        <td key={permission} className="px-4 py-3 text-center">
                          <input
                            type="checkbox"
                            checked={perms[permission]}
                            onChange={(e) => setNewRole({
                              ...newRole,
                              permissions: {
                                ...newRole.permissions,
                                [module]: {
                                  ...newRole.permissions[module],
                                  [permission]: e.target.checked
                                }
                              }
                            })}
                            className="w-4 h-4"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : null}

      {/* Add User Modal */}
      {showAddUserModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowAddUserModal(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Add New User
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Invite a new user to the system
                </p>
              </div>
              <button
                onClick={() => setShowAddUserModal(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-700 text-neutral-300'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                    placeholder="Enter name"
                    className={`w-full px-3 py-2 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    placeholder="email@company.com"
                    className={`w-full px-3 py-2 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={newUser.phone}
                    onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                    placeholder="+1 (555) 123-4567"
                    className={`w-full px-3 py-2 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                {userType === 'rockeye_admin' ? (
                  <>
                    {/* For ROCKEYE admin: Choose between Group or Individual Role */}
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        User Group
                      </label>
                      <select
                        value={newUser.userGroup}
                        onChange={(e) => {
                          // When selecting a group, clear individual role
                          setNewUser({ ...newUser, userGroup: e.target.value, role: '' });
                        }}
                        className={`w-full px-3 py-2 rounded-lg border text-sm ${
                          isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white'
                            : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      >
                        <option value="">No group</option>
                        {activeGroups.map((group) => (
                          <option key={group.id} value={group.name}>{group.name}</option>
                        ))}
                      </select>
                      {newUser.userGroup && (
                        <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          User will inherit all roles from this group
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Role {!newUser.userGroup && '*'}
                      </label>
                      <select
                        value={newUser.role}
                        onChange={(e) => {
                          // When selecting an individual role, clear group
                          setNewUser({ ...newUser, role: e.target.value, userGroup: '' });
                        }}
                        disabled={!!newUser.userGroup}
                        className={`w-full px-3 py-2 rounded-lg border text-sm ${
                          isDarkMode
                            ? 'bg-neutral-700 border-neutral-600 text-white'
                            : 'bg-white border-slate-200 text-slate-900'
                        } ${!!newUser.userGroup ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <option value="">Select role</option>
                        {currentRoles.map((role) => (
                          <option key={role.id} value={role.name}>{role.name}</option>
                        ))}
                      </select>
                      {newUser.userGroup && (
                        <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          Disabled (using group roles)
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  /* For Partner users: Only individual role selection */
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Role *
                    </label>
                    <select
                      value={newUser.role}
                      onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="">Select role</option>
                      {currentRoles.map((role) => (
                        <option key={role.id} value={role.name}>{role.name}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={newUser.sendInvite}
                  onChange={(e) => setNewUser({ ...newUser, sendInvite: e.target.checked })}
                  className="mt-1 w-4 h-4"
                />
                <div>
                  <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Send invitation email
                  </div>
                  <p className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    User will receive an email to set up their account
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => setShowAddUserModal(false)}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddUser}
                  disabled={!newUser.name || !newUser.email || !newUser.role}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    !newUser.name || !newUser.email || !newUser.role
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  Add User
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Create Group Modal (ROCKEYE Admin Only) */}
      {showCreateGroupModal && userType === 'rockeye_admin' && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowCreateGroupModal(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Create User Group
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Group users with similar roles and permissions
                </p>
              </div>
              <button
                onClick={() => setShowCreateGroupModal(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-700 text-neutral-300'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Group Name *
                </label>
                <input
                  type="text"
                  value={newGroup.name}
                  onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                  placeholder="e.g., Senior Management"
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Description *
                </label>
                <textarea
                  value={newGroup.description}
                  onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                  placeholder="Describe the group and its purpose..."
                  rows={3}
                  className={`w-full px-3 py-2 rounded-lg border text-sm resize-none ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Assign Roles *
                </label>
                <p className={`text-xs mb-3 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Users in this group will have ALL selected roles and their combined permissions
                </p>
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {currentRoles.map((role) => (
                    <label
                      key={role.id}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        isDarkMode
                          ? 'border-neutral-700 hover:bg-neutral-700'
                          : 'border-slate-200 hover:bg-slate-50'
                      } ${
                        newGroup.roles.includes(role.name)
                          ? isDarkMode
                            ? 'bg-neutral-700 border-neutral-600'
                            : 'bg-slate-50 border-slate-300'
                          : ''
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={newGroup.roles.includes(role.name)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setNewGroup({ ...newGroup, roles: [...newGroup.roles, role.name] });
                          } else {
                            setNewGroup({
                              ...newGroup,
                              roles: newGroup.roles.filter((r) => r !== role.name)
                            });
                          }
                        }}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {role.name}
                        </div>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {role.description}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => setShowCreateGroupModal(false)}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateGroup}
                  disabled={!newGroup.name || !newGroup.description || newGroup.roles.length === 0}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    !newGroup.name || !newGroup.description || newGroup.roles.length === 0
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  Create Group
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && deleteTarget && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={handleCancelDelete}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md rounded-xl shadow-2xl z-50 ${ 
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-full bg-red-500/10">
                  <AlertCircle className="w-6 h-6 text-red-500" strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <h2 className={`text-lg font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Delete {deleteTarget.type.charAt(0).toUpperCase() + deleteTarget.type.slice(1)}
                  </h2>
                  <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    You are about to delete <span className="font-medium">{deleteTarget.name}</span>. This action cannot be undone.
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Type "delete" to confirm
                </label>
                <input
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="delete"
                  autoFocus
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleCancelDelete}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  disabled={deleteConfirmText.toLowerCase() !== 'delete'}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    deleteConfirmText.toLowerCase() !== 'delete'
                      ? 'bg-red-500/50 text-red-200 cursor-not-allowed'
                      : 'bg-red-500 text-white hover:bg-red-600'
                  }`}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Edit User Modal */}
      {showEditUserModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowEditUserModal(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Edit User
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Update user information
                </p>
              </div>
              <button
                onClick={() => setShowEditUserModal(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-700 text-neutral-300'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                    placeholder="John Doe"
                    className={`w-full px-3 py-2 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    placeholder="email@company.com"
                    className={`w-full px-3 py-2 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={newUser.phone}
                    onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                    placeholder="+1 (555) 123-4567"
                    className={`w-full px-3 py-2 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Role *
                  </label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-700 border-neutral-600 text-white'
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                  >
                    <option value="">Select role</option>
                    {currentRoles.map((role) => (
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
                </div>

                {userType === 'rockeye_admin' && (
                  <div className="col-span-2">
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      User Group (Optional)
                    </label>
                    <select
                      value={newUser.userGroup}
                      onChange={(e) => setNewUser({ ...newUser, userGroup: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-700 border-neutral-600 text-white'
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="">No group</option>
                      {activeGroups.map((group) => (
                        <option key={group.id} value={group.name}>{group.name}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => setShowEditUserModal(false)}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEditUser}
                  disabled={!newUser.name || !newUser.email || !newUser.role}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    !newUser.name || !newUser.email || !newUser.role
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Edit Group Modal */}
      {showEditGroupModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50" 
            onClick={() => setShowEditGroupModal(false)}
          />
          <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 ${
            isDarkMode ? 'bg-neutral-800' : 'bg-white'
          }`}>
            <div className={`sticky top-0 flex items-center justify-between p-6 border-b z-10 ${
              isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Edit User Group
                </h2>
                <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                  Update group details and assigned roles
                </p>
              </div>
              <button
                onClick={() => setShowEditGroupModal(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-neutral-700 text-neutral-300'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Group Name *
                </label>
                <input
                  type="text"
                  value={newGroup.name}
                  onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                  placeholder="e.g., Sales Team"
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Description *
                </label>
                <textarea
                  value={newGroup.description}
                  onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                  placeholder="Describe the group and its purpose"
                  rows={3}
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-700 border-neutral-600 text-white placeholder-neutral-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Assign Roles *
                </label>
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {currentRoles.map((role) => (
                    <label
                      key={role.id}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        newGroup.roles.includes(role.name)
                          ? isDarkMode
                            ? 'bg-neutral-700 border-neutral-600'
                            : 'bg-slate-50 border-slate-300'
                          : isDarkMode
                          ? 'border-neutral-700 hover:bg-neutral-800'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={newGroup.roles.includes(role.name)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setNewGroup({ ...newGroup, roles: [...newGroup.roles, role.name] });
                          } else {
                            setNewGroup({ ...newGroup, roles: newGroup.roles.filter(r => r !== role.name) });
                          }
                        }}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {role.name}
                        </div>
                        <div className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                          {role.description}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => setShowEditGroupModal(false)}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    isDarkMode
                      ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEditGroup}
                  disabled={!newGroup.name || !newGroup.description || newGroup.roles.length === 0}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                    !newGroup.name || !newGroup.description || newGroup.roles.length === 0
                      ? isDarkMode
                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : isDarkMode
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}