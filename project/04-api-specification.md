# VIBE Code - API Specification

## Overview

RESTful API specification for the VIBE Code project management system. All endpoints require authentication via JWT token.

**Base URL**: `https://api.rockeye.com/v1`  
**Authentication**: Bearer Token  
**Content-Type**: `application/json`

---

## Table of Contents

1. [Authentication](#authentication)
2. [Projects](#projects)
3. [Message Board](#message-board)
4. [To-Dos](#to-dos)
5. [Schedule](#schedule)
6. [Files](#files)
7. [Documents](#documents)
8. [Chat](#chat)
9. [Escalations](#escalations)
10. [Common Patterns](#common-patterns)

---

## Authentication

### POST /auth/login

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "rockeye_admin",
    "company": {
      "id": "uuid",
      "name": "ROCKEYE"
    }
  },
  "expiresIn": 3600
}
```

### POST /auth/refresh

Refresh expired JWT token.

**Request Headers:**
```
Authorization: Bearer {expired_token}
```

**Response (200 OK):**
```json
{
  "token": "new_jwt_token",
  "expiresIn": 3600
}
```

### POST /auth/logout

Invalidate current token.

**Request Headers:**
```
Authorization: Bearer {token}
```

**Response (204 No Content)**

---

## Projects

### GET /projects

List all projects accessible to the current user.

**Query Parameters:**
- `status` (optional): Filter by status (draft, active, on_hold, completed, archived)
- `health` (optional): Filter by health (on_track, at_risk, off_track)
- `priority` (optional): Filter by priority (low, medium, high, urgent)
- `owner_id` (optional): Filter by owner
- `search` (optional): Search in name and description
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20, max: 100)

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Q1 Implementation",
      "description": "Enterprise implementation project",
      "status": "active",
      "health": "on_track",
      "priority": "high",
      "progress": 45,
      "startDate": "2026-01-01",
      "endDate": "2026-03-31",
      "owner": {
        "id": "uuid",
        "name": "John Doe",
        "email": "john@rockeye.com"
      },
      "client": {
        "id": "uuid",
        "name": "TechCorp Solutions",
        "region": "North America"
      },
      "teamCount": 5,
      "stats": {
        "messages": 42,
        "todos": 87,
        "todosCompleted": 39,
        "events": 12,
        "files": 24,
        "documents": 8
      },
      "createdAt": "2026-01-01T00:00:00Z",
      "updatedAt": "2026-01-20T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "totalPages": 3
  }
}
```

### GET /projects/:id

Get detailed information about a specific project.

**Response (200 OK):**
```json
{
  "id": "uuid",
  "name": "Q1 Implementation",
  "description": "Enterprise implementation project",
  "status": "active",
  "health": "on_track",
  "priority": "high",
  "progress": 45,
  "startDate": "2026-01-01",
  "endDate": "2026-03-31",
  "actualStartDate": "2026-01-05",
  "actualEndDate": null,
  "budget": 50000.00,
  "isPrivate": false,
  "category": "implementation",
  "owner": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@rockeye.com",
    "role": "success_manager"
  },
  "client": {
    "id": "uuid",
    "name": "TechCorp Solutions",
    "region": "North America",
    "tier": "platinum"
  },
  "team": [
    {
      "id": "uuid",
      "user": {
        "id": "uuid",
        "name": "Jane Smith",
        "email": "jane@rockeye.com",
        "role": "execution_team"
      },
      "projectRole": "member",
      "permissions": {
        "messages": "write",
        "todos": "write",
        "schedule": "write",
        "files": "write",
        "documents": "write",
        "chat": "write"
      },
      "joinedAt": "2026-01-01T00:00:00Z"
    }
  ],
  "stats": {
    "messages": 42,
    "todos": 87,
    "todosCompleted": 39,
    "todosPending": 48,
    "events": 12,
    "files": 24,
    "documents": 8,
    "chatMessages": 234
  },
  "createdAt": "2026-01-01T00:00:00Z",
  "updatedAt": "2026-01-20T10:30:00Z",
  "createdBy": {
    "id": "uuid",
    "name": "Admin User"
  }
}
```

### POST /projects

Create a new project.

**Request Body:**
```json
{
  "name": "Q2 Implementation",
  "description": "Second quarter implementation project",
  "status": "draft",
  "health": "on_track",
  "priority": "medium",
  "startDate": "2026-04-01",
  "endDate": "2026-06-30",
  "clientCompanyId": "uuid",
  "ownerId": "uuid",
  "category": "implementation",
  "budget": 75000.00,
  "isPrivate": false,
  "teamMembers": [
    {
      "userId": "uuid",
      "role": "member",
      "permissions": {
        "messages": "write",
        "todos": "write",
        "schedule": "read",
        "files": "write",
        "documents": "read",
        "chat": "write"
      }
    }
  ]
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "name": "Q2 Implementation",
  "message": "Project created successfully",
  "createdAt": "2026-01-20T10:30:00Z"
}
```

### PATCH /projects/:id

Update project details.

**Request Body:**
```json
{
  "name": "Q2 Implementation - Updated",
  "status": "active",
  "health": "at_risk",
  "priority": "high",
  "progress": 25
}
```

**Response (200 OK):**
```json
{
  "id": "uuid",
  "message": "Project updated successfully",
  "updatedAt": "2026-01-20T10:35:00Z"
}
```

### DELETE /projects/:id

Delete a project (admin only).

**Response (204 No Content)**

### POST /projects/:id/team

Add team member to project.

**Request Body:**
```json
{
  "userId": "uuid",
  "role": "member",
  "permissions": {
    "messages": "write",
    "todos": "write",
    "schedule": "write",
    "files": "write",
    "documents": "write",
    "chat": "write"
  }
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "message": "Team member added successfully"
}
```

### DELETE /projects/:id/team/:userId

Remove team member from project.

**Response (204 No Content)**

---

## Message Board

### GET /projects/:projectId/messages

List all messages in a project.

**Query Parameters:**
- `category` (optional): Filter by category (announcement, discussion, question, update)
- `pinned` (optional): Show only pinned messages (true/false)
- `search` (optional): Search in title and content
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Project Kickoff Meeting",
      "content": "Welcome to the project! Here are the key details...",
      "category": "announcement",
      "isPinned": true,
      "author": {
        "id": "uuid",
        "name": "John Doe",
        "role": "success_manager"
      },
      "viewsCount": 24,
      "commentsCount": 5,
      "createdAt": "2026-01-10T09:00:00Z",
      "updatedAt": "2026-01-10T09:00:00Z",
      "editedAt": null
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 42
  }
}
```

### GET /projects/:projectId/messages/:id

Get a specific message with comments.

**Response (200 OK):**
```json
{
  "id": "uuid",
  "title": "Project Kickoff Meeting",
  "content": "Welcome to the project! Here are the key details...",
  "category": "announcement",
  "isPinned": true,
  "author": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@rockeye.com",
    "role": "success_manager"
  },
  "viewsCount": 24,
  "comments": [
    {
      "id": "uuid",
      "content": "Great! Looking forward to working on this.",
      "author": {
        "id": "uuid",
        "name": "Jane Smith"
      },
      "createdAt": "2026-01-10T10:00:00Z",
      "updatedAt": "2026-01-10T10:00:00Z"
    }
  ],
  "createdAt": "2026-01-10T09:00:00Z",
  "updatedAt": "2026-01-10T09:00:00Z"
}
```

### POST /projects/:projectId/messages

Create a new message.

**Request Body:**
```json
{
  "title": "Weekly Status Update",
  "content": "Here's what we accomplished this week...",
  "category": "update",
  "isPinned": false
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "message": "Message created successfully",
  "createdAt": "2026-01-20T10:30:00Z"
}
```

### PATCH /projects/:projectId/messages/:id

Update a message.

**Request Body:**
```json
{
  "title": "Weekly Status Update - Week 3",
  "content": "Updated content...",
  "isPinned": true
}
```

**Response (200 OK):**
```json
{
  "id": "uuid",
  "message": "Message updated successfully",
  "updatedAt": "2026-01-20T10:35:00Z"
}
```

### DELETE /projects/:projectId/messages/:id

Delete a message.

**Response (204 No Content)**

### POST /projects/:projectId/messages/:id/comments

Add a comment to a message.

**Request Body:**
```json
{
  "content": "Thanks for the update!"
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "message": "Comment added successfully",
  "createdAt": "2026-01-20T10:30:00Z"
}
```

---

## To-Dos

### GET /projects/:projectId/todo-lists

List all to-do lists in a project.

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Sprint 1 Tasks",
      "description": "Tasks for first sprint",
      "position": 1,
      "todosCount": 12,
      "completedCount": 5,
      "progress": 42,
      "createdAt": "2026-01-05T00:00:00Z"
    }
  ]
}
```

### POST /projects/:projectId/todo-lists

Create a new to-do list.

**Request Body:**
```json
{
  "name": "Sprint 2 Tasks",
  "description": "Tasks for second sprint",
  "position": 2
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "message": "To-do list created successfully"
}
```

### GET /projects/:projectId/todo-lists/:listId/todos

List all todos in a list.

**Query Parameters:**
- `status` (optional): Filter by status (todo, in_progress, done, blocked)
- `priority` (optional): Filter by priority
- `assigneeId` (optional): Filter by assignee
- `dueDateFrom` (optional): Filter by due date range start
- `dueDateTo` (optional): Filter by due date range end

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Set up development environment",
      "description": "Install and configure all required tools",
      "status": "done",
      "priority": "high",
      "assignee": {
        "id": "uuid",
        "name": "Jane Smith"
      },
      "dueDate": "2026-01-15",
      "completedAt": "2026-01-14T16:30:00Z",
      "completedBy": {
        "id": "uuid",
        "name": "Jane Smith"
      },
      "position": 1,
      "estimatedHours": 4.0,
      "actualHours": 3.5,
      "subtasksCount": 3,
      "subtasksCompleted": 3,
      "commentsCount": 2,
      "createdAt": "2026-01-10T09:00:00Z"
    }
  ]
}
```

### POST /projects/:projectId/todo-lists/:listId/todos

Create a new todo.

**Request Body:**
```json
{
  "title": "Configure database",
  "description": "Set up PostgreSQL and run migrations",
  "status": "todo",
  "priority": "high",
  "assigneeId": "uuid",
  "dueDate": "2026-01-25",
  "estimatedHours": 6.0
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "message": "Todo created successfully"
}
```

### PATCH /projects/:projectId/todo-lists/:listId/todos/:id

Update a todo.

**Request Body:**
```json
{
  "status": "in_progress",
  "actualHours": 2.5
}
```

**Response (200 OK):**
```json
{
  "id": "uuid",
  "message": "Todo updated successfully"
}
```

### POST /projects/:projectId/todos/:todoId/subtasks

Create a subtask.

**Request Body:**
```json
{
  "title": "Install PostgreSQL",
  "assigneeId": "uuid",
  "dueDate": "2026-01-24"
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "message": "Subtask created successfully"
}
```

---

## Schedule

### GET /projects/:projectId/events

List all events in a project.

**Query Parameters:**
- `type` (optional): Filter by type (meeting, milestone, deadline, review, other)
- `startDate` (optional): Filter by date range start
- `endDate` (optional): Filter by date range end
- `isMilestone` (optional): Show only milestones (true/false)

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Sprint Planning Meeting",
      "description": "Plan tasks for next sprint",
      "type": "meeting",
      "startDate": "2026-01-22T10:00:00Z",
      "endDate": "2026-01-22T11:30:00Z",
      "allDay": false,
      "location": "Zoom: https://zoom.us/j/123456789",
      "isMilestone": false,
      "color": "#3B82F6",
      "attendees": [
        {
          "id": "uuid",
          "user": {
            "id": "uuid",
            "name": "John Doe"
          },
          "status": "accepted"
        }
      ],
      "attendeesCount": 5,
      "createdAt": "2026-01-15T09:00:00Z"
    }
  ]
}
```

### POST /projects/:projectId/events

Create a new event.

**Request Body:**
```json
{
  "title": "Design Review",
  "description": "Review UI/UX designs",
  "type": "review",
  "startDate": "2026-01-25T14:00:00Z",
  "endDate": "2026-01-25T15:00:00Z",
  "allDay": false,
  "location": "Conference Room A",
  "isMilestone": false,
  "color": "#8B5CF6",
  "attendeeIds": ["uuid1", "uuid2", "uuid3"]
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "message": "Event created successfully"
}
```

### PATCH /projects/:projectId/events/:id

Update an event.

**Request Body:**
```json
{
  "startDate": "2026-01-25T15:00:00Z",
  "endDate": "2026-01-25T16:00:00Z"
}
```

**Response (200 OK):**
```json
{
  "id": "uuid",
  "message": "Event updated successfully"
}
```

### POST /projects/:projectId/events/:id/rsvp

RSVP to an event.

**Request Body:**
```json
{
  "status": "accepted"
}
```

**Response (200 OK):**
```json
{
  "message": "RSVP updated successfully"
}
```

---

## Files

### GET /projects/:projectId/files

List all files in a project.

**Query Parameters:**
- `folderId` (optional): Filter by folder
- `fileType` (optional): Filter by type (pdf, image, document, spreadsheet, archive, other)
- `search` (optional): Search in file names
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "requirements.pdf",
      "originalName": "Project Requirements v2.pdf",
      "fileType": "pdf",
      "mimeType": "application/pdf",
      "sizeBytes": 1048576,
      "sizeMb": 1.0,
      "version": 2,
      "downloadCount": 15,
      "folder": {
        "id": "uuid",
        "name": "Documentation",
        "path": "/Documentation"
      },
      "tags": ["requirements", "specs"],
      "uploadedBy": {
        "id": "uuid",
        "name": "John Doe"
      },
      "createdAt": "2026-01-15T09:00:00Z",
      "updatedAt": "2026-01-18T14:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 24
  }
}
```

### POST /projects/:projectId/files

Upload a new file.

**Request (multipart/form-data):**
```
file: [binary]
folderId: "uuid" (optional)
tags: ["tag1", "tag2"] (optional)
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "name": "document.pdf",
  "sizeBytes": 524288,
  "message": "File uploaded successfully"
}
```

### GET /projects/:projectId/files/:id/download

Download a file.

**Response (200 OK):**
```
Content-Type: application/pdf
Content-Disposition: attachment; filename="document.pdf"
[binary content]
```

### DELETE /projects/:projectId/files/:id

Delete a file.

**Response (204 No Content)**

### POST /projects/:projectId/folders

Create a new folder.

**Request Body:**
```json
{
  "name": "Designs",
  "parentFolderId": "uuid" // optional
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "name": "Designs",
  "path": "/Documentation/Designs",
  "message": "Folder created successfully"
}
```

---

## Documents

### GET /projects/:projectId/documents

List all documents in a project.

**Query Parameters:**
- `category` (optional): Filter by category
- `search` (optional): Full-text search
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Technical Specification",
      "category": "specification",
      "version": 3,
      "isPublished": true,
      "author": {
        "id": "uuid",
        "name": "John Doe"
      },
      "viewsCount": 42,
      "collaboratorsCount": 3,
      "createdAt": "2026-01-10T09:00:00Z",
      "updatedAt": "2026-01-18T15:30:00Z",
      "publishedAt": "2026-01-10T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 8
  }
}
```

