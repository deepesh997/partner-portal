# VIBE Code - User Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [Project Management](#project-management)
3. [Message Board](#message-board)
4. [To-Dos](#to-dos)
5. [Schedule](#schedule)
6. [Files](#files)
7. [Documents](#documents)
8. [Chat](#chat)
9. [Escalations](#escalations)

---

## Getting Started

### Accessing Projects
1. Click the **hamburger menu** (☰) in the top navigation
2. Select **"Projects"** from the menu
3. View all projects you have access to

### Project Dashboard
The project dashboard displays:
- **Project List** - All projects with status, health, and progress
- **Filters** - Filter by status, health, or search
- **Quick Actions** - Create new project (admin only)

### User Roles & Permissions

| Role | View | Create | Edit | Delete | Manage |
|------|------|--------|------|--------|---------|
| ROCKEYE Admin | ✅ | ✅ | ✅ | ✅ | ✅ |
| Country Head | ✅ | ✅ | ✅ | ✅ | ✅ |
| Success Manager | ✅ | ✅ | ✅ | ❌ | ❌ |
| Account Manager | ✅ | ✅ | ✅ | ❌ | ❌ |
| Execution Team | ✅ | ✅ | ✅ | ❌ | ❌ |
| Partner | ✅ | ❌ | Limited | ❌ | ❌ |

---

## Project Management

### Creating a New Project

1. Click **"+ New Project"** button (admin only)
2. Fill in project details:
   - **Name** - Project title (required)
   - **Description** - Project overview (required)
   - **Status** - Draft, Active, On Hold, Completed, Archived
   - **Health** - On Track, At Risk, Off Track
   - **Priority** - Low, Medium, High, Urgent
   - **Start Date** - Project kickoff date
   - **End Date** - Project deadline
   - **Client** - Associated partner company
   - **Owner** - Project lead
   - **Team Members** - Assigned team
3. Click **"Create Project"**

### Project Overview

The project overview displays:
- **Project Header** - Name, status, health, priority badges
- **Key Metrics** - Progress, completion rate, overdue items
- **Quick Stats** - Messages, tasks, events, files count
- **Team Members** - Avatar list with roles
- **Action Buttons** - Edit, Delete, Settings, More options

### Project Settings

Access project settings to configure:
- **General Information** - Name, description, dates
- **Team Management** - Add/remove members, assign roles
- **Permissions** - Module-level access control
- **Notifications** - Email and in-app alerts
- **Integration** - Link to CRM records (Leads, Deals, etc.)
- **Danger Zone** - Archive or delete project

---

## Message Board

### Purpose
Central hub for team discussions, announcements, and asynchronous communication.

### Creating a Message

1. Navigate to **Message Board** tab
2. Click **"+ New Message"** button
3. Fill in message details:
   - **Title** - Message subject (required)
   - **Category** - Announcement, Discussion, Question, Update
   - **Content** - Rich text editor with formatting
   - **Attachments** - Optional files (up to 10MB each)
   - **Pin Message** - Keep at top of list (admin only)
4. Click **"Post Message"**

### Rich Text Editor Features
- **Formatting** - Bold, italic, underline, strikethrough
- **Lists** - Bulleted and numbered lists
- **Links** - Hyperlinks to external resources
- **Code Blocks** - Formatted code snippets
- **Quotes** - Block quotes for emphasis
- **Mentions** - @mention team members for notifications

### Commenting

1. Click on a message to view details
2. Scroll to **Comments** section
3. Type your comment in the text box
4. Click **"Add Comment"**
5. Edit or delete your own comments using the ⋮ menu

### Message Actions

- **Pin/Unpin** - Keep important messages at top (admin)
- **Edit** - Modify message content (author or admin)
- **Delete** - Remove message (author or admin)
- **Share** - Copy link to message
- **Mark as Read** - Track viewed messages

### Filtering & Search

- **Categories** - Filter by Announcement, Discussion, Question, Update
- **Search** - Find messages by keyword
- **Sort** - By date (newest/oldest), activity, or pinned

---

## To-Dos

### Purpose
Task management system with nested subtasks, assignments, and due dates.

### Creating a To-Do List

1. Navigate to **To-Dos** tab
2. Click **"+ New List"** button
3. Enter list details:
   - **Name** - List title (e.g., "Sprint 1 Tasks")
   - **Description** - Optional list overview
4. Click **"Create List"**

### Adding Tasks

1. Select a to-do list
2. Click **"+ Add Task"** button
3. Fill in task details:
   - **Title** - Task name (required)
   - **Description** - Detailed instructions
   - **Assignee** - Team member responsible
   - **Due Date** - Deadline for completion
   - **Priority** - Low, Medium, High, Urgent
   - **Status** - To Do, In Progress, Done, Blocked
4. Click **"Add Task"**

### Subtasks

1. Click on a parent task
2. Click **"+ Add Subtask"**
3. Enter subtask details (same fields as parent task)
4. Subtasks inherit parent task priority by default
5. Parent task shows completion percentage based on subtasks

### Task Management

**Completing Tasks**
- Click checkbox next to task to mark complete
- Completed tasks show strikethrough text
- Progress bar updates automatically

**Reordering Tasks**
- Drag and drop tasks within a list
- Reorder lists using drag handle

**Bulk Actions**
- Select multiple tasks using checkboxes
- Bulk assign, change status, or delete

**Task Filters**
- **Status** - Show only To Do, In Progress, Done, or Blocked
- **Assignee** - Filter by team member
- **Due Date** - Overdue, Today, This Week, Custom range
- **Priority** - Filter by urgency level

### Task Comments & Activity

Each task includes:
- **Comment Thread** - Discussion about the task
- **Activity Log** - History of changes (assignments, status, etc.)
- **Attachments** - Files related to the task

---

## Schedule

### Purpose
Calendar view for events, milestones, and important dates.

### Creating Events

1. Navigate to **Schedule** tab
2. Click **"+ New Event"** button
3. Fill in event details:
   - **Title** - Event name (required)
   - **Type** - Meeting, Milestone, Deadline, Review, Other
   - **Description** - Event details
   - **Start Date & Time** - When event begins
   - **End Date & Time** - When event ends
   - **Location** - Physical or virtual location
   - **Attendees** - Team members invited
   - **All Day** - Toggle for full-day events
4. Click **"Create Event"**

### Calendar Views

**Month View**
- Overview of all events in a month
- Color-coded by event type
- Click date to create new event

**Week View**
- Detailed weekly schedule
- Time slots for meetings
- Drag events to reschedule

**List View**
- Chronological list of upcoming events
- Easy scanning and filtering
- Export to external calendar

### Milestone Tracking

**Creating Milestones**
1. Create event with type "Milestone"
2. Mark as critical for project timeline
3. Link to related tasks in To-Dos

**Milestone Status**
- ✅ **Completed** - Milestone achieved on time
- ⚠️ **At Risk** - Approaching deadline with incomplete tasks
- ❌ **Missed** - Deadline passed without completion

### Event Reminders

- **Email Notifications** - 24 hours before event
- **In-App Alerts** - At event start time
- **Custom Reminders** - Set personalized notifications

---

## Files

### Purpose
Centralized file storage and version control for project documents.

### Uploading Files

1. Navigate to **Files** tab
2. Click **"+ Upload Files"** button
3. Select files from your computer (or drag & drop)
4. Supported formats:
   - Documents: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX
   - Images: JPG, PNG, GIF, SVG
   - Archives: ZIP, RAR
   - Other: TXT, CSV, JSON, XML
5. Maximum file size: **50MB per file**

### File Organization

**Folders**
1. Click **"+ New Folder"** to create folder
2. Drag files into folders to organize
3. Nested folders supported (up to 5 levels)

**Tags**
- Add tags to files for easy categorization
- Search by tag to find related files
- Suggested tags based on file type

### File Actions

**Preview**
- Click file name to preview (PDF, images, text files)
- Download option available in preview

**Download**
- Single file: Click download icon
- Multiple files: Select files, click "Download Selected"
- Folder: Downloads as ZIP archive

**Share**
- Generate shareable link (admin only)
- Set expiration date and password
- Track download count

**Version History**
- Upload new version of existing file
- View version history and compare changes
- Restore previous version if needed

### File Search

- **Search Bar** - Find files by name or content
- **Filters** - By file type, date uploaded, uploader, size
- **Sort** - By name, date, size, or type

---

## Documents

### Purpose
Collaborative rich-text documentation and wiki pages.

### Creating Documents

1. Navigate to **Documents** tab
2. Click **"+ New Document"** button
3. Fill in document details:
   - **Title** - Document name (required)
   - **Category** - Documentation, Specification, Meeting Notes, Wiki, Other
   - **Content** - Rich text editor
4. Click **"Create Document"**

### Rich Text Editor

**Formatting Options**
- Headings (H1 - H6)
- Text styles (bold, italic, underline)
- Lists (bulleted, numbered, checklist)
- Tables (with borders and alignment)
- Code blocks (with syntax highlighting)
- Images (inline or centered)
- Links (internal and external)
- Block quotes
- Horizontal rules

**Collaboration Features**
- **Real-time Editing** - Multiple users can edit simultaneously
- **Comments** - Add inline comments on specific sections
- **Suggestions** - Propose changes without directly editing
- **Version History** - Track all changes with restore option

### Document Templates

Pre-built templates available:
- Project Charter
- Meeting Notes
- Technical Specification
- User Guide
- Release Notes
- Retrospective

### Document Organization

**Categories**
- Documentation
- Specification
- Meeting Notes
- Wiki
- Other (custom)

**Search & Navigation**
- Full-text search across all documents
- Table of contents (auto-generated from headings)
- Related documents suggestions

### Exporting Documents

Export formats supported:
- PDF (preserves formatting)
- Markdown (for version control)
- HTML (for web publishing)
- DOCX (Microsoft Word)

---

## Chat

### Purpose
Real-time messaging for quick team communication.

### Starting a Chat

**Channel Chat**
1. Navigate to **Chat** tab
2. View project-wide channel
3. Type message in input box
4. Press Enter to send

**Direct Messages**
1. Click team member avatar
2. Select "Send Message"
3. Opens 1-on-1 chat window

### Chat Features

**Message Types**
- Text messages (with emoji support 😊)
- File attachments (images, documents)
- Code snippets (with syntax highlighting)
- @mentions (notify specific team members)
- Reactions (👍, ❤️, 🎉, etc.)

**Threading**
- Reply to specific messages to create thread
- Keeps conversations organized
- Thread participants automatically notified

**Search**
- Search chat history by keyword
- Filter by sender or date range
- Jump to specific message

### Chat Etiquette

**Best Practices**
- Use @mentions sparingly to avoid notification fatigue
- Keep messages concise and clear
- Use threads for detailed discussions
- Mark urgent messages with 🚨 emoji
- Respect working hours and time zones

**When to Use Chat vs. Message Board**
- **Chat**: Quick questions, real-time coordination, informal updates
- **Message Board**: Important announcements, decisions, documentation

---

## Escalations

### Purpose
Two-way escalation workflow for critical issues requiring special attention.

### Creating an Escalation

**From Project**
1. Navigate to project with issue
2. Click **"Escalate Issue"** button
3. Fill in escalation form:
   - **Title** - Brief issue description
   - **Severity** - Low, Medium, High, Critical
   - **Category** - Technical, Resource, Timeline, Budget, Scope, Client
   - **Description** - Detailed problem statement
   - **Impact** - Business impact and urgency
   - **Requested Action** - What needs to happen
   - **Assign To** - Escalation owner
4. Click **"Create Escalation"**

**Standalone Escalation**
1. Navigate to Escalations page (from hamburger menu)
2. Click **"+ New Escalation"**
3. Follow same form as above
4. Link to related project(s) if applicable

### Escalation Workflow

**Status Progression**
1. **Open** - Newly created escalation
2. **Acknowledged** - Escalation owner has seen it
3. **In Progress** - Active work on resolution
4. **Resolved** - Issue fixed, awaiting verification
5. **Closed** - Verified and completed
6. **Cancelled** - No longer relevant

**Escalation Actions**
- **Comment** - Add updates and discussion
- **Assign** - Change escalation owner
- **Update Status** - Move through workflow
- **Add Watchers** - Keep stakeholders informed
- **Link Issues** - Connect related escalations

### Escalation Dashboard

**Views**
- **My Escalations** - Assigned to you
- **Team Escalations** - Your team's escalations
- **All Escalations** - Organization-wide (admin only)

**Filters**
- Severity (Low, Medium, High, Critical)
- Status (Open, In Progress, Resolved, Closed)
- Category (Technical, Resource, Timeline, etc.)
- Date range

**Metrics**
- Average resolution time
- Escalations by severity
- Open vs. closed count
- Escalation trends over time

### Escalation Notifications

**Automatic Notifications**
- Email to escalation owner on creation
- Daily digest of open escalations (admin)
- Reminder if no update after 24 hours
- Notification on status change

**Custom Alerts**
- Critical escalations trigger immediate alert
- Escalate to higher management if unresolved after SLA

---

## Tips & Best Practices

### Project Organization
1. **Clear Naming** - Use descriptive project and task names
2. **Regular Updates** - Keep status and progress current
3. **Documentation** - Document decisions in Message Board or Documents
4. **Task Breakdown** - Break large tasks into manageable subtasks
5. **Due Dates** - Set realistic deadlines and buffer time

### Team Collaboration
1. **Communication** - Use appropriate channel (Chat vs. Message Board)
2. **Responsiveness** - Respond to @mentions within 24 hours
3. **Status Updates** - Update task status regularly
4. **File Organization** - Use folders and tags consistently
5. **Meeting Notes** - Document meetings in Documents module

### Performance Optimization
1. **Archive Completed Projects** - Keeps project list clean
2. **Delete Unused Files** - Free up storage space
3. **Close Old Tasks** - Mark completed tasks as done
4. **Regular Reviews** - Weekly review of project health
5. **Escalate Early** - Don't wait for issues to become critical

---

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| New Project | `Ctrl/Cmd + P` |
| New Message | `Ctrl/Cmd + M` |
| New Task | `Ctrl/Cmd + T` |
| Search | `Ctrl/Cmd + K` |
| Quick Switch | `Ctrl/Cmd + /` |
| Save Changes | `Ctrl/Cmd + S` |
| Cancel Action | `Esc` |

---

## Troubleshooting

### Common Issues

**Issue: Can't create project**
- **Solution**: Verify you have admin/manager role

**Issue: Files not uploading**
- **Solution**: Check file size (<50MB) and internet connection

**Issue: Task not saving**
- **Solution**: Ensure required fields (title, assignee) are filled

**Issue: Not receiving notifications**
- **Solution**: Check notification settings in user preferences

**Issue: Chat messages delayed**
- **Solution**: Refresh browser or check internet connection

### Getting Help

For additional support:
1. Contact your project manager
2. Submit ticket via Communication Hub
3. Email: support@rockeye.com
4. Check documentation: docs.rockeye.com

---

**Document Version**: 1.0  
**Last Updated**: January 2026  
**Maintained By**: ROCKEYE Product Team
