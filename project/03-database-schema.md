# VIBE Code - Database Schema

## Overview

This document defines the database schema for the VIBE Code project management system. The schema supports multi-tenant architecture with role-based access control.

---

## Entity Relationship Diagram

```
┌─────────────┐       ┌──────────────┐       ┌─────────────┐
│  projects   │──────<│ project_team │>──────│    users    │
└─────────────┘       └──────────────┘       └─────────────┘
       │                                             │
       │                                             │
       ├──────────────────────────────┬──────────────┤
       │                              │              │
       ▼                              ▼              ▼
┌─────────────┐              ┌──────────────┐  ┌─────────────┐
│  messages   │              │    todos     │  │  comments   │
└─────────────┘              └──────────────┘  └─────────────┘
       │                              │
       │                              ▼
       │                      ┌──────────────┐
       │                      │   subtasks   │
       │                      └──────────────┘
       │
       ├──────────────┬──────────────┬──────────────┐
       ▼              ▼              ▼              ▼
┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│   events    │ │    files    │ │  documents  │ │    chat     │
└─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘
```

---

## Core Tables

### 1. users

Stores user account information.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  role VARCHAR(50) NOT NULL, -- 'rockeye_admin', 'partner', 'country_head', 'success_manager', 'account_manager', 'execution_team'
  company_id UUID REFERENCES companies(id),
  region VARCHAR(100),
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by UUID REFERENCES users(id),
  updated_by UUID REFERENCES users(id)
);

-- Indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_company ON users(company_id);
CREATE INDEX idx_users_active ON users(is_active);
```

### 2. companies

Stores partner company information.

```sql
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'partner', 'client', 'vendor'
  region VARCHAR(100),
  tier VARCHAR(50), -- 'platinum', 'gold', 'silver', 'bronze'
  status VARCHAR(50) DEFAULT 'active', -- 'active', 'inactive', 'suspended'
  website TEXT,
  industry VARCHAR(100),
  size VARCHAR(50), -- 'small', 'medium', 'large', 'enterprise'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by UUID REFERENCES users(id),
  updated_by UUID REFERENCES users(id)
);

-- Indexes
CREATE INDEX idx_companies_type ON companies(type);
CREATE INDEX idx_companies_region ON companies(region);
CREATE INDEX idx_companies_status ON companies(status);
```

---

## Project Tables

### 3. projects

Core project information.

```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'draft', -- 'draft', 'active', 'on_hold', 'completed', 'archived'
  health VARCHAR(50) DEFAULT 'on_track', -- 'on_track', 'at_risk', 'off_track'
  priority VARCHAR(50) DEFAULT 'medium', -- 'low', 'medium', 'high', 'urgent'
  progress INTEGER DEFAULT 0, -- 0-100
  start_date DATE,
  end_date DATE,
  actual_start_date DATE,
  actual_end_date DATE,
  client_company_id UUID REFERENCES companies(id),
  owner_id UUID REFERENCES users(id),
  category VARCHAR(100), -- 'implementation', 'support', 'training', 'development', etc.
  budget DECIMAL(10, 2),
  is_private BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by UUID REFERENCES users(id),
  updated_by UUID REFERENCES users(id)
);

-- Indexes
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_health ON projects(health);
CREATE INDEX idx_projects_priority ON projects(priority);
CREATE INDEX idx_projects_owner ON projects(owner_id);
CREATE INDEX idx_projects_client ON projects(client_company_id);
CREATE INDEX idx_projects_dates ON projects(start_date, end_date);
```

### 4. project_team

Many-to-many relationship between projects and users.

```sql
CREATE TABLE project_team (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(50) NOT NULL, -- 'owner', 'member', 'viewer'
  permissions JSONB, -- Module-level permissions: {"messages": "write", "todos": "read", ...}
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(project_id, user_id)
);