### GET /projects/:projectId/documents/:id

Get a specific document.

**Response (200 OK):**
```json
{
  "id": "uuid",
  "title": "Technical Specification",
  "content": "<h1>System Architecture</h1><p>...</p>",
  "category": "specification",
  "version": 3,
  "isPublished": true,
  "author": {
    "id": "uuid",
    "name": "John Doe"
  },
  "collaborators": [
    {
      "id": "uuid",
      "user": {
        "id": "uuid",
        "name": "Jane Smith"
      },
      "lastEditAt": "2026-01-18T14:30:00Z",
      "isEditing": false
    }
  ],
  "viewsCount": 42,
  "versionHistory": [
    {
      "version": 3,
      "updatedAt": "2026-01-18T15:30:00Z",
      "updatedBy": {
        "id": "uuid",
        "name": "John Doe"
      }
    }
  ],
  "createdAt": "2026-01-10T09:00:00Z",
  "updatedAt": "2026-01-18T15:30:00Z"
}
```

### POST /projects/:projectId/documents

Create a new document.

**Request Body:**
```json
{
  "title": "Meeting Notes - Week 3",
  "content": "<h1>Meeting Notes</h1><p>...</p>",
  "category": "meeting_notes",
  "isPublished": true
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "message": "Document created successfully"
}
```

