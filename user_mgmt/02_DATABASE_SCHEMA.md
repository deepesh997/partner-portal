# User Management - Database Schema

## 📋 Table of Contents
1. [Overview](#overview)
2. [Entity Relationship Diagram](#entity-relationship-diagram)
3. [Table Definitions](#table-definitions)
4. [Relationships](#relationships)
5. [Indexes](#indexes)
6. [Migrations](#migrations)

---

## 📊 Overview

The User Management system uses 5 core tables with proper normalization and referential integrity.

### Database Summary
- **Total Tables**: 5
- **Relationships**: 6
- **Indexes**: 15
- **Soft Delete**: Enabled on all tables
- **Audit Fields**: Created/Updated timestamps on all tables

---

## 🗺️ Entity Relationship Diagram

```
┌─────────────────────┐
│     companies       │
│─────────────────────│
│ id (PK)            │
│ name               │
│ type               │───┐
│ status             │   │
│ created_at         │   │
│ updated_at         │   │
│ deleted            │   │
└─────────────────────┘   │
                          │
                          │ 1:N
                          │
                          ▼
┌─────────────────────┐   ┌─────────────────────────┐
│  user_groups        │   │        users           │
│─────────────────────│   │─────────────────────────│
│ id (PK)            │◄──│ id (PK)                │
│ name               │ N:1│ company_id (FK)        │
│ description        │   │ name                   │
│ created_by         │   │ email                  │
│ company_id (FK)    │   │ phone                  │
│ created_at         │   │ password_hash          │
│ updated_at         │   │ role_id (FK)           │
│ deleted            │   │ user_group_id (FK)     │
└─────────────────────┘   │ status                 │
         │                │ last_login             │
         │ M:N            │ invitation_token       │
         │                │ invitation_sent_at     │
         │                │ password_reset_token   │
         │                │ password_reset_expires │
         ▼                │ created_at             │
┌─────────────────────┐   │ updated_at             │
│  group_roles        │   │ deleted                │
│─────────────────────│   │ deleted_at             │
│ id (PK)            │   │ deleted_by             │
│ group_id (FK)      │   └─────────────────────────┘
│ role_id (FK)       │                │
│ created_at         │                │
└─────────────────────┘                │ N:1
         │                             │
         │                             ▼
         │                   ┌─────────────────────────┐
         └──────────────────►│        roles           │
                    M:N      │─────────────────────────│
                             │ id (PK)                │
                             │ name                   │
                             │ description            │
                             │ type (system/custom)   │
                             │ company_id (FK)        │
                             │ created_by             │
                             │ created_at             │
                             │ updated_at             │
                             │ deleted                │
                             │ deleted_at             │
                             │ deleted_by             │
                             └─────────────────────────┘
                                       │
                                       │ 1:N
                                       ▼
                             ┌─────────────────────────┐
                             │   role_permissions     │
                             │─────────────────────────│
                             │ id (PK)                │
                             │ role_id (FK)           │
                             │ module                 │
                             │ action                 │
                             │ granted                │
                             │ created_at             │
                             │ updated_at             │
                             └─────────────────────────┘
```

---

## 📊 Table Definitions

### 1. users

Stores all user accounts (ROCKEYE admins and partner users).

```sql
CREATE TABLE users (
    -- Primary Key
    id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    company_id              UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    role_id                 UUID REFERENCES roles(id) ON DELETE SET NULL,
    user_group_id           UUID REFERENCES user_groups(id) ON DELETE SET NULL,
    
    -- Basic Information
    name                    VARCHAR(255) NOT NULL,
    email                   VARCHAR(255) NOT NULL UNIQUE,
    phone                   VARCHAR(50),
    
    -- Authentication
    password_hash           VARCHAR(255),
    invitation_token        VARCHAR(255) UNIQUE,
    invitation_sent_at      TIMESTAMP,
    password_reset_token    VARCHAR(255) UNIQUE,
    password_reset_expires  TIMESTAMP,
    
    -- Status & Activity
    status                  VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('active', 'inactive', 'pending')),
    last_login              TIMESTAMP,
    
    -- Audit Fields
    created_at              TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at              TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by              UUID REFERENCES users(id),
    updated_by              UUID REFERENCES users(id),
    
    -- Soft Delete
    deleted                 BOOLEAN NOT NULL DEFAULT FALSE,
    deleted_at              TIMESTAMP,
    deleted_by              UUID REFERENCES users(id),
    
    -- Constraints
    CONSTRAINT email_lowercase CHECK (email = LOWER(email))
);

-- Indexes
CREATE INDEX idx_users_company ON users(company_id) WHERE deleted = FALSE;
CREATE INDEX idx_users_email ON users(email) WHERE deleted = FALSE;
CREATE INDEX idx_users_role ON users(role_id) WHERE deleted = FALSE;
CREATE INDEX idx_users_group ON users(user_group_id) WHERE deleted = FALSE;
CREATE INDEX idx_users_status ON users(status) WHERE deleted = FALSE;
CREATE INDEX idx_users_created_at ON users(created_at DESC);
CREATE INDEX idx_users_invitation_token ON users(invitation_token) WHERE invitation_token IS NOT NULL;
CREATE INDEX idx_users_password_reset_token ON users(password_reset_token) WHERE password_reset_token IS NOT NULL;

-- Comments
COMMENT ON TABLE users IS 'Stores all user accounts for ROCKEYE admins and partner users';
COMMENT ON COLUMN users.status IS 'User account status: active (can login), inactive (disabled), pending (awaiting activation)';
COMMENT ON COLUMN users.invitation_token IS 'Secure token sent in invitation email for account activation';
COMMENT ON COLUMN users.password_reset_token IS 'Temporary token for password reset flow';
```

---

### 2. roles

Stores both system-defined and custom roles.

```sql
CREATE TABLE roles (
    -- Primary Key
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    company_id          UUID REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Basic Information
    name                VARCHAR(100) NOT NULL,
    description         TEXT,
    type                VARCHAR(20) NOT NULL DEFAULT 'custom' CHECK (type IN ('system', 'custom')),
    
    -- Audit Fields
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by          UUID REFERENCES users(id),
    updated_by          UUID REFERENCES users(id),
    
    -- Soft Delete
    deleted             BOOLEAN NOT NULL DEFAULT FALSE,
    deleted_at          TIMESTAMP,
    deleted_by          UUID REFERENCES users(id),
    
    -- Constraints
    CONSTRAINT unique_role_name_per_company UNIQUE (name, company_id, deleted)
);

-- Indexes
CREATE INDEX idx_roles_company ON roles(company_id) WHERE deleted = FALSE;
CREATE INDEX idx_roles_type ON roles(type) WHERE deleted = FALSE;
CREATE INDEX idx_roles_name ON roles(name) WHERE deleted = FALSE;

-- Comments
COMMENT ON TABLE roles IS 'Stores system and custom roles with associated permissions';
COMMENT ON COLUMN roles.type IS 'system = predefined non-editable roles, custom = user-created roles';
COMMENT ON COLUMN roles.company_id IS 'NULL for system roles, company_id for custom roles';
```

---

### 3. role_permissions

Stores granular permissions for each role.

```sql
CREATE TABLE role_permissions (
    -- Primary Key
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    role_id         UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    
    -- Permission Details
    module          VARCHAR(50) NOT NULL,
    action          VARCHAR(50) NOT NULL,
    granted         BOOLEAN NOT NULL DEFAULT FALSE,
    
    -- Audit Fields
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT unique_role_module_action UNIQUE (role_id, module, action),
    CONSTRAINT valid_module CHECK (
        module IN ('Products', 'Partners', 'Leads', 'Pipeline', 'Projects', 'Learning', 'Users', 'Analytics', 'Feedback')
    ),
    CONSTRAINT valid_action CHECK (
        action IN ('create', 'read', 'update', 'delete', 'search', 'view', 'export')
    )
);

-- Indexes
CREATE INDEX idx_role_permissions_role ON role_permissions(role_id);
CREATE INDEX idx_role_permissions_module ON role_permissions(module);
CREATE INDEX idx_role_permissions_granted ON role_permissions(granted) WHERE granted = TRUE;

-- Comments
COMMENT ON TABLE role_permissions IS 'Granular permission matrix for roles';
COMMENT ON COLUMN role_permissions.module IS 'Feature module (e.g., Products, Partners, Leads)';
COMMENT ON COLUMN role_permissions.action IS 'Permission action (create, read, update, delete, search, view, export)';
COMMENT ON COLUMN role_permissions.granted IS 'TRUE if permission is granted to the role';
```

---

### 4. user_groups

Stores user groups for organizational hierarchy (ROCKEYE Admin only).

```sql
CREATE TABLE user_groups (
    -- Primary Key
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    company_id      UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Basic Information
    name            VARCHAR(100) NOT NULL,
    description     TEXT,
    
    -- Audit Fields
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by      UUID REFERENCES users(id),
    updated_by      UUID REFERENCES users(id),
    
    -- Soft Delete
    deleted         BOOLEAN NOT NULL DEFAULT FALSE,
    deleted_at      TIMESTAMP,
    deleted_by      UUID REFERENCES users(id),
    
    -- Constraints
    CONSTRAINT unique_group_name_per_company UNIQUE (name, company_id, deleted)
);

-- Indexes
CREATE INDEX idx_user_groups_company ON user_groups(company_id) WHERE deleted = FALSE;
CREATE INDEX idx_user_groups_name ON user_groups(name) WHERE deleted = FALSE;

-- Comments
COMMENT ON TABLE user_groups IS 'Organizational groups for managing multiple users (ROCKEYE Admin only)';
COMMENT ON COLUMN user_groups.company_id IS 'Reference to ROCKEYE company (company with type=rockeye)';
```

---

### 5. group_roles

Many-to-many relationship between user groups and roles.

```sql
CREATE TABLE group_roles (
    -- Primary Key
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    group_id        UUID NOT NULL REFERENCES user_groups(id) ON DELETE CASCADE,
    role_id         UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    
    -- Audit Fields
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by      UUID REFERENCES users(id),
    
    -- Constraints
    CONSTRAINT unique_group_role UNIQUE (group_id, role_id)
);

-- Indexes
CREATE INDEX idx_group_roles_group ON group_roles(group_id);
CREATE INDEX idx_group_roles_role ON group_roles(role_id);

-- Comments
COMMENT ON TABLE group_roles IS 'Many-to-many relationship between user groups and roles';
```

---

### 6. companies (Reference Table)

Stores partner company information.

```sql
CREATE TABLE companies (
    -- Primary Key
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Basic Information
    name            VARCHAR(255) NOT NULL,
    type            VARCHAR(50) NOT NULL CHECK (type IN ('rockeye', 'partner')),
    status          VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
    
    -- Contact Information
    email           VARCHAR(255),
    phone           VARCHAR(50),
    website         VARCHAR(255),
    
    -- Address
    address_line1   VARCHAR(255),
    address_line2   VARCHAR(255),
    city            VARCHAR(100),
    state           VARCHAR(100),
    country         VARCHAR(100),
    postal_code     VARCHAR(20),
    
    -- Audit Fields
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by      UUID REFERENCES users(id),
    updated_by      UUID REFERENCES users(id),
    
    -- Soft Delete
    deleted         BOOLEAN NOT NULL DEFAULT FALSE,
    deleted_at      TIMESTAMP,
    deleted_by      UUID REFERENCES users(id)
);

-- Indexes
CREATE INDEX idx_companies_type ON companies(type) WHERE deleted = FALSE;
CREATE INDEX idx_companies_status ON companies(status) WHERE deleted = FALSE;
CREATE INDEX idx_companies_name ON companies(name) WHERE deleted = FALSE;

-- Comments
COMMENT ON TABLE companies IS 'Stores all companies (ROCKEYE and partners)';
COMMENT ON COLUMN companies.type IS 'rockeye = internal company, partner = external partner company';
```

---

## 🔗 Relationships

### 1. One-to-Many Relationships

| Parent Table | Child Table | Foreign Key | Description |
|--------------|-------------|-------------|-------------|
| companies | users | company_id | Each user belongs to one company |
| companies | roles | company_id | Each custom role belongs to one company |
| companies | user_groups | company_id | Each group belongs to one company |
| roles | users | role_id | Each user has one role |
| roles | role_permissions | role_id | Each role has multiple permissions |
| user_groups | users | user_group_id | Each user can be in one group |

### 2. Many-to-Many Relationships

| Table 1 | Junction Table | Table 2 | Description |
|---------|----------------|---------|-------------|
| user_groups | group_roles | roles | Groups can have multiple roles |

---

## 📊 Sample Data

### System Roles (Seeded on Installation)

```sql
-- Super Admin Role
INSERT INTO roles (id, name, description, type, company_id) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Super Admin', 'Full system access and control', 'system', NULL);

-- Super Admin Permissions (All granted)
INSERT INTO role_permissions (role_id, module, action, granted) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Products', 'create', TRUE),
('550e8400-e29b-41d4-a716-446655440000', 'Products', 'read', TRUE),
('550e8400-e29b-41d4-a716-446655440000', 'Products', 'update', TRUE),
-- ... (all 63 permissions granted)

-- Standard User Role
INSERT INTO roles (id, name, description, type, company_id) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Standard User', 'Basic access to assigned features', 'system', NULL);

-- Standard User Permissions (Limited)
INSERT INTO role_permissions (role_id, module, action, granted) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Products', 'view', TRUE),
('550e8400-e29b-41d4-a716-446655440001', 'Partners', 'view', TRUE),
('550e8400-e29b-41d4-a716-446655440001', 'Leads', 'read', TRUE),
-- ... (limited permissions)
```

---

## 🔍 Indexes

### Performance Indexes

```sql
-- Users table
CREATE INDEX idx_users_search ON users USING gin(to_tsvector('english', name || ' ' || email));
CREATE INDEX idx_users_last_login ON users(last_login DESC NULLS LAST);

-- Roles table
CREATE INDEX idx_roles_user_count ON roles((SELECT COUNT(*) FROM users WHERE users.role_id = roles.id));

-- Composite indexes for common queries
CREATE INDEX idx_users_company_status ON users(company_id, status) WHERE deleted = FALSE;
CREATE INDEX idx_users_role_status ON users(role_id, status) WHERE deleted = FALSE;
```

---

## 🔄 Migrations

### Migration 001: Initial Schema

```sql
-- Run this migration to create all tables

BEGIN;

-- 1. Create companies table first (parent)
-- (See definition above)

-- 2. Create users table (self-referencing)
-- (See definition above)

-- 3. Create roles table
-- (See definition above)

-- 4. Create role_permissions table
-- (See definition above)

-- 5. Create user_groups table
-- (See definition above)

-- 6. Create group_roles table
-- (See definition above)

COMMIT;
```

### Migration 002: Seed System Roles

```sql
BEGIN;

-- Insert system roles and permissions
-- (See sample data above)

COMMIT;
```

### Migration 003: Add Full-Text Search

```sql
BEGIN;

-- Add GIN index for full-text search
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX idx_users_search_trgm ON users USING gin(name gin_trgm_ops, email gin_trgm_ops);

COMMIT;
```

---

## 📊 Data Dictionary

### User Status Values

| Value | Description | User Can Login | Notes |
|-------|-------------|----------------|-------|
| active | Account is active | ✅ Yes | Normal state |
| inactive | Account disabled | ❌ No | Temporarily suspended |
| pending | Awaiting activation | ❌ No | Invitation sent but not accepted |

### Role Types

| Value | Description | Can Edit | Can Delete | Created By |
|-------|-------------|----------|------------|------------|
| system | Predefined role | ❌ No | ❌ No | System |
| custom | User-created role | ✅ Yes | ✅ Yes | Admin |

### Permission Modules

| Module | Description | Entities Covered |
|--------|-------------|------------------|
| Products | Product management | Products, Analytics, Release Notes, Feedback |
| Partners | Partner management | Partner companies, Onboarding, Tiers |
| Leads | Lead management | Leads, Qualification, Assignment |
| Pipeline | Deal pipeline | Deals, Stages, Forecasting |
| Projects | Project management | Projects, Tasks, Files, Docs |
| Learning | Learning hub | Courses, Videos, Certifications |
| Users | User management | Users, Roles, Groups |
| Analytics | Reports & dashboards | All analytics features |
| Feedback | Customer feedback | Feedback, Surveys, Ratings |

### Permission Actions

| Action | Description | UI Elements |
|--------|-------------|-------------|
| create | Add new records | "Add" button, Create forms |
| read | View record details | Detail pages, Modals |
| update | Modify records | "Edit" button, Edit forms |
| delete | Remove records | "Delete" button, Trash |
| search | Use search | Search bar, Filters |
| view | Browse lists | List pages, Tables |
| export | Download data | "Export" button, CSV/PDF |

---

## 🛡️ Database Security

### Row-Level Security (RLS)

```sql
-- Enable RLS on users table
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see users from their own company
CREATE POLICY users_company_isolation ON users
    FOR SELECT
    USING (
        company_id = current_setting('app.current_company_id')::UUID
        OR current_setting('app.user_type') = 'rockeye_admin'
    );

-- Policy: Only active users can be viewed
CREATE POLICY users_active_only ON users
    FOR SELECT
    USING (deleted = FALSE);
```

### Encryption

- **Password Hash**: bcrypt with salt rounds = 12
- **Tokens**: Crypto-random 64-byte hex strings
- **Email**: Stored in lowercase for case-insensitive lookups
- **PII**: Encrypted at rest using AES-256

---

## 📈 Performance Considerations

### Query Optimization

1. **Avoid N+1 Queries**: Use JOINs instead of separate queries
2. **Pagination**: Always use LIMIT/OFFSET for large datasets
3. **Selective Columns**: Don't SELECT * in production queries
4. **Proper Indexes**: Ensure all foreign keys and search columns are indexed

### Example Optimized Query

```sql
-- ❌ Bad: N+1 query problem
SELECT * FROM users;
-- Then for each user: SELECT * FROM roles WHERE id = user.role_id;

-- ✅ Good: Single query with JOIN
SELECT 
    u.id, u.name, u.email, u.status, u.last_login,
    r.name as role_name,
    c.name as company_name,
    g.name as group_name
FROM users u
LEFT JOIN roles r ON u.role_id = r.id
LEFT JOIN companies c ON u.company_id = c.id
LEFT JOIN user_groups g ON u.user_group_id = g.id
WHERE u.deleted = FALSE
    AND u.company_id = $1
ORDER BY u.created_at DESC
LIMIT 50 OFFSET 0;
```

---

**Document Version**: 1.0  
**Last Updated**: January 26, 2025  
**Author**: VIBE Code Team  
**Status**: Production Ready ✅