-- Indexes
CREATE INDEX idx_project_team_project ON project_team(project_id);
CREATE INDEX idx_project_team_user ON project_team(user_id);
CREATE INDEX idx_project_team_role ON project_team(role);
```

---

## Message Board Tables

### 5. messages

Project message board posts.

```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(50) DEFAULT 'discussion', -- 'announcement', 'discussion', 'question', 'update'
  is_pinned BOOLEAN DEFAULT false,
  author_id UUID NOT NULL REFERENCES users(id),
  views_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  edited_at TIMESTAMP,
  edited_by UUID REFERENCES users(id)
);

-- Indexes
CREATE INDEX idx_messages_project ON messages(project_id);
CREATE INDEX idx_messages_author ON messages(author_id);
CREATE INDEX idx_messages_category ON messages(category);
CREATE INDEX idx_messages_pinned ON messages(is_pinned);
CREATE INDEX idx_messages_created ON messages(created_at DESC);
```

### 6. comments

Comments on messages, tasks, files, etc.

```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  commentable_type VARCHAR(50) NOT NULL, -- 'message', 'todo', 'file', 'document', 'event'
  commentable_id UUID NOT NULL,
  content TEXT NOT NULL,
  author_id UUID NOT NULL REFERENCES users(id),
  parent_comment_id UUID REFERENCES comments(id), -- For threaded comments
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  edited_at TIMESTAMP,
  deleted_at TIMESTAMP
);

-- Indexes
CREATE INDEX idx_comments_commentable ON comments(commentable_type, commentable_id);
CREATE INDEX idx_comments_author ON comments(author_id);
CREATE INDEX idx_comments_parent ON comments(parent_comment_id);
CREATE INDEX idx_comments_created ON comments(created_at);
```

---

## To-Do Tables

### 7. todo_lists

Grouping of related tasks.

```sql
CREATE TABLE todo_lists (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  position INTEGER, -- For ordering lists
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by UUID REFERENCES users(id)
);

-- Indexes
CREATE INDEX idx_todo_lists_project ON todo_lists(project_id);
CREATE INDEX idx_todo_lists_position ON todo_lists(position);
```

### 8. todos

Individual tasks within lists.

```sql
CREATE TABLE todos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  list_id UUID NOT NULL REFERENCES todo_lists(id) ON DELETE CASCADE,
  parent_todo_id UUID REFERENCES todos(id), -- For subtasks
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'todo', -- 'todo', 'in_progress', 'done', 'blocked'
  priority VARCHAR(50) DEFAULT 'medium', -- 'low', 'medium', 'high', 'urgent'
  assignee_id UUID REFERENCES users(id),
  due_date DATE,
  completed_at TIMESTAMP,
  completed_by UUID REFERENCES users(id),
  position INTEGER, -- For ordering within list
  estimated_hours DECIMAL(5, 2),
  actual_hours DECIMAL(5, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by UUID REFERENCES users(id)
);

-- Indexes
CREATE INDEX idx_todos_list ON todos(list_id);
CREATE INDEX idx_todos_parent ON todos(parent_todo_id);
CREATE INDEX idx_todos_status ON todos(status);
CREATE INDEX idx_todos_assignee ON todos(assignee_id);
CREATE INDEX idx_todos_due_date ON todos(due_date);
CREATE INDEX idx_todos_position ON todos(position);
```

---

## Schedule Tables

### 9. events

Calendar events and milestones.

```sql
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(50) DEFAULT 'meeting', -- 'meeting', 'milestone', 'deadline', 'review', 'other'
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP NOT NULL,
  all_day BOOLEAN DEFAULT false,
  location TEXT,
  is_milestone BOOLEAN DEFAULT false,
  milestone_status VARCHAR(50), -- 'pending', 'completed', 'missed'
  color VARCHAR(20), -- For calendar display
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by UUID REFERENCES users(id)
);