### PATCH /projects/:projectId/documents/:id

Update a document.

**Request Body:**
```json
{
  "title": "Meeting Notes - Week 3 (Updated)",
  "content": "<h1>Updated Meeting Notes</h1><p>...</p>"
}
```

**Response (200 OK):**
```json
{
  "id": "uuid",
  "version": 4,
  "message": "Document updated successfully"
}
```

### GET /projects/:projectId/documents/:id/export

Export document to various formats.

**Query Parameters:**
- `format`: pdf, markdown, html, docx

**Response (200 OK):**
```
Content-Type: application/pdf
Content-Disposition: attachment; filename="document.pdf"
[binary content]
```

---

## Chat

### GET /projects/:projectId/chat/messages

List chat messages in a project.

**Query Parameters:**
- `before` (optional): Get messages before this timestamp
- `after` (optional): Get messages after this timestamp
- `limit` (optional): Number of messages (default: 50)

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "uuid",
      "content": "Hey team, just pushed the latest changes!",
      "messageType": "text",
      "sender": {
        "id": "uuid",
        "name": "Jane Smith",
        "role": "execution_team"
      },
      "reactions": [
        {
          "emoji": "👍",
          "count": 3,
          "users": [
            {"id": "uuid", "name": "John Doe"}
          ]
        }
      ],
      "parentMessage": null,
      "isEdited": false,
      "createdAt": "2026-01-20T10:30:00Z"
    }
  ],
  "hasMore": true,
  "oldestMessageId": "uuid",
  "newestMessageId": "uuid"
}
```

### POST /projects/:projectId/chat/messages

Send a chat message.

**Request Body:**
```json
{
  "content": "Great work everyone!",
  "messageType": "text",
  "parentMessageId": "uuid" // optional for threading
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "message": "Message sent successfully",
  "createdAt": "2026-01-20T10:31:00Z"
}
```

### PATCH /projects/:projectId/chat/messages/:id

Edit a chat message.

**Request Body:**
```json
{
  "content": "Great work everyone! 🎉"
}
```

**Response (200 OK):**
```json
{
  "id": "uuid",
  "message": "Message updated successfully"
}
```

### DELETE /projects/:projectId/chat/messages/:id

Delete a chat message.

**Response (204 No Content)**

### POST /projects/:projectId/chat/messages/:id/reactions

Add a reaction to a message.

**Request Body:**
```json
{
  "emoji": "👍"
}
```

**Response (201 Created):**
```json
{
  "message": "Reaction added successfully"
}
```

### POST /projects/:projectId/chat/read

Mark messages as read.

**Request Body:**
```json
{
  "lastReadMessageId": "uuid"
}
```

**Response (200 OK):**
```json
{
  "message": "Read status updated"
}
```

---

## Escalations

### GET /escalations

List all escalations.

**Query Parameters:**
- `projectId` (optional): Filter by project
- `severity` (optional): Filter by severity
- `status` (optional): Filter by status
- `assignedTo` (optional): Filter by assignee
- `category` (optional): Filter by category
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Critical Performance Issue",
      "description": "System response time degraded significantly",
      "severity": "critical",
      "category": "technical",
      "status": "in_progress",
      "impact": "Users experiencing 5+ second page load times",
      "requestedAction": "Immediate performance optimization required",
      "project": {
        "id": "uuid",
        "name": "Q1 Implementation"
      },
      "assignedTo": {
        "id": "uuid",
        "name": "Tech Lead"
      },
      "watchers": [
        {"id": "uuid", "name": "Manager"}
      ],
      "slaDeadline": "2026-01-20T14:30:00Z",
      "createdAt": "2026-01-20T10:30:00Z",
      "createdBy": {
        "id": "uuid",
        "name": "Jane Smith"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 5
  }
}
```

