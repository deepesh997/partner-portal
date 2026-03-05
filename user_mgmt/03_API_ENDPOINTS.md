# User Management - API Endpoints

## 📋 Table of Contents
1. [Overview](#overview)
2. [Authentication](#authentication)
3. [Users API](#users-api)
4. [Roles API](#roles-api)
5. [User Groups API](#user-groups-api)
6. [Permissions API](#permissions-api)
7. [Error Handling](#error-handling)
8. [Rate Limiting](#rate-limiting)

---

## 📊 Overview

### Base URL
```
Production: https://api.rockeye.com/v1
Staging:    https://api-staging.rockeye.com/v1
Development: http://localhost:3000/api/v1
```

### API Characteristics
- **Protocol**: RESTful HTTP/HTTPS
- **Format**: JSON
- **Authentication**: JWT Bearer Token
- **Versioning**: URL-based (/v1)
- **Rate Limiting**: 100 requests/minute per user
- **Pagination**: Cursor-based with limit/offset support

---

## 🔐 Authentication

### Headers Required

```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
X-Company-ID: <company_uuid>  (Optional for ROCKEYE admin)
```

### Authentication Flow

```javascript
// 1. Login
POST /auth/login
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

// Response
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "refresh_token_here",
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "user@example.com",
      "role": "Admin",
      "company": "TechCorp Inc."
    },
    "expiresIn": 3600
  }
}
```

---

## 👥 Users API

### 1. List Users

Get paginated list of users with optional filtering.

**Endpoint**: `GET /users`

**Query Parameters**:
```
?page=1                     // Page number (default: 1)
&limit=50                   // Items per page (default: 50, max: 100)
&search=john                // Search in name, email, phone
&role=<role_id>            // Filter by role
&status=active              // Filter by status (active|inactive|pending)
&group=<group_id>          // Filter by user group (ROCKEYE admin only)
&company=<company_id>      // Filter by company (ROCKEYE admin only)
&sort=created_at           // Sort field
&order=desc                 // Sort order (asc|desc)
```

**Request**:
```http
GET /users?page=1&limit=50&search=john&status=active
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "name": "John Doe",
        "email": "john.doe@techcorp.com",
        "phone": "+1-555-0123",
        "company": {
          "id": "company-uuid",
          "name": "TechCorp Inc."
        },
        "role": {
          "id": "role-uuid",
          "name": "Admin"
        },
        "userGroup": {
          "id": "group-uuid",
          "name": "Sales Team"
        },
        "status": "active",
        "lastLogin": "2025-01-26T10:30:00Z",
        "createdAt": "2025-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "total": 150,
      "page": 1,
      "limit": 50,
      "pages": 3,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

---

### 2. Get User by ID

Get detailed information about a specific user.

**Endpoint**: `GET /users/:id`

**Request**:
```http
GET /users/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john.doe@techcorp.com",
    "phone": "+1-555-0123",
    "company": {
      "id": "company-uuid",
      "name": "TechCorp Inc.",
      "type": "partner"
    },
    "role": {
      "id": "role-uuid",
      "name": "Admin",
      "permissions": [
        { "module": "Products", "actions": ["create", "read", "update", "delete"] },
        { "module": "Partners", "actions": ["read", "view"] }
      ]
    },
    "userGroup": {
      "id": "group-uuid",
      "name": "Sales Team",
      "roles": ["Admin", "Sales Manager"]
    },
    "status": "active",
    "lastLogin": "2025-01-26T10:30:00Z",
    "createdAt": "2025-01-01T00:00:00Z",
    "updatedAt": "2025-01-20T15:45:00Z",
    "createdBy": {
      "id": "creator-uuid",
      "name": "System Admin"
    }
  }
}
```

---

### 3. Create User

Create a new user and optionally send invitation email.

**Endpoint**: `POST /users`

**Request**:
```http
POST /users
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane.smith@techcorp.com",
  "phone": "+1-555-0456",
  "roleId": "role-uuid",
  "userGroupId": "group-uuid",  // Optional, ROCKEYE admin only
  "sendInvite": true,           // Send invitation email
  "companyId": "company-uuid"   // Required for ROCKEYE admin
}
```

**Response**:
```json
{
  "success": true,
  "message": "User created successfully. Invitation email sent.",
  "data": {
    "id": "new-user-uuid",
    "name": "Jane Smith",
    "email": "jane.smith@techcorp.com",
    "status": "pending",
    "invitationToken": "secure-token-here",
    "invitationSentAt": "2025-01-26T11:00:00Z",
    "createdAt": "2025-01-26T11:00:00Z"
  }
}
```

**Validation Rules**:
- `name`: Required, 2-255 characters
- `email`: Required, valid email format, unique
- `phone`: Optional, valid phone format
- `roleId`: Required, must exist
- `userGroupId`: Optional, must exist if provided
- `companyId`: Required for ROCKEYE admin, auto-filled for partners

---

### 4. Update User

Update user information.

**Endpoint**: `PUT /users/:id`

**Request**:
```http
PUT /users/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Michael Doe",
  "phone": "+1-555-0789",
  "roleId": "new-role-uuid",
  "userGroupId": "new-group-uuid",
  "status": "inactive"
}
```

**Response**:
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Michael Doe",
    "phone": "+1-555-0789",
    "role": {
      "id": "new-role-uuid",
      "name": "Manager"
    },
    "status": "inactive",
    "updatedAt": "2025-01-26T11:15:00Z"
  }
}
```

**Validation Rules**:
- Cannot update `email` (immutable)
- Cannot update `companyId` (immutable)
- `status` must be one of: active, inactive, pending
- Partners can only update users in their own company

---

### 5. Delete User (Soft Delete)

Soft delete a user (can be recovered).

**Endpoint**: `DELETE /users/:id`

**Request**:
```http
DELETE /users/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "deleted": true,
    "deletedAt": "2025-01-26T11:20:00Z",
    "deletedBy": "admin-user-uuid"
  }
}
```

---

### 6. Restore User

Restore a soft-deleted user.

**Endpoint**: `POST /users/:id/restore`

**Request**:
```http
POST /users/550e8400-e29b-41d4-a716-446655440000/restore
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "message": "User restored successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "deleted": false,
    "restoredAt": "2025-01-26T11:25:00Z"
  }
}
```

---

### 7. Resend Invitation

Resend invitation email to a pending user.

**Endpoint**: `POST /users/:id/resend-invitation`

**Request**:
```http
POST /users/550e8400-e29b-41d4-a716-446655440000/resend-invitation
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "message": "Invitation email sent successfully",
  "data": {
    "invitationSentAt": "2025-01-26T11:30:00Z"
  }
}
```

---

### 8. Reset Password

Trigger password reset email for a user.

**Endpoint**: `POST /users/:id/reset-password`

**Request**:
```http
POST /users/550e8400-e29b-41d4-a716-446655440000/reset-password
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "message": "Password reset email sent successfully",
  "data": {
    "passwordResetSentAt": "2025-01-26T11:35:00Z"
  }
}
```

---

## 🛡️ Roles API

### 1. List Roles

Get all roles (system and custom).

**Endpoint**: `GET /roles`

**Query Parameters**:
```
?type=custom                // Filter by type (system|custom)
&search=admin               // Search in name, description
&company=<company_id>      // Filter by company (ROCKEYE admin only)
```

**Request**:
```http
GET /roles?type=custom
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "roles": [
      {
        "id": "role-uuid",
        "name": "Product Manager",
        "description": "Manage products, analytics, and partner access",
        "type": "custom",
        "userCount": 5,
        "permissions": [
          { "module": "Products", "actions": ["create", "read", "update", "delete"] },
          { "module": "Analytics", "actions": ["view"] }
        ],
        "createdAt": "2025-01-15T00:00:00Z"
      }
    ]
  }
}
```

---

### 2. Get Role by ID

Get detailed role information including permissions.

**Endpoint**: `GET /roles/:id`

**Request**:
```http
GET /roles/role-uuid
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "role-uuid",
    "name": "Product Manager",
    "description": "Manage products, analytics, and partner access",
    "type": "custom",
    "userCount": 5,
    "permissions": {
      "Products": {
        "create": true,
        "read": true,
        "update": true,
        "delete": true,
        "search": true,
        "view": true,
        "export": false
      },
      "Partners": {
        "create": false,
        "read": true,
        "update": false,
        "delete": false,
        "search": true,
        "view": true,
        "export": false
      }
    },
    "createdAt": "2025-01-15T00:00:00Z",
    "createdBy": {
      "id": "creator-uuid",
      "name": "Admin User"
    }
  }
}
```

---

### 3. Create Role

Create a new custom role with permissions.

**Endpoint**: `POST /roles`

**Request**:
```http
POST /roles
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Sales Manager",
  "description": "Manage leads, deals, and customer relationships",
  "permissions": {
    "Leads": {
      "create": true,
      "read": true,
      "update": true,
      "delete": false,
      "search": true,
      "view": true,
      "export": true
    },
    "Pipeline": {
      "create": true,
      "read": true,
      "update": true,
      "delete": false,
      "search": true,
      "view": true,
      "export": true
    }
  }
}
```

**Response**:
```json
{
  "success": true,
  "message": "Role created successfully",
  "data": {
    "id": "new-role-uuid",
    "name": "Sales Manager",
    "description": "Manage leads, deals, and customer relationships",
    "type": "custom",
    "permissions": { /* ... */ },
    "createdAt": "2025-01-26T12:00:00Z"
  }
}
```

---

### 4. Update Role

Update custom role details and permissions.

**Endpoint**: `PUT /roles/:id`

**Request**:
```http
PUT /roles/role-uuid
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Senior Sales Manager",
  "description": "Updated description",
  "permissions": {
    "Leads": {
      "create": true,
      "read": true,
      "update": true,
      "delete": true,  // Changed
      "search": true,
      "view": true,
      "export": true
    }
  }
}
```

**Response**:
```json
{
  "success": true,
  "message": "Role updated successfully",
  "data": {
    "id": "role-uuid",
    "name": "Senior Sales Manager",
    "updatedAt": "2025-01-26T12:10:00Z"
  }
}
```

**Validation Rules**:
- Cannot update system roles (type='system')
- Role name must be unique within company
- Must specify all permission modules (partial updates not allowed)

---

### 5. Delete Role

Soft delete a custom role.

**Endpoint**: `DELETE /roles/:id`

**Request**:
```http
DELETE /roles/role-uuid
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "message": "Role deleted successfully",
  "data": {
    "id": "role-uuid",
    "deleted": true,
    "deletedAt": "2025-01-26T12:15:00Z"
  }
}
```

**Business Rules**:
- Cannot delete system roles
- If users are assigned to this role, they will be updated to "Standard User" role
- Can be restored within 90 days

---

## 👥 User Groups API

**Note**: User Groups are only available for ROCKEYE Admin users.

### 1. List User Groups

Get all user groups.

**Endpoint**: `GET /user-groups`

**Query Parameters**:
```
?search=sales               // Search in name, description
```

**Request**:
```http
GET /user-groups
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "groups": [
      {
        "id": "group-uuid",
        "name": "Sales Team",
        "description": "All sales-related users",
        "userCount": 12,
        "roles": [
          { "id": "role1-uuid", "name": "Sales Manager" },
          { "id": "role2-uuid", "name": "Sales Rep" }
        ],
        "createdAt": "2025-01-10T00:00:00Z"
      }
    ]
  }
}
```

---

### 2. Create User Group

Create a new user group with assigned roles.

**Endpoint**: `POST /user-groups`

**Request**:
```http
POST /user-groups
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Product Team",
  "description": "Product management and development team",
  "roleIds": ["role1-uuid", "role2-uuid", "role3-uuid"]
}
```

**Response**:
```json
{
  "success": true,
  "message": "User group created successfully",
  "data": {
    "id": "new-group-uuid",
    "name": "Product Team",
    "description": "Product management and development team",
    "roles": [
      { "id": "role1-uuid", "name": "Product Manager" },
      { "id": "role2-uuid", "name": "Developer" }
    ],
    "createdAt": "2025-01-26T12:30:00Z"
  }
}
```

---

### 3. Update User Group

Update group details and role assignments.

**Endpoint**: `PUT /user-groups/:id`

**Request**:
```http
PUT /user-groups/group-uuid
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Product & Engineering Team",
  "description": "Combined product and engineering",
  "roleIds": ["role1-uuid", "role2-uuid", "role4-uuid"]
}
```

**Response**:
```json
{
  "success": true,
  "message": "User group updated successfully",
  "data": {
    "id": "group-uuid",
    "name": "Product & Engineering Team",
    "updatedAt": "2025-01-26T12:45:00Z"
  }
}
```

---

### 4. Delete User Group

Soft delete a user group.

**Endpoint**: `DELETE /user-groups/:id`

**Request**:
```http
DELETE /user-groups/group-uuid
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "message": "User group deleted successfully",
  "data": {
    "id": "group-uuid",
    "deleted": true,
    "deletedAt": "2025-01-26T12:50:00Z"
  }
}
```

**Business Rules**:
- Users in deleted group will have `userGroupId` set to NULL
- Can be restored within 90 days

---

## 🔑 Permissions API

### 1. Check Permission

Check if current user has specific permission.

**Endpoint**: `GET /permissions/check`

**Query Parameters**:
```
?module=Products
&action=create
```

**Request**:
```http
GET /permissions/check?module=Products&action=create
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "granted": true,
    "module": "Products",
    "action": "create",
    "via": "role",  // or "group"
    "roleName": "Product Manager"
  }
}
```

---

### 2. Get User Permissions

Get all permissions for a specific user.

**Endpoint**: `GET /users/:id/permissions`

**Request**:
```http
GET /users/user-uuid/permissions
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "userId": "user-uuid",
    "permissions": {
      "Products": ["create", "read", "update", "view", "search"],
      "Partners": ["read", "view", "search"],
      "Leads": ["create", "read", "update", "delete", "view", "search", "export"]
    },
    "computedFrom": {
      "role": {
        "id": "role-uuid",
        "name": "Sales Manager"
      },
      "group": {
        "id": "group-uuid",
        "name": "Sales Team"
      }
    }
  }
}
```

---

## ❌ Error Handling

### Error Response Format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "email",
        "message": "Email already exists"
      },
      {
        "field": "phone",
        "message": "Invalid phone format"
      }
    ],
    "timestamp": "2025-01-26T13:00:00Z",
    "requestId": "req-12345"
  }
}
```

### Error Codes

| HTTP Status | Error Code | Description |
|-------------|------------|-------------|
| 400 | VALIDATION_ERROR | Invalid input data |
| 401 | UNAUTHORIZED | Missing or invalid authentication |
| 403 | FORBIDDEN | Insufficient permissions |
| 404 | NOT_FOUND | Resource not found |
| 409 | CONFLICT | Resource already exists |
| 422 | UNPROCESSABLE_ENTITY | Business rule violation |
| 429 | RATE_LIMIT_EXCEEDED | Too many requests |
| 500 | INTERNAL_SERVER_ERROR | Server error |

---

## ⚡ Rate Limiting

### Limits

| User Type | Requests per Minute |
|-----------|---------------------|
| ROCKEYE Admin | 100 |
| Partner Admin | 60 |
| Standard User | 30 |

### Rate Limit Headers

```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1706270400
```

### Rate Limit Error

```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Please try again later.",
    "retryAfter": 60
  }
}
```

---

## 📝 Postman Collection

Download the complete Postman collection: [User Management API.postman_collection.json](#)

---

**Document Version**: 1.0  
**Last Updated**: January 26, 2025  
**Author**: VIBE Code Team  
**Status**: Production Ready ✅