-- Indexes
CREATE INDEX idx_events_project ON events(project_id);
CREATE INDEX idx_events_type ON events(type);
CREATE INDEX idx_events_dates ON events(start_date, end_date);
CREATE INDEX idx_events_milestone ON events(is_milestone);
```

### 10. event_attendees

Event participants.

```sql
CREATE TABLE event_attendees (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'accepted', 'declined', 'tentative'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(event_id, user_id)
);

-- Indexes
CREATE INDEX idx_event_attendees_event ON event_attendees(event_id);
CREATE INDEX idx_event_attendees_user ON event_attendees(user_id);
CREATE INDEX idx_event_attendees_status ON event_attendees(status);
```

---

## File Management Tables

### 11. files

Project file storage.

```sql
CREATE TABLE files (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  folder_id UUID REFERENCES folders(id),
  name VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  file_type VARCHAR(50), -- 'pdf', 'image', 'document', 'spreadsheet', 'archive', 'other'
  mime_type VARCHAR(100),
  size_bytes BIGINT,
  storage_path TEXT NOT NULL, -- S3/cloud storage path
  version INTEGER DEFAULT 1,
  parent_file_id UUID REFERENCES files(id), -- For version history
  download_count INTEGER DEFAULT 0,
  uploaded_by UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_files_project ON files(project_id);
CREATE INDEX idx_files_folder ON files(folder_id);
CREATE INDEX idx_files_type ON files(file_type);
CREATE INDEX idx_files_uploader ON files(uploaded_by);
CREATE INDEX idx_files_version ON files(parent_file_id, version);
```

### 12. folders

File organization structure.

```sql
CREATE TABLE folders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  parent_folder_id UUID REFERENCES folders(id),
  name VARCHAR(255) NOT NULL,
  path TEXT, -- Full folder path for quick lookup
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by UUID REFERENCES users(id)
);

-- Indexes
CREATE INDEX idx_folders_project ON folders(project_id);
CREATE INDEX idx_folders_parent ON folders(parent_folder_id);
CREATE INDEX idx_folders_path ON folders(path);
```

### 13. file_tags

Tagging system for files.

```sql
CREATE TABLE file_tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  file_id UUID NOT NULL REFERENCES files(id) ON DELETE CASCADE,
  tag VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by UUID REFERENCES users(id),
  UNIQUE(file_id, tag)
);

-- Indexes
CREATE INDEX idx_file_tags_file ON file_tags(file_id);
CREATE INDEX idx_file_tags_tag ON file_tags(tag);
```

---

## Document Tables

### 14. documents

Rich-text documentation pages.

```sql
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  content TEXT, -- Rich text/HTML/Markdown
  category VARCHAR(50) DEFAULT 'documentation', -- 'documentation', 'specification', 'meeting_notes', 'wiki', 'other'
  version INTEGER DEFAULT 1,
  parent_document_id UUID REFERENCES documents(id), -- For version history
  is_published BOOLEAN DEFAULT true,
  author_id UUID NOT NULL REFERENCES users(id),
  views_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  published_at TIMESTAMP
);

-- Indexes
CREATE INDEX idx_documents_project ON documents(project_id);
CREATE INDEX idx_documents_category ON documents(category);
CREATE INDEX idx_documents_author ON documents(author_id);
CREATE INDEX idx_documents_version ON documents(parent_document_id, version);
CREATE INDEX idx_documents_published ON documents(is_published);
```

### 15. document_collaborators

Real-time document editing tracking.

```sql
CREATE TABLE document_collaborators (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  document_id UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  last_edit_at TIMESTAMP,
  is_editing BOOLEAN DEFAULT false, -- Currently editing
  cursor_position INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(document_id, user_id)
);

