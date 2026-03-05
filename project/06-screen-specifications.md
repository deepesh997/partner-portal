# VIBE Code - Screen Specifications

## Overview

Detailed screen-by-screen breakdown of all UI components and functionality in the VIBE Code project management system.

---

## Table of Contents

1. [Project Dashboard](#project-dashboard)
2. [Project Overview](#project-overview)
3. [Message Board](#message-board)
4. [To-Dos](#to-dos)
5. [Schedule](#schedule)
6. [Files](#files)
7. [Documents](#documents)
8. [Chat](#chat)
9. [Escalations](#escalations)

---

## Project Dashboard

**Route:** `/projects`  
**Access:** All authenticated users

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ [Hamburger] ROCKEYE Logo    [Settings] [Theme] [Avatar] │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Projects                                     [+ New]   │
│  Manage and track all project activities               │
│                                                          │
│  [Search...] [Status ▼] [Health ▼] [Priority ▼]       │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │ Q1 Implementation                      [⋮]       │  │
│  │ ● On Track  ● High  ● Active                     │  │
│  │ Progress: ████████░░░░░░░░ 45%                   │  │
│  │ TechCorp Solutions • North America               │  │
│  │ 💬 42  ✓ 87  📅 12  📁 24  📄 8                 │  │
│  │ [JS] [MD] [AK] +2                                │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  [More projects...]                                     │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Components

**Header Section:**
- Page title: "Projects"
- Description text
- Action button: "+ New Project" (admin only)

**Filter Bar:**
- Search input with icon
- Status dropdown filter
- Health dropdown filter
- Priority dropdown filter

**Project Cards:**
- Project name (heading)
- Status badges (Health, Priority, Status)
- Progress bar with percentage
- Client company and region (admin only)
- Stats row (messages, todos, events, files, documents)
- Team member avatars (first 3 + count)
- More options menu (⋮)

### Interactions

**Project Card Click:**
- Navigate to Project Overview screen

**Filter Changes:**
- Real-time filtering of project list
- URL parameters updated

**New Project Button:**
- Opens "Create Project" modal
- Form with all project fields
- Validation on submit

**More Options Menu:**
- Edit Project
- Archive Project
- Delete Project (admin only)

---

## Project Overview

**Route:** `/projects/:id`  
**Access:** Project team members

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ Projects > Q1 Implementation                            │
├─────────────────────────────────────────────────────────┤
│ Q1 Implementation          [Edit] [Delete] [Settings]   │
│ ● On Track  ● High  ● Active                            │
│ Enterprise implementation project                        │
│                                                          │
│ Progress: ████████░░░░░░░░ 45%                          │
│ 01/01/26 - 03/31/26 │ TechCorp Solutions                │
│                                                          │
│ Team: [JS] [MD] [AK] [LE] [PW]                         │
│                                                          │
│ [Messages] [To-Dos] [Schedule] [Files] [Docs] [Chat]   │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [Module Content Area]                                  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Components

**Project Header:**
- Breadcrumb navigation
- Project name with edit icon
- Status badges
- Description
- Progress bar
- Date range and client info
- Team member avatars

**Action Buttons:**
- Edit Project
- Delete Project (admin only)
- Settings (permissions, integrations)

**Module Tabs:**
- Messages (with count)
- To-Dos (with count)
- Schedule (with count)
- Files (with count)
- Documents (with count)
- Chat (with unread indicator)

**Content Area:**
- Dynamic based on selected tab
- Each module has its own layout

### Interactions

**Tab Selection:**
- Switches active module
- URL updated with tab parameter
- Content area re-renders

**Edit Project:**
- Opens edit modal
- Pre-filled with current values
- Updates on save

**Settings:**
- Opens settings drawer
- Multiple sections (general, team, permissions)

---

## Message Board

**Tab:** Messages  
**Access:** Based on project permissions

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ Messages (42)                             [+ New Message]│
│                                                          │
│ [Search...] [Category ▼] [Sort ▼]                      │
│                                                          │
│ ┌──────────────────────────────────────────────────┐  │
│ │ 📌 Project Kickoff Meeting              [⋮]      │  │
│ │ ● Announcement                                    │  │
│ │ Welcome to the project! Here are the key...      │  │
│ │ [JD] John Doe • 1/10/26 • 👁 24 • 💬 5           │  │
│ └──────────────────────────────────────────────────┘  │
│                                                          │
│ ┌──────────────────────────────────────────────────┐  │
│ │ Weekly Status Update                    [⋮]      │  │
│ │ ● Update                                          │  │
│ │ Here's what we accomplished this week...         │  │
│ │ [JS] Jane Smith • 1/18/26 • 👁 15 • 💬 3         │  │
│ └──────────────────────────────────────────────────┘  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Components

**Header:**
- "Messages" title with count
- "+ New Message" button

**Filter Bar:**
- Search input
- Category filter dropdown
- Sort options (newest, oldest, most viewed)

**Message Cards:**
- Pin indicator (📌) if pinned
- Title
- Category badge
- Preview text (truncated)
- Author avatar and name
- Timestamp
- View count
- Comment count
- More options menu (⋮)

**Message Detail View:**
- Full message content with rich text
- Comments section below
- Comment input box
- Attachments if any

### Interactions

**New Message Button:**
- Opens message creation modal
- Rich text editor
- Category selection
- Pin option (admin)

**Message Card Click:**
- Opens message detail view
- Increments view count
- Loads comments

**Pin/Unpin:**
- Admin only action
- Pinned messages appear first
- Visual indicator added

**Edit Message:**
- Author or admin only
- Opens edit modal
- Shows "edited" indicator after save

**Delete Message:**
- Author or admin only
- Confirmation dialog
- Removes message permanently

**Add Comment:**
- Text input at bottom
- Submit button
- Real-time update

---

## To-Dos

**Tab:** To-Dos  
**Access:** Based on project permissions

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ To-Do Lists                              [+ New List]   │
│                                                          │
│ ┌──────────────────────────────────────────────────┐  │
│ │ Sprint 1 Tasks (12 tasks, 5 done - 42%)  [⋮]    │  │
│ │ ████░░░░░░                                        │  │
│ │                                                    │  │
│ │ [Status ▼] [Priority ▼] [Assignee ▼] [+ Task]   │  │
│ │                                                    │  │
│ │ ☑ Set up development environment        [⋮]      │  │
│ │   ● Done  ● High  [JS] Jane Smith                │  │
│ │   Due: 1/15/26 • 3 subtasks (3 done)             │  │
│ │                                                    │  │
│ │ ☐ Configure database                    [⋮]      │  │
│ │   ● In Progress  ● High  [MD] Mike Davis         │  │
│ │   Due: 1/25/26 • 2h logged of 6h estimated       │  │
│ │                                                    │  │
│ └──────────────────────────────────────────────────┘  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Components

**Header:**
- "To-Do Lists" title
- "+ New List" button

**List Container:**
- List name with task counts and completion %
- Progress bar
- More options menu (⋮)

**Filter Bar (per list):**
- Status filter
- Priority filter
- Assignee filter
- "+ Add Task" button

**Task Items:**
- Checkbox (checked/unchecked)
- Task title
- Status, Priority, Assignee badges
- Due date
- Subtask count (if any)
- Time tracking info
- More options menu (⋮)

**Task Detail Panel:**
- Full description
- Assignee selector
- Due date picker
- Priority selector
- Status selector
- Subtasks list
- Comment thread
- Activity log

### Interactions

**New List:**
- Modal with list name and description
- Creates empty list

**Add Task:**
- Quick add with title only, or
- Full form with all fields

**Check/Uncheck Task:**
- Marks task complete/incomplete
- Updates list progress
- Adds to activity log

**Edit Task:**
- Opens task detail panel
- Inline editing of fields
- Auto-save on blur

**Reorder Tasks:**
- Drag and drop within list
- Updates position

**Add Subtask:**
- From task detail panel
- Nested under parent
- Inherits parent priority

**Filter Tasks:**
- Real-time filtering
- Multiple filters can be combined

---

## Schedule

**Tab:** Schedule  
**Access:** Based on project permissions

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ Schedule                   [Month] [Week] [List] [+ Event]│
│                                                          │
│    January 2026                           [◄] [Today] [►]│
│                                                          │
│  Sun   Mon   Tue   Wed   Thu   Fri   Sat               │
│  ┌───┬───┬───┬───┬───┬───┬───┐                         │
│  │   │   │   │ 1 │ 2 │ 3 │ 4 │                         │
│  ├───┼───┼───┼───┼───┼───┼───┤                         │
│  │ 5 │ 6 │ 7 │ 8 │ 9 │10 │11 │                         │
│  │   │   │   │   │🔵│   │   │  ← Sprint Planning       │
│  ├───┼───┼───┼───┼───┼───┼───┤                         │
│  │12 │13 │14 │15 │16 │17 │18 │                         │
│  │   │   │   │   │   │🟢│   │  ← Design Review         │
│  ├───┼───┼───┼───┼───┼───┼───┤                         │
│  │19 │20 │21 │22 │23 │24 │25 │                         │
│  │   │🔴│   │   │   │   │⭐│  ← Milestone: MVP        │
│  ├───┼───┼───┼───┼───┼───┼───┤                         │
│  │26 │27 │28 │29 │30 │31 │   │                         │
│  └───┴───┴───┴───┴───┴───┴───┘                         │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Components

**Header:**
- "Schedule" title
- View toggle (Month/Week/List)
- "+ New Event" button

**Calendar Navigation:**
- Current month/week display
- Previous/Next arrows
- "Today" button

**Calendar Grid (Month View):**
- 7-column layout
- Date cells with events
- Color-coded event dots
- Milestone indicators (⭐)

**Event List (List View):**
- Chronological list of events
- Event card with details
- Filter by event type

**Event Detail Modal:**
- Event title and type
- Description
- Start/end date and time
- Location
- Attendee list with RSVP status
- Action buttons (Edit, Delete, RSVP)

### Interactions

**New Event:**
- Opens event creation modal
- Form with all event fields
- Attendee multi-select

**Event Click:**
- Opens event detail modal
- Shows full information

**RSVP:**
- Accepted/Declined/Tentative buttons
- Updates attendee status

**Drag Event:**
- Reschedule by dragging to new date
- Updates automatically

**View Toggle:**
- Switches between Month/Week/List views
- Preserves selected date

---

## Files

**Tab:** Files  
**Access:** Based on project permissions

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ Files (24)                     [+ Folder] [+ Upload]    │
│                                                          │
│ [Search...] [Type ▼] [Sort ▼]                          │
│                                                          │
│ 📁 Documentation                                [⋮]     │
│   ├─ 📄 requirements.pdf (1.0 MB)             [↓] [⋮]  │
│   │   v2 • 15 downloads • Uploaded by John Doe         │
│   │   Tags: requirements, specs                        │
│   │                                                      │
│   ├─ 📄 architecture.pdf (2.4 MB)             [↓] [⋮]  │
│   │   v1 • 8 downloads • Uploaded by Jane Smith        │
│   │                                                      │
│   └─ 📁 Designs                                         │
│       ├─ 🖼️ wireframes.png (456 KB)          [↓] [⋮]  │
│       └─ 🖼️ mockups.fig (1.2 MB)             [↓] [⋮]  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Components

**Header:**
- "Files" title with count
- "+ New Folder" button
- "+ Upload Files" button

**Filter Bar:**
- Search input
- File type filter
- Sort options (name, date, size, type)

**Folder Structure:**
- Collapsible folder tree
- Nested folders with indentation
- Folder icons (📁)

**File Items:**
- File type icon (📄, 🖼️, etc.)
- File name
- File size
- Version number
- Download count
- Uploader info
- Tags
- Download button (↓)
- More options menu (⋮)

**File Preview:**
- Modal or side panel
- Preview for supported types (PDF, images)
- Download and share options

### Interactions

**Upload Files:**
- Click button or drag & drop
- Multiple file selection
- Progress indicator
- Success/error notifications

**Create Folder:**
- Modal with folder name
- Optional parent folder selection

**Download File:**
- Single file download
- Multiple selection for batch download

**File Preview:**
- Click file name
- Opens preview modal
- Navigation to next/previous file

**Version Management:**
- Upload new version
- View version history
- Restore previous version

**Organize Files:**
- Drag files into folders
- Rename files/folders
- Delete files/folders

---

## Documents

**Tab:** Documents  
**Access:** Based on project permissions

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ Documents (8)                           [+ New Document] │
│                                                          │
│ [Search...] [Category ▼] [Sort ▼]                      │
│                                                          │
│ ┌──────────────────────────────────────────────────┐  │
│ │ Technical Specification             v3    [⋮]    │  │
│ │ ● Specification                                   │  │
│ │ System architecture and technical details...     │  │
│ │ [JD] John Doe • 1/18/26 • 👁 42 • 👥 3           │  │
│ └──────────────────────────────────────────────────┘  │
│                                                          │
│ ┌──────────────────────────────────────────────────┐  │
│ │ Meeting Notes - Week 3              v1    [⋮]    │  │
│ │ ● Meeting Notes                                   │  │
│ │ Weekly status meeting notes and action items     │  │
│ │ [JS] Jane Smith • 1/17/26 • 👁 18 • 👥 1         │  │
│ └──────────────────────────────────────────────────┘  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Components

**Header:**
- "Documents" title with count
- "+ New Document" button

**Filter Bar:**
- Search input (full-text)
- Category filter
- Sort options

**Document Cards:**
- Document title
- Version number
- Category badge
- Preview text
- Author info
- Last updated date
- View count
- Collaborator count
- More options menu (⋮)

**Document Editor:**
- Full-screen editor mode
- Rich text toolbar
- Auto-save indicator
- Version history sidebar
- Collaborators panel
- Export options

### Interactions

**New Document:**
- Opens editor with empty document
- Title and category selection
- Rich text editing

**Edit Document:**
- Opens document in editor
- Real-time collaboration
- Auto-save every few seconds

**Version History:**
- Opens sidebar with version list
- Preview previous versions
- Restore to selected version

**Collaboration:**
- See who's currently editing
- Cursor positions of other users
- Inline comments and suggestions

**Export Document:**
- PDF, Markdown, HTML, DOCX formats
- Download to device

---

## Chat

**Tab:** Chat  
**Access:** Based on project permissions

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ Team Chat                                [Search] [⋮]   │
│                                                          │
│ ┌──────────────────────────────────────────────────┐  │
│ │ [JS] Jane Smith                     10:30 AM     │  │
│ │ Hey team, just pushed the latest changes! 🚀     │  │
│ │ 👍 3  ❤️ 1                              [Reply]   │  │
│ ├──────────────────────────────────────────────────┤  │
│ │ [MD] Mike Davis                     10:32 AM     │  │
│ │ Great! I'll review them now.                     │  │
│ │                                         [Reply]   │  │
│ ├──────────────────────────────────────────────────┤  │
│ │ [JD] John Doe                       10:45 AM     │  │
│ │ @Jane Smith Can you check the database config?  │  │
│ │ 🖼️ screenshot.png (234 KB)              [↓]      │  │
│ │                                         [Reply]   │  │
│ └──────────────────────────────────────────────────┘  │
│                                                          │
│ [Type a message...] [📎] [🎨] [😊]            [Send]   │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Components

**Header:**
- "Team Chat" title
- Search button
- More options menu (⋮)

**Message List:**
- Scrollable message feed
- Newest messages at bottom
- Auto-scroll on new message

**Message Items:**
- Author avatar and name
- Message content
- Timestamp
- Reactions (emoji with count)
- Reply button
- More options (⋮)

**Threaded Replies:**
- Indented replies under parent
- Thread indicator line
- Collapse/expand thread

**Message Input:**
- Text input area
- Attachment button (📎)
- Format button (🎨)
- Emoji picker (😊)
- Send button

**Attachments:**
- File preview or icon
- File name and size
- Download button

### Interactions

**Send Message:**
- Type and press Enter or click Send
- Real-time delivery
- Typing indicators

**React to Message:**
- Click emoji to add reaction
- Click again to remove
- See who reacted

**Reply to Message:**
- Creates threaded reply
- Notifies original author
- Maintains context

**@Mention:**
- Type @ to see team member list
- Select member to mention
- Sends notification

**Upload Attachment:**
- Click attachment button
- Select file(s)
- Preview before sending

**Search Messages:**
- Opens search overlay
- Filter by sender, date
- Jump to message

---

## Escalations

**Route:** `/escalations`  
**Access:** Based on user role

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ Escalations                         [+ New Escalation]  │
│ Track and resolve critical project issues               │
│                                                          │
│ [Search...] [Severity ▼] [Status ▼] [Category ▼]      │
│                                                          │
│ ┌──────────────────────────────────────────────────┐  │
│ │ Critical Performance Issue          [⋮]          │  │
│ │ ● Critical  ● Technical  ● In Progress           │  │
│ │ System response time degraded significantly      │  │
│ │ Project: Q1 Implementation                       │  │
│ │ Assigned: Tech Lead • SLA: 2h remaining          │  │
│ │ Watchers: [PM] [EM] +2                           │  │
│ │ Created: 1/20/26 10:30 AM by Jane Smith          │  │
│ └──────────────────────────────────────────────────┘  │
│                                                          │
│ ┌──────────────────────────────────────────────────┐  │
│ │ Resource Constraint                 [⋮]          │  │
│ │ ● High  ● Resource  ● Open                       │  │
│ │ Need additional developers for upcoming sprint  │  │
│ │ Project: Mobile App Development                  │  │
│ │ Assigned: Project Manager • SLA: 18h remaining   │  │
│ │ Watchers: [HR] [DM]                              │  │
│ │ Created: 1/19/26 2:00 PM by Mike Davis           │  │
│ └──────────────────────────────────────────────────┘  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Components

**Header:**
- "Escalations" title
- Description
- "+ New Escalation" button

**Filter Bar:**
- Search input
- Severity filter
- Status filter
- Category filter

**Escalation Cards:**
- Title
- Severity, Category, Status badges
- Description preview
- Project link
- Assignee info
- SLA countdown (if applicable)
- Watchers avatars
- Creation info
- More options menu (⋮)

**Escalation Detail:**
- Full description
- Impact statement
- Requested action
- Status timeline
- Comment thread
- Related escalations
- Action buttons (Update Status, Assign, Add Watcher)

### Interactions

**New Escalation:**
- Opens creation modal
- Form with all fields
- Project selection (optional)
- SLA auto-calculated based on severity

**Update Escalation:**
- Change status
- Add resolution notes
- Reassign owner
- Add/remove watchers

**Escalation Detail:**
- Click card to view full details
- Comment thread for updates
- Activity log of all changes

**SLA Tracking:**
- Visual indicator (red = urgent)
- Countdown timer
- Notifications when approaching deadline

---

**Document Version**: 1.0  
**Last Updated**: January 2026  
**Maintained By**: ROCKEYE Product Team