### POST /escalations

Create a new escalation.

**Request Body:**
```json
{
  "projectId": "uuid", // optional
  "title": "Resource Constraint",
  "description": "Need additional developers for upcoming sprint",
  "severity": "high",
  "category": "resource",
  "impact": "Risk of missing sprint deadline",
  "requestedAction": "Assign 2 additional developers",
  "assignedTo": "uuid"
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "slaDeadline": "2026-01-21T10:30:00Z",
  "message": "Escalation created successfully"
}
```

### PATCH /escalations/:id

Update escalation.

**Request Body:**
```json
{
  "status": "resolved",
  "resolutionNotes": "Added 2 developers from Team B"
}
```

**Response (200 OK):**
```json
{
  "id": "uuid",
  "message": "Escalation updated successfully"
}
```

### POST /escalations/:id/watchers

Add watcher to escalation.

**Request Body:**
```json
{
  "userId": "uuid"
}
```

**Response (201 Created):**
```json
{
  "message": "Watcher added successfully"
}
```

---

## Common Patterns

### Error Responses

**400 Bad Request:**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request data",
    "details": {
      "name": ["Name is required"],
      "email": ["Invalid email format"]
    }
  }
}
```

**401 Unauthorized:**
```json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authentication required"
  }
}
```

**403 Forbidden:**
```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "Insufficient permissions"
  }
}
```

**404 Not Found:**
```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Resource not found"
  }
}
```

**429 Too Many Requests:**
```json
{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Please try again later.",
    "retryAfter": 60
  }
}
```

**500 Internal Server Error:**
```json
{
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "An unexpected error occurred"
  }
}
```

### Pagination

All list endpoints support pagination:

**Request:**
```
GET /projects?page=2&limit=20
```

**Response:**
```json
{
  "data": [...],
  "pagination": {
    "page": 2,
    "limit": 20,
    "total": 100,
    "totalPages": 5,
    "hasNext": true,
    "hasPrev": true
  }
}
```

### Filtering & Sorting

**Filter by multiple values:**
```
GET /projects?status=active,on_hold
```

**Sort:**
```
GET /projects?sort=-createdAt,name
```
(- prefix for descending order)

### Search

**Full-text search:**
```
GET /projects?search=implementation
```

### Rate Limiting

- **Rate Limit**: 1000 requests per hour per user
- **Headers**:
  - `X-RateLimit-Limit: 1000`
  - `X-RateLimit-Remaining: 999`
  - `X-RateLimit-Reset: 1706097600`

### Webhooks

Subscribe to events:

**POST /webhooks**
```json
{
  "url": "https://your-app.com/webhook",
  "events": ["project.created", "todo.completed", "escalation.created"],
  "secret": "your_webhook_secret"
}
```

**Webhook Payload:**
```json
{
  "event": "project.created",
  "timestamp": "2026-01-20T10:30:00Z",
  "data": {
    "id": "uuid",
    "name": "New Project"
  }
}
```

### WebSocket for Real-time Updates

**Connect:**
```javascript
const ws = new WebSocket('wss://api.rockeye.com/v1/ws?token=jwt_token');
```

**Subscribe to project:**
```json
{
  "action": "subscribe",
  "channel": "project:uuid"
}
```

**Receive updates:**
```json
{
  "channel": "project:uuid",
  "event": "message.created",
  "data": {...}
}
```

---

**API Version**: 1.0  
**Last Updated**: January 2026  
**Maintained By**: ROCKEYE API Team