-- Indexes
CREATE INDEX idx_doc_collabs_document ON document_collaborators(document_id);
CREATE INDEX idx_doc_collabs_user ON document_collaborators(user_id);
CREATE INDEX idx_doc_collabs_editing ON document_collaborators(is_editing);
```

---

## Chat Tables

### 16. chat_messages

Real-time chat messages.

```sql
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES users(id),
  content TEXT NOT NULL,
  message_type VARCHAR(50) DEFAULT 'text', -- 'text', 'file', 'code', 'system'
  parent_message_id UUID REFERENCES chat_messages(id), -- For threading
  is_edited BOOLEAN DEFAULT false,
  edited_at TIMESTAMP,
  deleted_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_chat_messages_project ON chat_messages(project_id);
CREATE INDEX idx_chat_messages_sender ON chat_messages(sender_id);
CREATE INDEX idx_chat_messages_parent ON chat_messages(parent_message_id);
CREATE INDEX idx_chat_messages_created ON chat_messages(created_at DESC);
```

### 17. chat_reactions

Emoji reactions to chat messages.

```sql
CREATE TABLE chat_reactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  message_id UUID NOT NULL REFERENCES chat_messages(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  emoji VARCHAR(10) NOT NULL, -- '👍', '❤️', '🎉', etc.
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(message_id, user_id, emoji)
);

-- Indexes
CREATE INDEX idx_chat_reactions_message ON chat_reactions(message_id);
CREATE INDEX idx_chat_reactions_user ON chat_reactions(user_id);
```

### 18. chat_read_status

Track which messages users have read.

```sql
CREATE TABLE chat_read_status (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  last_read_message_id UUID REFERENCES chat_messages(id),
  last_read_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(project_id, user_id)
);

-- Indexes
CREATE INDEX idx_chat_read_status_project ON chat_read_status(project_id);
CREATE INDEX idx_chat_read_status_user ON chat_read_status(user_id);
```

---

## Escalation Tables

### 19. escalations

Critical issue tracking.

```sql
CREATE TABLE escalations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id), -- Optional: can be standalone
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  severity VARCHAR(50) DEFAULT 'medium', -- 'low', 'medium', 'high', 'critical'
  category VARCHAR(50) NOT NULL, -- 'technical', 'resource', 'timeline', 'budget', 'scope', 'client'
  status VARCHAR(50) DEFAULT 'open', -- 'open', 'acknowledged', 'in_progress', 'resolved', 'closed', 'cancelled'
  impact TEXT, -- Business impact description
  requested_action TEXT, -- What needs to happen
  assigned_to UUID REFERENCES users(id),
  resolved_at TIMESTAMP,
  resolution_notes TEXT,
  sla_deadline TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by UUID REFERENCES users(id)
);

-- Indexes
CREATE INDEX idx_escalations_project ON escalations(project_id);
CREATE INDEX idx_escalations_severity ON escalations(severity);
CREATE INDEX idx_escalations_status ON escalations(status);
CREATE INDEX idx_escalations_assigned ON escalations(assigned_to);
CREATE INDEX idx_escalations_category ON escalations(category);
CREATE INDEX idx_escalations_sla ON escalations(sla_deadline);
```

### 20. escalation_watchers

Users following escalation progress.

```sql
CREATE TABLE escalation_watchers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  escalation_id UUID NOT NULL REFERENCES escalations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(escalation_id, user_id)
);

