# User Management - UI Components

## 📋 Table of Contents
1. [Component Overview](#component-overview)
2. [Page Layout](#page-layout)
3. [Component Specifications](#component-specifications)
4. [States & Interactions](#states--interactions)
5. [Responsive Design](#responsive-design)
6. [Accessibility](#accessibility)

---

## 📊 Component Overview

### Component Hierarchy

```
UserManagement.tsx (Main Component)
│
├── PageHeader
│   ├── Title + Icon
│   └── Action Buttons
│       ├── Add User
│       ├── Create Role
│       └── Create Group
│
├── Tabs
│   ├── Users Tab
│   ├── Roles Tab
│   └── Groups Tab (conditional)
│
├── Search & Filter Bar
│   ├── Search Input
│   ├── Filter Button
│   └── Filter Tags
│
├── Content Area
│   ├── Users Table/List
│   ├── Roles Grid
│   └── Groups Grid
│
└── Modals
    ├── AddUserModal
    ├── EditUserModal
    ├── CreateRoleModal
    ├── EditRoleModal
    ├── CreateGroupModal
    ├── EditGroupModal
    └── DeleteConfirmationModal
```

---

## 🎨 Page Layout

### Desktop Layout (1920×1080)

```
┌─────────────────────────────────────────────────────────────┐
│  Page Header                                                 │
│  ┌─────────────┐                      ┌──────────────────┐ │
│  │ 👥 User Mgmt│                      │ + Add User     │ │
│  └─────────────┘                      │ + Create Role    │ │
│                                        │ + Create Group   │ │
│                                        └──────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│  Tabs                                                        │
│  ┌──────┐  ┌──────┐  ┌──────┐                              │
│  │Users │  │Roles │  │Groups│                              │
│  └──────┘  └──────┘  └──────┘                              │
├─────────────────────────────────────────────────────────────┤
│  Search & Filter                                             │
│  ┌─────────────────────┐  ┌─────────┐                      │
│  │ 🔍 Search users...  │  │ Filter  │  [Tag] [Tag] [X]    │
│  └─────────────────────┘  └─────────┘                      │
├─────────────────────────────────────────────────────────────┤
│  Content (User Table)                                        │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ Name      Email         Role      Status    Actions   │ │
│  ├───────────────────────────────────────────────────────┤ │
│  │ John Doe  john@...     Admin     Active    [Edit][🗑]│ │
│  │ Jane Doe  jane@...     Manager   Active    [Edit][🗑]│ │
│  │ ...                                                   │ │
│  └───────────────────────────────────────────────────────┘ │
│  Showing 1-50 of 150                       [← 1 2 3 4 →] │
└─────────────────────────────────────────────────────────────┘
```

---

## 🧩 Component Specifications

### 1. PageHeader Component

**Location**: `/src/app/components/common/PageHeader.tsx`

**Props**:
```typescript
interface PageHeaderProps {
  icon: LucideIcon;
  title: string;
  actions?: React.ReactNode;
}
```

**Implementation**:
```tsx
<PageHeader 
  icon={Users}
  title="User Management"
  actions={
    <div className="flex gap-3">
      <button onClick={() => setShowAddUserModal(true)}>
        <UserPlus className="w-4 h-4" />
        Add User
      </button>
      {/* ... more buttons */}
    </div>
  }
/>
```

**Styling**:
- Height: 80px
- Background: White (day mode) / Neutral-800 (night mode)
- Border bottom: 1px solid Slate-200 / Neutral-700
- Padding: 24px

---

### 2. Tabs Component

**States**:
```typescript
type TabValue = 'users' | 'roles' | 'groups';
const [activeTab, setActiveTab] = useState<TabValue>('users');
```

**Tab Configuration**:
```typescript
const tabs = [
  { value: 'users', label: 'Users', icon: Users },
  { value: 'roles', label: 'Roles', icon: Shield },
  { value: 'groups', label: 'User Groups', icon: Users, show: userType === 'rockeye_admin' }
];
```

**Design Specs**:
- Tab Height: 48px
- Active Tab: Border-bottom 2px solid black
- Inactive Tab: Text gray-600, hover → gray-900
- Font: Inter 14px medium
- Gap between tabs: 32px

**Implementation**:
```tsx
<div className="flex border-b">
  {tabs.map(tab => (
    tab.show !== false && (
      <button
        key={tab.value}
        onClick={() => setActiveTab(tab.value)}
        className={`
          flex items-center gap-2 px-4 py-3 
          border-b-2 transition-colors
          ${activeTab === tab.value 
            ? 'border-black text-black font-medium'
            : 'border-transparent text-gray-600 hover:text-gray-900'
          }
        `}
      >
        <tab.icon className="w-4 h-4" />
        {tab.label}
      </button>
    )
  ))}
</div>
```

---

### 3. Search & Filter Bar

**Components**:
1. Search Input
2. Advanced Filter Button
3. Active Filter Tags

**Search Input Design**:
```tsx
<div className="relative flex-1 max-w-md">
  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
  <input
    type="text"
    placeholder="Search users by name, email, or phone..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    className="
      w-full pl-10 pr-4 py-2 
      border border-gray-300 rounded-lg
      focus:ring-2 focus:ring-black focus:border-transparent
      text-sm
    "
  />
</div>
```

**Filter Tags**:
```tsx
{appliedFilters.map(filter => (
  <span 
    key={filter.id}
    className="
      inline-flex items-center gap-2 px-3 py-1 
      rounded-full text-sm
      bg-blue-50 text-blue-700 border border-blue-200
    "
  >
    <span>{filter.whereLabel}: {filter.whatLabel}</span>
    <button onClick={() => handleRemoveFilter(filter.id)}>
      <X className="w-3 h-3" />
    </button>
  </span>
))}
```

---

### 4. Users Table

**Columns**:
| Column | Width | Sortable | Description |
|--------|-------|----------|-------------|
| Avatar | 48px | No | User initials/photo |
| Name | 200px | Yes | Full name |
| Email | 250px | Yes | Email address |
| Phone | 150px | No | Phone number |
| Role | 150px | Yes | Role badge |
| Status | 100px | Yes | Status badge |
| Last Login | 150px | Yes | Timestamp |
| Actions | 100px | No | Edit/Delete buttons |

**Row Design**:
```tsx
<tr className="
  border-b border-gray-200 
  hover:bg-gray-50 
  transition-colors
">
  {/* Avatar */}
  <td className="px-4 py-3">
    <div className="
      w-10 h-10 rounded-full 
      bg-blue-100 text-blue-700
      flex items-center justify-center
      font-medium text-sm
    ">
      JD
    </div>
  </td>
  
  {/* Name */}
  <td className="px-4 py-3">
    <div className="font-medium text-gray-900">John Doe</div>
  </td>
  
  {/* Email */}
  <td className="px-4 py-3">
    <div className="text-gray-600 text-sm">john.doe@techcorp.com</div>
  </td>
  
  {/* Role Badge */}
  <td className="px-4 py-3">
    <span className="
      inline-flex items-center gap-1 px-2 py-0.5 
      rounded border border-gray-200 text-gray-600
      text-xs
    ">
      <Shield className="w-3 h-3" />
      Admin
    </span>
  </td>
  
  {/* Status Badge */}
  <td className="px-4 py-3">
    <span className="
      inline-flex items-center gap-1 px-2 py-0.5 
      rounded-full text-xs font-medium
      bg-green-50 text-green-700 border border-green-200
    ">
      <Circle className="w-2 h-2 fill-current" />
      Active
    </span>
  </td>
  
  {/* Actions */}
  <td className="px-4 py-3">
    <div className="flex items-center gap-2">
      <button className="p-1 hover:bg-gray-100 rounded">
        <Edit2 className="w-4 h-4 text-gray-600" />
      </button>
      <button className="p-1 hover:bg-gray-100 rounded">
        <Trash2 className="w-4 h-4 text-red-600" />
      </button>
    </div>
  </td>
</tr>
```

---

### 5. Status Badges

**Status Colors**:
```typescript
const statusConfig = {
  active: {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
    dot: 'fill-green-600',
    icon: CheckCircle
  },
  inactive: {
    bg: 'bg-gray-50',
    text: 'text-gray-700',
    border: 'border-gray-200',
    dot: 'fill-gray-600',
    icon: Circle
  },
  pending: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
    border: 'border-yellow-200',
    dot: 'fill-yellow-600',
    icon: Clock
  }
};
```

**Component**:
```tsx
function StatusBadge({ status }: { status: 'active' | 'inactive' | 'pending' }) {
  const config = statusConfig[status];
  return (
    <span className={`
      inline-flex items-center gap-1 px-2 py-0.5 
      rounded-full text-xs font-medium border
      ${config.bg} ${config.text} ${config.border}
    `}>
      <Circle className={`w-2 h-2 ${config.dot}`} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
```

---

### 6. Add/Edit User Modal

**Size**: 600px × 700px  
**Position**: Center of screen  
**Overlay**: rgba(0, 0, 0, 0.5)

**Form Fields**:
```tsx
<div className="space-y-4 p-6">
  {/* Name */}
  <div>
    <label className="block text-sm font-medium mb-2">
      Full Name *
    </label>
    <input
      type="text"
      value={newUser.name}
      onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
      className="w-full px-3 py-2 border rounded-lg"
      placeholder="John Doe"
    />
  </div>
  
  {/* Email */}
  <div>
    <label className="block text-sm font-medium mb-2">
      Email Address *
    </label>
    <input
      type="email"
      value={newUser.email}
      onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
      className="w-full px-3 py-2 border rounded-lg"
      placeholder="john.doe@company.com"
    />
  </div>
  
  {/* Phone */}
  <div>
    <label className="block text-sm font-medium mb-2">
      Phone Number
    </label>
    <input
      type="tel"
      value={newUser.phone}
      onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
      className="w-full px-3 py-2 border rounded-lg"
      placeholder="+1 (555) 000-0000"
    />
  </div>
  
  {/* Role Selector */}
  <div>
    <label className="block text-sm font-medium mb-2">
      Role *
    </label>
    <select
      value={newUser.role}
      onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
      className="w-full px-3 py-2 border rounded-lg"
    >
      <option value="">Select a role</option>
      {roles.map(role => (
        <option key={role.id} value={role.id}>{role.name}</option>
      ))}
    </select>
  </div>
  
  {/* User Group (ROCKEYE Admin only) */}
  {userType === 'rockeye_admin' && (
    <div>
      <label className="block text-sm font-medium mb-2">
        User Group
      </label>
      <select
        value={newUser.userGroup}
        onChange={(e) => setNewUser({ ...newUser, userGroup: e.target.value })}
        className="w-full px-3 py-2 border rounded-lg"
      >
        <option value="">No group</option>
        {userGroups.map(group => (
          <option key={group.id} value={group.id}>{group.name}</option>
        ))}
      </select>
    </div>
  )}
  
  {/* Send Invite Toggle */}
  <div className="flex items-center gap-2">
    <input
      type="checkbox"
      id="sendInvite"
      checked={newUser.sendInvite}
      onChange={(e) => setNewUser({ ...newUser, sendInvite: e.target.checked })}
      className="w-4 h-4"
    />
    <label htmlFor="sendInvite" className="text-sm">
      Send invitation email
    </label>
  </div>
</div>

{/* Footer */}
<div className="flex justify-end gap-3 p-6 border-t">
  <button
    onClick={() => setShowAddUserModal(false)}
    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
  >
    Cancel
  </button>
  <button
    onClick={handleCreateUser}
    className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
  >
    Add User
  </button>
</div>
```

---

### 7. Roles Grid

**Layout**: CSS Grid, 3 columns on desktop, 2 on tablet, 1 on mobile

**Role Card Design**:
```tsx
<div className="
  p-6 rounded-lg border border-gray-200
  hover:border-gray-300 hover:shadow-md
  transition-all cursor-pointer
">
  {/* Header */}
  <div className="flex items-start justify-between mb-4">
    <div className="flex items-center gap-3">
      <div className="
        w-12 h-12 rounded-lg bg-blue-100 
        flex items-center justify-center
      ">
        <Shield className="w-6 h-6 text-blue-600" />
      </div>
      <div>
        <h3 className="font-semibold text-lg">Product Manager</h3>
        <p className="text-sm text-gray-500">12 users</p>
      </div>
    </div>
    
    {role.type === 'custom' && (
      <div className="flex items-center gap-1">
        <button className="p-2 hover:bg-gray-100 rounded">
          <Edit2 className="w-4 h-4" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded">
          <Trash2 className="w-4 h-4 text-red-600" />
        </button>
      </div>
    )}
  </div>
  
  {/* Description */}
  <p className="text-sm text-gray-600 mb-4">
    Manage products, analytics, and partner access
  </p>
  
  {/* Type Badge */}
  <span className="
    inline-flex items-center px-2 py-1 
    rounded text-xs font-medium
    bg-gray-100 text-gray-700
  ">
    {role.type === 'system' ? 'System Role' : 'Custom Role'}
  </span>
  
  {/* Permissions Summary */}
  <div className="mt-4 pt-4 border-t">
    <p className="text-xs text-gray-500 mb-2">Key Permissions:</p>
    <div className="flex flex-wrap gap-2">
      {role.topPermissions.map(perm => (
        <span key={perm} className="
          px-2 py-0.5 rounded text-xs
          bg-green-50 text-green-700 border border-green-200
        ">
          {perm}
        </span>
      ))}
    </div>
  </div>
</div>
```

---

### 8. Create/Edit Role Modal

**Size**: 800px × 600px  
**Scrollable**: Yes (permissions matrix)

**Permissions Matrix**:
```tsx
<div className="space-y-4">
  {modules.map(module => (
    <div key={module} className="border rounded-lg p-4">
      {/* Module Header */}
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-medium">{module}</h4>
        <button
          onClick={() => toggleAllPermissions(module)}
          className="text-sm text-blue-600 hover:underline"
        >
          Select All
        </button>
      </div>
      
      {/* Actions Checkboxes */}
      <div className="grid grid-cols-4 gap-3">
        {actions.map(action => (
          <label key={action} className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={newRole.permissions[module][action]}
              onChange={(e) => handlePermissionChange(module, action, e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm capitalize">{action}</span>
          </label>
        ))}
      </div>
    </div>
  ))}
</div>
```

---

### 9. Delete Confirmation Modal

**Size**: 400px × auto  
**Purpose**: Confirm deletion with "DELETE" text input

```tsx
<div className="p-6">
  <div className="flex items-center gap-3 mb-4">
    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
      <AlertCircle className="w-6 h-6 text-red-600" />
    </div>
    <div>
      <h3 className="font-semibold text-lg">Delete {deleteTarget?.type}?</h3>
      <p className="text-sm text-gray-600">This action cannot be undone.</p>
    </div>
  </div>
  
  <p className="text-sm mb-4">
    Type <strong>DELETE</strong> to confirm deletion of{' '}
    <strong>{deleteTarget?.name}</strong>
  </p>
  
  <input
    type="text"
    value={deleteConfirmText}
    onChange={(e) => setDeleteConfirmText(e.target.value)}
    placeholder="Type DELETE to confirm"
    className="w-full px-3 py-2 border rounded-lg mb-4"
  />
  
  <div className="flex justify-end gap-3">
    <button
      onClick={() => setShowDeleteModal(false)}
      className="px-4 py-2 border rounded-lg"
    >
      Cancel
    </button>
    <button
      onClick={handleDelete}
      disabled={deleteConfirmText !== 'DELETE'}
      className="
        px-4 py-2 bg-red-600 text-white rounded-lg
        disabled:opacity-50 disabled:cursor-not-allowed
      "
    >
      Delete
    </button>
  </div>
</div>
```

---

## 🔄 States & Interactions

### Loading States

**Skeleton Loader for Table**:
```tsx
{isLoading ? (
  <div className="space-y-3">
    {[...Array(10)].map((_, i) => (
      <div key={i} className="animate-pulse flex gap-4 p-4">
        <div className="w-10 h-10 bg-gray-200 rounded-full" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-200 rounded w-1/4" />
          <div className="h-3 bg-gray-200 rounded w-1/3" />
        </div>
      </div>
    ))}
  </div>
) : (
  <UserTable users={filteredUsers} />
)}
```

### Empty States

**No Users Found**:
```tsx
<div className="flex flex-col items-center justify-center py-12">
  <Users className="w-16 h-16 text-gray-300 mb-4" />
  <h3 className="text-lg font-semibold mb-2">No users found</h3>
  <p className="text-gray-600 mb-4">
    {searchQuery 
      ? `No results for "${searchQuery}"`
      : "Get started by adding your first user"
    }
  </p>
  <button
    onClick={() => setShowAddUserModal(true)}
    className="px-4 py-2 bg-black text-white rounded-lg"
  >
    <UserPlus className="w-4 h-4 inline mr-2" />
    Add User
  </button>
</div>
```

---

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile */
@media (max-width: 640px) {
  - Stack action buttons vertically
  - Table → Card view
  - Hide less important columns
  - Single column role grid
}

/* Tablet */
@media (min-width: 641px) and (max-width: 1024px) {
  - 2 column role grid
  - Condensed table columns
  - Smaller modal widths
}

/* Desktop */
@media (min-width: 1025px) {
  - Full table layout
  - 3 column role grid
  - Full-width modals
}
```

---

## ♿ Accessibility

### ARIA Labels

```tsx
<button
  aria-label="Edit user John Doe"
  onClick={() => handleEdit(user.id)}
>
  <Edit2 className="w-4 h-4" />
</button>

<input
  type="text"
  aria-label="Search users"
  aria-describedby="search-help"
  placeholder="Search..."
/>

<div 
  role="tablist"
  aria-label="User management sections"
>
  <button
    role="tab"
    aria-selected={activeTab === 'users'}
    aria-controls="users-panel"
  >
    Users
  </button>
</div>
```

### Keyboard Navigation

- **Tab**: Navigate through interactive elements
- **Enter**: Activate buttons/links
- **Escape**: Close modals
- **Arrow Keys**: Navigate tabs
- **Space**: Toggle checkboxes

---

**Document Version**: 1.0  
**Last Updated**: January 26, 2025  
**Author**: VIBE Code Team  
**Status**: Production Ready ✅
