# Product Management - API Endpoints

## 📋 Table of Contents
1. [Overview](#overview)
2. [Authentication](#authentication)
3. [Products API](#products-api)
4. [Release Notes API](#release-notes-api)
5. [Resources API](#resources-api)
6. [Demo Requests API](#demo-requests-api)
7. [Feedback API](#feedback-api)
8. [Analytics API](#analytics-api)
9. [Product Watches API](#product-watches-api)
10. [Error Handling](#error-handling)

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
X-User-Type: rockeye_admin | partner
```

---

## 📦 Products API

### 1. List Products

Get paginated list of products with filtering.

**Endpoint**: `GET /products`

**Query Parameters**:
```
?page=1                         // Page number (default: 1)
&limit=50                       // Items per page (default: 50, max: 100)
&search=oil                     // Search in name, description, features
&category=suite                 // Filter by category (suite|solution|utility|special)
&lifecycle=customer-live        // Filter by lifecycle stage
&watched=true                   // Show only watched products
&hasDemo=true                   // Products with demo videos
&sort=created_at               // Sort field
&order=desc                     // Sort order (asc|desc)
```

**Request**:
```http
GET /products?category=suite&lifecycle=customer-live&page=1&limit=20
Authorization: Bearer <token>
X-User-Type: partner
```

**Response**:
```json
{
  "success": true,
  "data": {
    "products": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440100",
        "name": "Oil & Gas Downs Stream",
        "slug": "oil-gas-downstream",
        "category": "suite",
        "description": "Comprehensive solution for downstream oil and gas operations",
        "shortDescription": "Complete downstream oil & gas management",
        "lifecycle": "customer-live",
        "lifecycleBadge": {
          "label": "Customer Live",
          "dotColor": "#10b981"
        },
        "keyFeatures": [
          "Terminal & depot management",
          "Inventory & tank monitoring",
          "Distribution & logistics tracking",
          "Compliance & regulatory reporting"
        ],
        "productPageUrl": "https://rockeye.com/products/oil-gas-downstream",
        "linkedProducts": [
          {
            "id": "550e8400-e29b-41d4-a716-446655440101",
            "name": "Sales & Distribution [Oil & Gas]",
            "logo": "https://cdn.rockeye.com/logos/sales-distribution.png"
          }
        ],
        "stats": {
          "watchCount": 45,
          "demoRequestCount": 12,
          "feedbackCount": 8,
          "resourceCount": 24
        },
        "isWatched": true,
        "createdAt": "2024-01-15T00:00:00Z",
        "updatedAt": "2024-01-25T10:30:00Z"
      }
    ],
    "pagination": {
      "total": 22,
      "page": 1,
      "limit": 20,
      "pages": 2,
      "hasNext": true,
      "hasPrev": false
    },
    "filters": {
      "categories": [
        { "id": "suite", "label": "Suites", "count": 4 },
        { "id": "solution", "label": "Solutions", "count": 12 },
        { "id": "utility", "label": "Utilities", "count": 6 }
      ],
      "lifecycles": [
        { "id": "customer-live", "label": "Customer Live", "count": 8 },
        { "id": "partner-enabled", "label": "Partner Enabled", "count": 6 }
      ]
    }
  }
}
```

**Partner Visibility Rules**:
- Partners only see products with lifecycle: `partner-enabled` or `customer-live`
- ROCKEYE admins see all products regardless of lifecycle

---

### 2. Get Product by ID

Get detailed product information.

**Endpoint**: `GET /products/:id`

**Request**:
```http
GET /products/550e8400-e29b-41d4-a716-446655440100
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440100",
    "name": "Oil & Gas Downs Stream",
    "slug": "oil-gas-downstream",
    "category": "suite",
    "description": "Comprehensive solution for downstream oil and gas operations including terminal management, inventory tracking, distribution logistics, and compliance reporting.",
    "shortDescription": "Complete downstream oil & gas management",
    "lifecycle": "customer-live",
    "industry": "Oil & Gas",
    "deploymentType": "hybrid",
    "supportedPlatforms": ["Windows", "Linux", "Cloud"],
    "keyFeatures": [
      {
        "id": "f1",
        "text": "Terminal & depot management",
        "icon": "Building2",
        "displayOrder": 1
      },
      {
        "id": "f2",
        "text": "Inventory & tank monitoring",
        "icon": "Package",
        "displayOrder": 2
      }
    ],
    "linkedProducts": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440101",
        "name": "Sales & Distribution [Oil & Gas]",
        "relationshipType": "includes",
        "logo": "https://cdn.rockeye.com/logos/sales-distribution.png"
      }
    ],
    "productPageUrl": "https://rockeye.com/products/oil-gas-downstream",
    "demoUrl": "https://demo.rockeye.com/oil-gas",
    "documentationUrl": "https://docs.rockeye.com/oil-gas",
    "isWatched": true,
    "stats": {
      "watchCount": 45,
      "demoRequestCount": 12,
      "feedbackCount": 8,
      "resourceCount": 24,
      "pageViews": 1250,
      "uniqueVisitors": 380
    },
    "latestRelease": {
      "version": "2.5.0",
      "releaseDate": "2024-01-20",
      "releaseType": "minor"
    },
    "createdAt": "2024-01-15T00:00:00Z",
    "updatedAt": "2024-01-25T10:30:00Z",
    "createdBy": {
      "id": "admin-uuid",
      "name": "Product Manager"
    }
  }
}
```

---

### 3. Create Product (ROCKEYE Admin Only)

Create a new product.

**Endpoint**: `POST /products`

**Request**:
```http
POST /products
Authorization: Bearer <token>
X-User-Type: rockeye_admin
Content-Type: application/json

{
  "name": "Smart Warehouse",
  "category": "solution",
  "description": "Intelligent warehouse management with IoT sensors and AI-powered optimization",
  "shortDescription": "AI-powered warehouse management",
  "lifecycle": "draft",
  "industry": "Logistics",
  "deploymentType": "cloud",
  "supportedPlatforms": ["Web", "Mobile", "Cloud"],
  "keyFeatures": [
    "Real-time inventory tracking",
    "AI-powered demand forecasting",
    "Automated pick & pack",
    "Multi-warehouse management"
  ],
  "productPageUrl": "https://rockeye.com/products/smart-warehouse",
  "linkedProductIds": ["product-id-1", "product-id-2"]
}
```

**Response**:
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": "new-product-uuid",
    "name": "Smart Warehouse",
    "slug": "smart-warehouse",
    "category": "solution",
    "lifecycle": "draft",
    "createdAt": "2025-01-26T12:00:00Z"
  }
}
```

**Validation Rules**:
- `name`: Required, 3-255 characters, unique
- `category`: Required, one of: suite, solution, utility, special
- `lifecycle`: Required, one of: draft, internal, partner-enabled, customer-live, deprecated, retired
- `keyFeatures`: Array of 1-10 features
- `deploymentType`: Optional, one of: cloud, on-premise, hybrid

---

### 4. Update Product (ROCKEYE Admin Only)

Update existing product.

**Endpoint**: `PUT /products/:id`

**Request**:
```http
PUT /products/550e8400-e29b-41d4-a716-446655440100
Authorization: Bearer <token>
X-User-Type: rockeye_admin
Content-Type: application/json

{
  "lifecycle": "customer-live",
  "description": "Updated comprehensive solution...",
  "keyFeatures": [
    "Terminal & depot management (Enhanced)",
    "Inventory & tank monitoring with AI alerts",
    "Distribution & logistics tracking",
    "Compliance & regulatory reporting"
  ]
}
```

**Response**:
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440100",
    "lifecycle": "customer-live",
    "updatedAt": "2025-01-26T12:10:00Z"
  }
}
```

---

### 5. Delete Product (ROCKEYE Admin Only)

Soft delete a product.

**Endpoint**: `DELETE /products/:id`

**Request**:
```http
DELETE /products/550e8400-e29b-41d4-a716-446655440100
Authorization: Bearer <token>
X-User-Type: rockeye_admin
```

**Response**:
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440100",
    "deleted": true,
    "deletedAt": "2025-01-26T12:15:00Z"
  }
}
```

---

### 6. Change Product Lifecycle (ROCKEYE Admin Only)

Move product through lifecycle stages.

**Endpoint**: `PATCH /products/:id/lifecycle`

**Request**:
```http
PATCH /products/550e8400-e29b-41d4-a716-446655440100/lifecycle
Authorization: Bearer <token>
X-User-Type: rockeye_admin
Content-Type: application/json

{
  "lifecycle": "partner-enabled",
  "notes": "Ready for partner testing. All features validated."
}
```

**Response**:
```json
{
  "success": true,
  "message": "Product lifecycle updated",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440100",
    "previousLifecycle": "internal",
    "currentLifecycle": "partner-enabled",
    "updatedAt": "2025-01-26T12:20:00Z",
    "updatedBy": {
      "id": "admin-uuid",
      "name": "Product Manager"
    }
  }
}
```

**Lifecycle Transition Rules**:
- `draft` → `internal` → `partner-enabled` → `customer-live`
- `customer-live` → `deprecated` → `retired`
- Cannot skip stages (must go sequentially)
- Can move backwards for rollback scenarios

---

## 📝 Release Notes API

### 1. List Release Notes

Get version history for a product.

**Endpoint**: `GET /products/:productId/release-notes`

**Query Parameters**:
```
?limit=10                // Number of releases to return
&sort=date              // Sort by date (default: desc)
```

**Request**:
```http
GET /products/550e8400-e29b-41d4-a716-446655440100/release-notes?limit=5
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "releases": [
      {
        "id": "release-uuid",
        "productId": "550e8400-e29b-41d4-a716-446655440100",
        "version": "2.5.0",
        "releaseDate": "2024-01-20",
        "releaseType": "minor",
        "summary": "Enhanced inventory tracking with AI predictions",
        "newFeatures": [
          "AI-powered demand forecasting",
          "Real-time tank level monitoring",
          "Automated reorder suggestions"
        ],
        "improvements": [
          "Faster report generation (50% improvement)",
          "Enhanced mobile app performance"
        ],
        "bugFixes": [
          "Fixed inventory sync issue",
          "Resolved dashboard loading delay"
        ],
        "securityUpdates": [
          "Updated authentication library",
          "Enhanced data encryption"
        ],
        "breakingChanges": [],
        "knownIssues": [
          "Mobile app may lag on Android 10 devices"
        ],
        "migrationGuide": "No migration required. Update will be automatic.",
        "isPublished": true,
        "publishedAt": "2024-01-20T09:00:00Z",
        "createdBy": {
          "id": "admin-uuid",
          "name": "Release Manager"
        }
      }
    ]
  }
}
```

---

### 2. Create Release Note (ROCKEYE Admin Only)

Add new version release note.

**Endpoint**: `POST /products/:productId/release-notes`

**Request**:
```http
POST /products/550e8400-e29b-41d4-a716-446655440100/release-notes
Authorization: Bearer <token>
X-User-Type: rockeye_admin
Content-Type: application/json

{
  "version": "2.6.0",
  "releaseDate": "2024-02-01",
  "releaseType": "minor",
  "summary": "New reporting module and performance improvements",
  "newFeatures": [
    "Advanced analytics dashboard",
    "Custom report builder"
  ],
  "improvements": [
    "30% faster data processing"
  ],
  "bugFixes": [
    "Fixed chart rendering issue"
  ],
  "isPublished": true
}
```

**Response**:
```json
{
  "success": true,
  "message": "Release note created successfully",
  "data": {
    "id": "new-release-uuid",
    "version": "2.6.0",
    "createdAt": "2025-01-26T12:30:00Z"
  }
}
```

---

## 📁 Resources API

### 1. List Resources

Get product resources (sales, marketing, knowledge base, demos).

**Endpoint**: `GET /products/:productId/resources`

**Query Parameters**:
```
?type=sales                 // Filter by type (sales|marketing|knowledge|demo)
&category=brochure          // Filter by category
&sort=downloads            // Sort field
```

**Request**:
```http
GET /products/550e8400-e29b-41d4-a716-446655440100/resources?type=sales
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "resources": [
      {
        "id": "resource-uuid",
        "productId": "550e8400-e29b-41d4-a716-446655440100",
        "title": "Product Catalog",
        "description": "Comprehensive product catalog with pricing",
        "resourceType": "sales",
        "category": "catalog",
        "fileUrl": "https://cdn.rockeye.com/resources/catalog-v3.2.pdf",
        "fileName": "oil-gas-catalog-v3.2.pdf",
        "fileType": "application/pdf",
        "fileSize": 2621440,
        "thumbnailUrl": "https://cdn.rockeye.com/thumbs/catalog-v3.2.jpg",
        "version": "3.2",
        "visibility": "partner",
        "downloadCount": 47,
        "viewCount": 125,
        "uploadedBy": {
          "id": "admin-uuid",
          "name": "Sarah Chen"
        },
        "uploadedAt": "2024-01-10T00:00:00Z"
      }
    ],
    "summary": {
      "total": 24,
      "byType": {
        "sales": 8,
        "marketing": 6,
        "knowledge": 7,
        "demo": 3
      }
    }
  }
}
```

---

### 2. Upload Resource (ROCKEYE Admin Only)

Upload a new resource file.

**Endpoint**: `POST /products/:productId/resources`

**Request**:
```http
POST /products/550e8400-e29b-41d4-a716-446655440100/resources
Authorization: Bearer <token>
X-User-Type: rockeye_admin
Content-Type: multipart/form-data

{
  "title": "Product Brochure Q1 2025",
  "description": "Updated product brochure with new features",
  "resourceType": "marketing",
  "category": "brochure",
  "file": <binary-file-data>,
  "visibility": "partner"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Resource uploaded successfully",
  "data": {
    "id": "new-resource-uuid",
    "fileUrl": "https://cdn.rockeye.com/resources/brochure-q1-2025.pdf",
    "fileSize": 1835008,
    "uploadedAt": "2025-01-26T12:40:00Z"
  }
}
```

---

### 3. Download Resource

Download a resource file.

**Endpoint**: `GET /products/:productId/resources/:resourceId/download`

**Request**:
```http
GET /products/550e8400-e29b-41d4-a716-446655440100/resources/resource-uuid/download
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "data": {
    "downloadUrl": "https://cdn.rockeye.com/resources/catalog-v3.2.pdf?token=signed-token&expires=3600",
    "expiresIn": 3600,
    "fileName": "oil-gas-catalog-v3.2.pdf"
  }
}
```

**Note**: The `downloadUrl` is a pre-signed URL that expires in 1 hour.

---

## 🎯 Demo Requests API

### 1. List Demo Requests (ROCKEYE Admin Only)

Get all demo requests for a product.

**Endpoint**: `GET /products/:productId/demo-requests`

**Query Parameters**:
```
?status=pending            // Filter by status
&sort=date                // Sort field
```

**Request**:
```http
GET /products/550e8400-e29b-41d4-a716-446655440100/demo-requests?status=pending
Authorization: Bearer <token>
X-User-Type: rockeye_admin
```

**Response**:
```json
{
  "success": true,
  "data": {
    "demoRequests": [
      {
        "id": "demo-uuid",
        "productId": "550e8400-e29b-41d4-a716-446655440100",
        "user": {
          "id": "user-uuid",
          "name": "John Doe",
          "email": "john.doe@techcorp.com",
          "company": "TechCorp Inc."
        },
        "purpose": "Evaluation for client implementation",
        "audience": "Technical team (5 people)",
        "numAttendees": 5,
        "preferredDate": "2024-02-05",
        "preferredTime": "14:00:00",
        "demoType": "live",
        "status": "pending",
        "specialRequirements": "Need to see integration with SAP",
        "requestedAt": "2024-01-25T10:00:00Z"
      }
    ],
    "summary": {
      "total": 12,
      "byStatus": {
        "pending": 3,
        "scheduled": 5,
        "completed": 4
      }
    }
  }
}
```

---

### 2. Create Demo Request (Partner)

Request a product demo.

**Endpoint**: `POST /products/:productId/demo-requests`

**Request**:
```http
POST /products/550e8400-e29b-41d4-a716-446655440100/demo-requests
Authorization: Bearer <token>
Content-Type: application/json

{
  "purpose": "Evaluation for client implementation",
  "audience": "Technical team",
  "numAttendees": 5,
  "preferredDate": "2024-02-05",
  "preferredTime": "14:00",
  "demoType": "live",
  "specialRequirements": "Need to see SAP integration"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Demo request submitted successfully",
  "data": {
    "id": "new-demo-uuid",
    "status": "pending",
    "requestedAt": "2025-01-26T12:50:00Z",
    "estimatedResponseTime": "24-48 hours"
  }
}
```

---

### 3. Update Demo Request Status (ROCKEYE Admin Only)

Approve, schedule, or reject demo request.

**Endpoint**: `PATCH /products/:productId/demo-requests/:requestId`

**Request**:
```http
PATCH /products/550e8400-e29b-41d4-a716-446655440100/demo-requests/demo-uuid
Authorization: Bearer <token>
X-User-Type: rockeye_admin
Content-Type: application/json

{
  "status": "scheduled",
  "scheduledDate": "2024-02-05T14:00:00Z",
  "meetingUrl": "https://meet.rockeye.com/demo-12345",
  "presenterId": "presenter-uuid",
  "adminNotes": "Confirmed with John. Will cover SAP integration."
}
```

**Response**:
```json
{
  "success": true,
  "message": "Demo request updated successfully",
  "data": {
    "id": "demo-uuid",
    "status": "scheduled",
    "scheduledDate": "2024-02-05T14:00:00Z",
    "meetingUrl": "https://meet.rockeye.com/demo-12345"
  }
}
```

---

## 💬 Feedback API

### 1. List Feedback (ROCKEYE Admin Only)

Get all feedback for a product.

**Endpoint**: `GET /products/:productId/feedback`

**Query Parameters**:
```
?type=feature              // Filter by type (general|feature|issue|suggestion)
&status=new                // Filter by status
&priority=high             // Filter by priority
&sort=upvotes             // Sort field
```

**Request**:
```http
GET /products/550e8400-e29b-41d4-a716-446655440100/feedback?type=feature&sort=upvotes
Authorization: Bearer <token>
X-User-Type: rockeye_admin
```

**Response**:
```json
{
  "success": true,
  "data": {
    "feedback": [
      {
        "id": "feedback-uuid",
        "productId": "550e8400-e29b-41d4-a716-446655440100",
        "user": {
          "id": "user-uuid",
          "name": "Sarah Martinez",
          "company": "GlobalCorp"
        },
        "feedbackType": "feature",
        "subject": "Mobile app for field workers",
        "description": "We need a mobile app for field workers to update inventory on the go.",
        "priority": "high",
        "status": "planned",
        "upvotes": 23,
        "adminResponse": "Great suggestion! This is planned for Q2 2025 release.",
        "respondedBy": {
          "id": "admin-uuid",
          "name": "Product Manager"
        },
        "respondedAt": "2024-01-24T10:00:00Z",
        "linkedToRoadmap": true,
        "roadmapItemId": "roadmap-uuid",
        "submittedAt": "2024-01-20T15:30:00Z"
      }
    ],
    "summary": {
      "total": 45,
      "byType": {
        "general": 12,
        "feature": 18,
        "issue": 10,
        "suggestion": 5
      },
      "byStatus": {
        "new": 8,
        "reviewing": 15,
        "planned": 12,
        "resolved": 10
      }
    }
  }
}
```

---

### 2. Submit Feedback (Partner)

Submit product feedback.

**Endpoint**: `POST /products/:productId/feedback`

**Request**:
```http
POST /products/550e8400-e29b-41d4-a716-446655440100/feedback
Authorization: Bearer <token>
Content-Type: application/json

{
  "feedbackType": "feature",
  "subject": "Excel export functionality",
  "description": "Would be great to export inventory reports to Excel format.",
  "priority": "medium",
  "attachments": [
    {
      "fileName": "mockup.png",
      "fileUrl": "https://uploads.rockeye.com/..."
    }
  ]
}
```

**Response**:
```json
{
  "success": true,
  "message": "Feedback submitted successfully",
  "data": {
    "id": "new-feedback-uuid",
    "status": "new",
    "submittedAt": "2025-01-26T13:00:00Z",
    "estimatedReviewTime": "2-3 business days"
  }
}
```

---

## 📊 Analytics API

### 1. Get Product Analytics (ROCKEYE Admin Only)

Get analytics data for a product.

**Endpoint**: `GET /products/:productId/analytics`

**Query Parameters**:
```
?startDate=2024-01-01      // Start date
&endDate=2024-01-31        // End date
&granularity=daily         // Granularity (daily|weekly|monthly)
```

**Request**:
```http
GET /products/550e8400-e29b-41d4-a716-446655440100/analytics?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer <token>
X-User-Type: rockeye_admin
```

**Response**:
```json
{
  "success": true,
  "data": {
    "period": {
      "startDate": "2024-01-01",
      "endDate": "2024-01-31"
    },
    "summary": {
      "totalPageViews": 1250,
      "uniqueVisitors": 380,
      "avgTimeOnPage": 245,
      "bounceRate": 32.5,
      "demoRequests": 12,
      "feedbackCount": 8,
      "resourceDownloads": 156,
      "shareCount": 34,
      "watchCount": 45
    },
    "trends": [
      {
        "date": "2024-01-01",
        "pageViews": 42,
        "uniqueVisitors": 15,
        "demoRequests": 1,
        "resourceDownloads": 5
      }
    ],
    "topResources": [
      {
        "resourceId": "resource-uuid",
        "title": "Product Catalog",
        "downloads": 47
      }
    ],
    "geographic": {
      "countries": [
        { "code": "US", "name": "United States", "visits": 580 },
        { "code": "UK", "name": "United Kingdom", "visits": 230 }
      ]
    },
    "devices": {
      "desktop": 875,
      "mobile": 275,
      "tablet": 100
    }
  }
}
```

---

## 👁️ Product Watches API

### 1. Watch Product

Subscribe to product updates.

**Endpoint**: `POST /products/:productId/watch`

**Request**:
```http
POST /products/550e8400-e29b-41d4-a716-446655440100/watch
Authorization: Bearer <token>
Content-Type: application/json

{
  "notifyReleases": true,
  "notifyUpdates": true,
  "notifyResources": true
}
```

**Response**:
```json
{
  "success": true,
  "message": "Product watch added successfully",
  "data": {
    "productId": "550e8400-e29b-41d4-a716-446655440100",
    "isWatched": true,
    "watchedAt": "2025-01-26T13:10:00Z"
  }
}
```

---

### 2. Unwatch Product

Unsubscribe from product updates.

**Endpoint**: `DELETE /products/:productId/watch`

**Request**:
```http
DELETE /products/550e8400-e29b-41d4-a716-446655440100/watch
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "message": "Product watch removed successfully",
  "data": {
    "productId": "550e8400-e29b-41d4-a716-446655440100",
    "isWatched": false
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
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product not found or you don't have access",
    "details": {
      "productId": "invalid-uuid"
    },
    "timestamp": "2025-01-26T13:15:00Z",
    "requestId": "req-12345"
  }
}
```

### Error Codes

| HTTP Status | Error Code | Description |
|-------------|------------|-------------|
| 400 | INVALID_INPUT | Invalid request data |
| 401 | UNAUTHORIZED | Missing or invalid authentication |
| 403 | FORBIDDEN | Insufficient permissions |
| 403 | LIFECYCLE_RESTRICTION | Product not visible in current lifecycle |
| 404 | PRODUCT_NOT_FOUND | Product does not exist |
| 409 | DUPLICATE_PRODUCT | Product name/slug already exists |
| 413 | FILE_TOO_LARGE | Uploaded file exceeds size limit |
| 415 | UNSUPPORTED_FILE_TYPE | File type not allowed |
| 422 | INVALID_LIFECYCLE_TRANSITION | Cannot transition to this lifecycle stage |
| 429 | RATE_LIMIT_EXCEEDED | Too many requests |
| 500 | INTERNAL_SERVER_ERROR | Server error |

---

**Document Version**: 1.0  
**Last Updated**: January 26, 2025  
**Author**: VIBE Code Team  
**Status**: Production Ready ✅