-- Indexes
CREATE INDEX idx_escalation_watchers_escalation ON escalation_watchers(escalation_id);
CREATE INDEX idx_escalation_watchers_user ON escalation_watchers(user_id);
```

---

## Activity & Notification Tables

### 21. activity_logs

Audit trail for all actions.

```sql
CREATE TABLE activity_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id),
  user_id UUID NOT NULL REFERENCES users(id),
  action VARCHAR(50) NOT NULL, -- 'created', 'updated', 'deleted', 'completed', etc.
  entity_type VARCHAR(50) NOT NULL, -- 'project', 'message', 'todo', 'file', etc.
  entity_id UUID NOT NULL,
  changes JSONB, -- Before/after values
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_activity_logs_project ON activity_logs(project_id);
CREATE INDEX idx_activity_logs_user ON activity_logs(user_id);
CREATE INDEX idx_activity_logs_entity ON activity_logs(entity_type, entity_id);
CREATE INDEX idx_activity_logs_created ON activity_logs(created_at DESC);
```

### 22. notifications

User notification system.

```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL, -- 'mention', 'assignment', 'comment', 'deadline', 'escalation'
  title VARCHAR(255) NOT NULL,
  message TEXT,
  entity_type VARCHAR(50), -- Related entity type
  entity_id UUID, -- Related entity ID
  project_id UUID REFERENCES projects(id),
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_type ON notifications(type);
CREATE INDEX idx_notifications_read ON notifications(is_read);
CREATE INDEX idx_notifications_entity ON notifications(entity_type, entity_id);
CREATE INDEX idx_notifications_created ON notifications(created_at DESC);
```

---

## Views & Functions

### Project Statistics View

```sql
CREATE VIEW project_statistics AS
SELECT 
  p.id AS project_id,
  p.name AS project_name,
  p.status,
  p.health,
  COUNT(DISTINCT m.id) AS message_count,
  COUNT(DISTINCT t.id) AS todo_count,
  COUNT(DISTINCT CASE WHEN t.status = 'done' THEN t.id END) AS completed_todos,
  COUNT(DISTINCT e.id) AS event_count,
  COUNT(DISTINCT f.id) AS file_count,
  COUNT(DISTINCT d.id) AS document_count,
  COUNT(DISTINCT pt.user_id) AS team_member_count
FROM projects p
LEFT JOIN messages m ON m.project_id = p.id
LEFT JOIN todos t ON t.list_id IN (SELECT id FROM todo_lists WHERE project_id = p.id)
LEFT JOIN events e ON e.project_id = p.id
LEFT JOIN files f ON f.project_id = p.id
LEFT JOIN documents d ON d.project_id = p.id
LEFT JOIN project_team pt ON pt.project_id = p.id
GROUP BY p.id, p.name, p.status, p.health;
```

### Update Project Progress Function

```sql
CREATE OR REPLACE FUNCTION update_project_progress()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE projects
  SET progress = (
    SELECT 
      CASE 
        WHEN COUNT(*) = 0 THEN 0
        ELSE (COUNT(CASE WHEN status = 'done' THEN 1 END) * 100.0 / COUNT(*))::INTEGER
      END
    FROM todos
    WHERE list_id IN (SELECT id FROM todo_lists WHERE project_id = NEW.list_id)
  )
  WHERE id = (SELECT project_id FROM todo_lists WHERE id = NEW.list_id);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_project_progress
AFTER INSERT OR UPDATE OF status ON todos
FOR EACH ROW
EXECUTE FUNCTION update_project_progress();
```

### Check Overdue Tasks Function

```sql
CREATE OR REPLACE FUNCTION check_overdue_tasks()
RETURNS TABLE(
  todo_id UUID,
  title VARCHAR(255),
  due_date DATE,
  assignee_name VARCHAR(200),
  project_name VARCHAR(255)
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    t.id,
    t.title,
    t.due_date,
    CONCAT(u.first_name, ' ', u.last_name) AS assignee_name,
    p.name AS project_name
  FROM todos t
  JOIN todo_lists tl ON t.list_id = tl.id
  JOIN projects p ON tl.project_id = p.id
  LEFT JOIN users u ON t.assignee_id = u.id
  WHERE t.due_date < CURRENT_DATE
    AND t.status != 'done'
    AND p.status = 'active';
END;
$$ LANGUAGE plpgsql;
```

---

## Data Constraints & Rules

### Business Rules

1. **Project Status Transitions**
   - Draft → Active, Archived
   - Active → On Hold, Completed, Archived
   - On Hold → Active, Archived
   - Completed → Archived
   - Archived → Cannot be changed

2. **Task Dependencies**
   - Parent task cannot be marked complete until all subtasks are complete
   - Deleting parent task cascades to all subtasks

3. **File Versioning**
   - Each new version creates new record with incremented version number
   - Original file retained via parent_file_id relationship

4. **Escalation SLA**
   - Low: 7 days
   - Medium: 3 days
   - High: 1 day
   - Critical: 4 hours

### Data Validation

```sql
-- Ensure project dates are logical
ALTER TABLE projects ADD CONSTRAINT check_project_dates 
  CHECK (end_date >= start_date);

-- Ensure todo due dates are not in far past
ALTER TABLE todos ADD CONSTRAINT check_todo_due_date 
  CHECK (due_date >= CURRENT_DATE - INTERVAL '1 year');

-- Ensure file size is reasonable
ALTER TABLE files ADD CONSTRAINT check_file_size 
  CHECK (size_bytes <= 52428800); -- 50MB max

-- Ensure progress is valid percentage
ALTER TABLE projects ADD CONSTRAINT check_progress 
  CHECK (progress >= 0 AND progress <= 100);

-- Ensure event dates are logical
ALTER TABLE events ADD CONSTRAINT check_event_dates 
  CHECK (end_date >= start_date);
```

---

## Indexes Strategy

### Performance Considerations

1. **Composite Indexes** for common queries:
```sql
CREATE INDEX idx_todos_list_status ON todos(list_id, status);
CREATE INDEX idx_files_project_folder ON files(project_id, folder_id);
CREATE INDEX idx_messages_project_created ON messages(project_id, created_at DESC);
```

2. **Partial Indexes** for filtered queries:
```sql
CREATE INDEX idx_active_projects ON projects(status) WHERE status = 'active';
CREATE INDEX idx_overdue_todos ON todos(due_date) WHERE status != 'done' AND due_date < CURRENT_DATE;
CREATE INDEX idx_unread_notifications ON notifications(user_id) WHERE is_read = false;
```

3. **Full-Text Search** indexes:
```sql
CREATE INDEX idx_messages_search ON messages USING gin(to_tsvector('english', title || ' ' || content));
CREATE INDEX idx_documents_search ON documents USING gin(to_tsvector('english', title || ' ' || content));
CREATE INDEX idx_todos_search ON todos USING gin(to_tsvector('english', title || ' ' || COALESCE(description, '')));
```

---

## Backup & Maintenance

### Backup Strategy

1. **Full Backup**: Daily at 2 AM UTC
2. **Incremental Backup**: Every 6 hours
3. **Retention**: 30 days for daily, 7 days for incremental
4. **Point-in-time Recovery**: Enabled with WAL archiving

### Maintenance Tasks

```sql
-- Vacuum and analyze weekly
VACUUM ANALYZE;

-- Reindex monthly
REINDEX DATABASE vibedb;

-- Archive old data quarterly
INSERT INTO archived_projects SELECT * FROM projects WHERE status = 'archived' AND updated_at < CURRENT_DATE - INTERVAL '2 years';
DELETE FROM projects WHERE status = 'archived' AND updated_at < CURRENT_DATE - INTERVAL '2 years';
```

---

## Migration Script Template

```sql
-- Migration: Add custom fields to projects
-- Version: 1.0.0
-- Date: 2026-01-20

BEGIN;

-- Add new columns
ALTER TABLE projects 
  ADD COLUMN custom_fields JSONB DEFAULT '{}',
  ADD COLUMN template_id UUID REFERENCES project_templates(id);

-- Create index
CREATE INDEX idx_projects_custom_fields ON projects USING gin(custom_fields);

-- Migrate existing data if needed
UPDATE projects SET custom_fields = '{}' WHERE custom_fields IS NULL;

COMMIT;

-- Rollback script
-- ALTER TABLE projects DROP COLUMN custom_fields, DROP COLUMN template_id;
-- DROP INDEX IF EXISTS idx_projects_custom_fields;
```

---

**Document Version**: 1.0  
**Last Updated**: January 2026  
**Database Version**: PostgreSQL 14+  
**Maintained By**: ROCKEYE Data Team
