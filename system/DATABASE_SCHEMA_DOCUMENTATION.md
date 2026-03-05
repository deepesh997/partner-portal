# Database Schema Documentation

## Overview
This document describes the complete MySQL database schema for the ROCKEYE Partner Portal CRM.

**File:** `/db_schema.sql`  
**Version:** 1.0.0  
**Created:** January 29, 2026

---

## Naming Conventions

### Table Prefixes
- **`sys_`** - System tables (users, roles, permissions, settings, audit logs)
- **`mod_`** - Module tables (products, partners, CRM, projects, communication)

### Field Prefixes
| Prefix | Data Type | Example |
|--------|-----------|---------|
| `i` | Integer | `iId`, `iUserId`, `iStatus` |
| `v` | Varchar | `vFirstName`, `vEmail`, `vTitle` |
| `t` | Text | `tDescription`, `tContent`, `tNotes` |
| `dt` | DateTime | `dtCreatedAt`, `dtUpdatedAt` |
| `d` | Date | `dBirthDate`, `dDueDate` |
| `f` | Float/Decimal | `fAmount`, `fPercentage` |
| `e` | Enum | `eStatus`, `eType`, `eLifecycleStage` |
| `b` | Boolean (TINYINT) | `bIsActive`, `bIsPinned` |

---

## Database Statistics

### Table Count: 50 Tables

#### System Tables (11)
- sys_users
- sys_roles
- sys_permissions
- sys_role_permissions
- sys_user_roles
- sys_settings
- sys_audit_logs
- sys_notifications
- sys_countries
- sys_states
- sys_industries

#### Module Tables (39)
- **Partner Management (6):** mod_partner_tiers, mod_partner_regions, mod_partners, mod_partner_tier_history, mod_partner_contacts
- **Product Management (6):** mod_product_categories, mod_products, mod_product_lifecycle_history, mod_product_shares, mod_product_feedback
- **CRM/Operations (7):** mod_crm_companies, mod_crm_contacts, mod_crm_leads, mod_crm_deal_stages, mod_crm_deals, mod_crm_activities
- **Project Management (11):** mod_projects, mod_project_members, mod_project_messages, mod_project_message_comments, mod_project_todos, mod_project_todo_assignees, mod_project_events, mod_project_files, mod_project_documents, mod_project_chats
- **Communication (4):** mod_communication_categories, mod_communication_subcategories, mod_communication_threads, mod_communication_messages
- **Escalations (2):** mod_escalations, mod_escalation_history
- **Support (3):** mod_support_tickets, mod_support_ticket_comments, mod_support_faqs

---

## Schema Breakdown by Module

### 1. System Core (sys_)

#### sys_users
**Purpose:** Store all users (ROCKEYE admins and partners)

**Key Fields:**
- `iId` - Primary key
- `vEmail` - Unique login email
- `vPassword` - Hashed password
- `vFirstName`, `vLastName` - User name
- `vFullName` - Generated/computed column
- `eUserType` - ENUM('rockeye_admin', 'partner')
- `eStatus` - ENUM('active', 'inactive', 'suspended')
- `iPartnerCompanyId` - FK to mod_partners
- `dtLastLogin` - Track login activity

**Relationships:**
- Belongs to: mod_partners (iPartnerCompanyId)
- Has many: sys_user_roles, sys_audit_logs, sys_notifications

#### sys_roles
**Purpose:** Define user roles (Super Admin, Account Manager, Partner Admin, etc.)

**Key Fields:**
- `vKey` - Unique role identifier (e.g., 'super_admin')
- `vName` - Display name
- `eType` - ENUM('system', 'custom')
- `eUserType` - ENUM('rockeye_admin', 'partner')

#### sys_permissions
**Purpose:** Define granular permissions (e.g., 'products.view', 'leads.create')

**Key Fields:**
- `vKey` - Unique permission key (e.g., 'products.view')
- `vCategory` - Group permissions by category

**Permission Format:** `{module}.{action}`
- Examples: `products.view`, `products.create`, `partners.manage`, `*.*` (all)

#### sys_role_permissions
**Purpose:** Map roles to permissions (many-to-many)

#### sys_user_roles
**Purpose:** Assign roles to users (many-to-many)

#### sys_settings
**Purpose:** Store application settings (key-value pairs)

**Key Fields:**
- `vKey` - Setting key
- `vValue` - Setting value (can be JSON)
- `eType` - ENUM('string', 'number', 'boolean', 'json')
- `vCategory` - Group settings

#### sys_audit_logs
**Purpose:** Track all user actions for compliance

**Key Fields:**
- `iUserId` - Who performed the action
- `vAction` - Action type (create, update, delete, login)
- `vEntityType` - What was changed (product, user, partner)
- `iEntityId` - Which record
- `tOldData`, `tNewData` - JSON of before/after state

#### sys_notifications
**Purpose:** In-app notifications for users

**Key Fields:**
- `iUserId` - Recipient
- `eType` - ENUM('info', 'success', 'warning', 'error')
- `bIsRead` - Read status
- `vActionUrl` - Link to related entity

---

### 2. Master Data (sys_)

#### sys_countries
**Purpose:** List of countries (ISO 3166-1 alpha-3 codes)

#### sys_states
**Purpose:** States/provinces within countries

#### sys_industries
**Purpose:** Industry classifications for companies

---

### 3. Partner Management Module (mod_partners)

#### mod_partner_tiers
**Purpose:** Define partner tiers (Platinum, Gold, Silver, Referral)

**Key Fields:**
- `vKey` - Tier identifier (platinum, gold, silver, referral)
- `vColor` - Hex color for UI
- `iMinRevenue`, `iMaxRevenue` - Revenue brackets
- `tBenefits` - JSON array of benefits

**Default Tiers:**
1. Platinum
2. Gold
3. Silver
4. Referral

#### mod_partner_regions
**Purpose:** Geographic regions for partners

**Key Fields:**
- `vName` - Region name (e.g., "North America", "EMEA")
- `tCountries` - JSON array of country codes in region

#### mod_partners
**Purpose:** Partner companies

**Key Fields:**
- `vCompanyName` - Company name
- `iTierId` - FK to mod_partner_tiers
- `iRegionId` - FK to mod_partner_regions
- `vPartnerCode` - Unique partner code
- `eStatus` - ENUM('active', 'inactive', 'pending', 'suspended')
- `dPartnerSince` - Partnership start date
- Address fields (vAddressLine1, vCity, iStateId, iCountryId)
- Business fields (dEstablishedDate, iEmployeeCount, fAnnualRevenue)

**Relationships:**
- Has many: sys_users (employees), mod_partner_contacts
- Belongs to: mod_partner_tiers, mod_partner_regions

#### mod_partner_tier_history
**Purpose:** Track tier changes over time

**Use Case:** Audit trail when partners are promoted/demoted

#### mod_partner_contacts
**Purpose:** Contact persons at partner companies

**Different from sys_users:** These are contacts, not login users

---

### 4. Product Module (mod_products)

#### mod_product_categories
**Purpose:** Organize products into categories

**Features:**
- Hierarchical (iParentId for sub-categories)
- URL-friendly slugs

#### mod_products
**Purpose:** Main product catalog

**Key Fields:**
- `vName`, `vSlug` - Product name and URL slug
- `eLifecycleStage` - **6-state lifecycle**:
  1. `planning` - Product planning phase
  2. `development` - Under development
  3. `beta` - Beta/testing phase
  4. `production` - Live/GA
  5. `maintenance` - Maintenance mode
  6. `eol` - End of life
- `vVersion` - Product version
- `fPrice` - Price
- `vPricingModel` - Pricing model (subscription, one-time, usage-based)
- `eVisibility` - ENUM('public', 'private', 'partners_only')
- `tFeatures`, `tImages`, `tDocuments` - JSON arrays

**Relationships:**
- Has many: mod_product_lifecycle_history, mod_product_shares, mod_product_feedback

#### mod_product_lifecycle_history
**Purpose:** Audit trail of lifecycle stage changes

#### mod_product_shares
**Purpose:** Share products with specific partners

**Key Fields:**
- `iProductId`, `iPartnerId`
- `eAccessLevel` - ENUM('view', 'download', 'feedback')
- `dExpiresAt` - Optional expiration date
- `eStatus` - ENUM('active', 'expired', 'revoked')

**Business Rule:** Partners can only access products shared with them

#### mod_product_feedback
**Purpose:** Collect feedback from partners on products

**Key Fields:**
- `eFeedbackType` - ENUM('bug', 'feature', 'improvement', 'question')
- `ePriority` - ENUM('low', 'medium', 'high')
- `eStatus` - ENUM('open', 'reviewing', 'planned', 'in_progress', 'completed', 'closed')
- `iRating` - 1-5 star rating
- `tResponse` - Admin response to feedback

---

### 5. CRM/Operations Module (mod_crm)

#### mod_crm_companies
**Purpose:** Companies in CRM (prospects, not partners)

**Different from mod_partners:** These are sales prospects, not established partners

#### mod_crm_contacts
**Purpose:** Individual contacts in CRM

**Relationships:**
- Belongs to: mod_crm_companies (optional)
- Has one owner: sys_users (iOwnerId)

#### mod_crm_leads
**Purpose:** Sales leads

**Key Fields:**
- `eLeadSource` - Where lead came from (website, referral, partner, etc.)
- `eLeadStatus` - ENUM('new', 'contacted', 'qualified', 'unqualified', 'converted', 'lost')
- `iLeadScore` - 0-100 lead scoring
- `iPartnerId` - FK to mod_partners (if referred by partner)
- Conversion fields: `iConvertedContactId`, `iConvertedDealId`, `dtConvertedAt`

**Lead Lifecycle:**
1. New → 2. Contacted → 3. Qualified → 4. Converted (to Deal)

#### mod_crm_deal_stages
**Purpose:** Define deal pipeline stages

**Key Fields:**
- `vName` - Stage name (e.g., "Discovery", "Proposal", "Negotiation")
- `iOrder` - Stage order in pipeline
- `fProbability` - Win probability % (0-100)
- `bIsWon`, `bIsLost` - Terminal stages

#### mod_crm_deals
**Purpose:** Sales opportunities/deals

**Key Fields:**
- `iStageId` - Current pipeline stage
- `fAmount` - Deal value
- `dExpectedCloseDate` - Forecast close date
- `eDealStatus` - ENUM('open', 'won', 'lost')
- `iPartnerId` - FK to mod_partners (if partner-sourced)
- `tProductIds` - JSON array of product IDs in deal

**Deal Workflow:**
- Move through stages (Discovery → Proposal → Negotiation → Closed Won)
- Track partner involvement
- Calculate weighted pipeline value

#### mod_crm_activities
**Purpose:** Track activities/interactions (notes, calls, emails, meetings, tasks)

**Polymorphic Relationships:**
- `eRelatedType` - ENUM('lead', 'contact', 'company', 'deal')
- `iRelatedId` - ID of related entity

**Activity Types:**
- `note` - Simple note
- `call` - Phone call
- `email` - Email interaction
- `meeting` - Meeting
- `task` - To-do/task

---

### 6. Project Module (mod_projects) - Basecamp-style

#### mod_projects
**Purpose:** Main project container

**Key Fields:**
- `iPartnerId` - FK to mod_partners (partner project)
- `iDealId` - FK to mod_crm_deals (linked deal)
- `eStatus` - ENUM('active', 'on_hold', 'completed', 'cancelled', 'archived')
- `iProgress` - 0-100% completion
- **Feature Toggles:**
  - `bEnableMessageBoard` - Enable/disable message board
  - `bEnableTodos` - Enable/disable to-dos
  - `bEnableSchedule` - Enable/disable calendar
  - `bEnableFiles` - Enable/disable file uploads
  - `bEnableDocuments` - Enable/disable collaborative docs
  - `bEnableChat` - Enable/disable chat

**Basecamp-inspired Features:**
1. Message Board
2. To-Dos
3. Schedule (Calendar)
4. Files
5. Documents
6. Chat

#### mod_project_members
**Purpose:** Project team members

**Roles:**
- `owner` - Project owner
- `admin` - Can manage project
- `member` - Regular member
- `viewer` - Read-only access

#### mod_project_messages
**Purpose:** Message board posts

**Features:**
- Pin important messages (`bIsPinned`)
- Comments via mod_project_message_comments

#### mod_project_message_comments
**Purpose:** Comments on message board posts

#### mod_project_todos
**Purpose:** Task/to-do items

**Key Fields:**
- `dDueDate` - Optional due date
- `ePriority` - ENUM('low', 'medium', 'high', 'urgent')
- `bIsCompleted` - Completion status
- Assignees via mod_project_todo_assignees (many-to-many)

#### mod_project_todo_assignees
**Purpose:** Assign to-dos to multiple users

#### mod_project_events
**Purpose:** Calendar events

**Key Fields:**
- `dtStartDateTime`, `dtEndDateTime` - Event time range
- `bIsAllDay` - All-day event flag
- `tAttendees` - JSON array of user IDs

#### mod_project_files
**Purpose:** File uploads

**Key Fields:**
- `vFileName` - Server filename
- `vOriginalName` - Original upload name
- `vFilePath` - Storage path
- `iFileSize` - Size in bytes
- `vMimeType` - File type

#### mod_project_documents
**Purpose:** Collaborative documents (like Google Docs)

**Features:**
- Version tracking (`iVersion`)
- Track last editor (`iLastEditedBy`)
- LONGTEXT for content

#### mod_project_chats
**Purpose:** Real-time chat messages

**Features:**
- Threaded conversations (`iReplyToId`)
- Attachments support
- Chronological order

---

### 7. Communication Hub Module (mod_communication)

#### mod_communication_categories
**Purpose:** 6 main communication categories

**Examples:**
1. Product Updates
2. Partnership News
3. Training & Resources
4. Support
5. Community
6. Announcements

#### mod_communication_subcategories
**Purpose:** 24 sub-categories (4 per main category)

**Examples:**
- Product Updates → New Releases, Feature Updates, Roadmap, Beta Access
- Training → Webinars, Documentation, Best Practices, Certifications

#### mod_communication_threads
**Purpose:** Discussion threads

**Key Fields:**
- `iCategoryId`, `iSubcategoryId` - Categorization
- **ROCKEYE Admin View:**
  - `iPartnerCompanyId` - Which partner created this
  - `iRegionId` - Partner's region
- `bIsPinned` - Pin to top
- `bIsLocked` - Lock from new replies
- `eStatus` - ENUM('open', 'closed', 'archived')
- Stats: `iViewCount`, `iReplyCount`
- `dtLastActivityAt` - For sorting by activity

**Use Cases:**
- Partners post questions/discussions
- ROCKEYE admins can see which partner/region posted
- Community-driven knowledge sharing

#### mod_communication_messages
**Purpose:** Thread replies/messages

**Features:**
- Nested replies (`iReplyToId`)
- Attachments
- Edit tracking (`bIsEdited`, `dtEditedAt`)

---

### 8. Escalation Module (mod_escalations)

#### mod_escalations
**Purpose:** Two-way escalation workflow

**Key Fields:**
- Polymorphic relation: `eRelatedType`, `iRelatedId` (lead, deal, project, etc.)
- `eEscalationType` - ENUM('issue', 'risk', 'blocker', 'opportunity')
- `ePriority` - ENUM('low', 'medium', 'high', 'critical')
- `eSeverity` - ENUM('minor', 'moderate', 'major', 'critical')
- **Workflow:**
  - `iEscalatedBy` - Who escalated
  - `iEscalatedTo` - Who it was escalated to
  - `iCurrentOwnerId` - Current owner
- `eStatus` - ENUM('open', 'acknowledged', 'in_progress', 'resolved', 'closed', 'cancelled')

**Two-Way Workflow:**
- Can escalate up (partner → ROCKEYE)
- Can escalate down (ROCKEYE → partner)
- Track all changes in mod_escalation_history

#### mod_escalation_history
**Purpose:** Audit trail of escalation changes

**Tracks:**
- Status changes
- Owner changes (escalation/de-escalation)
- Comments
- All actions with timestamp and user

---

### 9. Support Module (mod_support)

#### mod_support_tickets
**Purpose:** Support ticket system

**Key Fields:**
- `vTicketNumber` - Unique ticket number (e.g., "TKT-2024-001")
- `iRequesterId` - User who created ticket
- `eCategory` - ENUM('general', 'product', 'lead', 'project', 'billing', 'technical')
- `ePriority` - ENUM('low', 'medium', 'high', 'urgent')
- Polymorphic relations: `iProductId`, `iLeadId`, `iProjectId`
- `iAssignedToId` - Assigned support agent
- `eStatus` - ENUM('open', 'pending', 'in_progress', 'waiting_customer', 'resolved', 'closed')

**Workflow:**
1. Partner creates ticket
2. Auto-assigned or manually assigned to support agent
3. Back-and-forth via comments
4. Resolved → Closed

#### mod_support_ticket_comments
**Purpose:** Ticket conversation thread

**Key Fields:**
- `bIsInternal` - Internal notes (not visible to customer)
- `tAttachments` - JSON array of attachments

#### mod_support_faqs
**Purpose:** Knowledge base / FAQ articles

**Key Fields:**
- `vQuestion`, `tAnswer`
- `vCategory` - Group FAQs
- `tTags` - JSON array for searching
- `iViewCount` - Track popular articles
- `eStatus` - ENUM('draft', 'published', 'archived')

---

## Key Relationships

### User → Partner Company
```
sys_users.iPartnerCompanyId → mod_partners.iId
```
- One partner company has many users
- Users can only belong to one partner company

### Product → Partner (Sharing)
```
mod_product_shares: (iProductId, iPartnerId)
```
- Products can be shared with multiple partners
- Partners can access multiple products

### Lead → Partner (Referral)
```
mod_crm_leads.iPartnerId → mod_partners.iId
```
- Leads can be referred by partners
- Track partner attribution

### Deal → Partner
```
mod_crm_deals.iPartnerId → mod_partners.iId
```
- Deals can involve partners
- Partner co-selling tracking

### Project → Partner
```
mod_projects.iPartnerId → mod_partners.iId
```
- Projects can be partner-specific
- Collaboration workspace

### Role-Based Access Control (RBAC)
```
sys_users → sys_user_roles → sys_roles → sys_role_permissions → sys_permissions
```

---

## Performance Indexes

### Key Indexes Created:
1. **User Authentication:** `idx_user_auth` on (vEmail, vPassword, eStatus)
2. **Product Search:** `idx_product_search` on (vName, eLifecycleStage, eStatus)
3. **Lead Management:** `idx_lead_management` on (eLeadStatus, iOwnerId, dtCreatedAt)
4. **Deal Pipeline:** `idx_deal_pipeline` on (iStageId, eDealStatus, iOwnerId)
5. **Project Activity:** `idx_project_activity` on (eStatus, dtUpdatedAt)
6. **Communication Threads:** `idx_comm_threads` on (iCategoryId, eStatus, dtLastActivityAt)
7. **Support Tickets:** `idx_support_tickets` on (eStatus, ePriority, iAssignedToId)

### All Foreign Keys have indexes automatically

---

## Enums Reference

### User Types
- `rockeye_admin` - ROCKEYE employee
- `partner` - Partner company user

### Statuses (General)
- `active` - Active
- `inactive` - Inactive
- `suspended` - Suspended
- `pending` - Pending approval

### Product Lifecycle (6 States)
- `planning` - Planning phase
- `development` - Under development
- `beta` - Beta/testing
- `production` - Live/GA
- `maintenance` - Maintenance mode
- `eol` - End of life

### Lead Status
- `new` - New lead
- `contacted` - Initial contact made
- `qualified` - Qualified lead
- `unqualified` - Not qualified
- `converted` - Converted to deal
- `lost` - Lost lead

### Deal Status
- `open` - Active deal
- `won` - Closed won
- `lost` - Closed lost

### Project Status
- `active` - Active project
- `on_hold` - On hold
- `completed` - Completed
- `cancelled` - Cancelled
- `archived` - Archived

### Support Ticket Status
- `open` - New ticket
- `pending` - Pending response
- `in_progress` - Being worked on
- `waiting_customer` - Waiting for customer
- `resolved` - Resolved
- `closed` - Closed

---

## Sample Queries

### Get all products shared with a partner
```sql
SELECT p.*, ps.eAccessLevel, ps.dtSharedAt
FROM mod_products p
INNER JOIN mod_product_shares ps ON p.iId = ps.iProductId
WHERE ps.iPartnerId = ? 
  AND ps.eStatus = 'active'
  AND (ps.dExpiresAt IS NULL OR ps.dExpiresAt > CURDATE());
```

### Get user with roles and permissions
```sql
SELECT u.*, 
       GROUP_CONCAT(DISTINCT r.vName) as roles,
       GROUP_CONCAT(DISTINCT p.vKey) as permissions
FROM sys_users u
LEFT JOIN sys_user_roles ur ON u.iId = ur.iUserId
LEFT JOIN sys_roles r ON ur.iRoleId = r.iId
LEFT JOIN sys_role_permissions rp ON r.iId = rp.iRoleId
LEFT JOIN sys_permissions p ON rp.iPermissionId = p.iId
WHERE u.iId = ?
GROUP BY u.iId;
```

### Get partner dashboard statistics
```sql
SELECT 
    (SELECT COUNT(*) FROM mod_products p 
     INNER JOIN mod_product_shares ps ON p.iId = ps.iProductId 
     WHERE ps.iPartnerId = ? AND ps.eStatus = 'active') as product_count,
    (SELECT COUNT(*) FROM mod_projects WHERE iPartnerId = ?) as project_count,
    (SELECT COUNT(*) FROM mod_crm_leads WHERE iPartnerId = ?) as lead_count,
    (SELECT COUNT(*) FROM sys_users WHERE iPartnerCompanyId = ?) as user_count;
```

### Get deal pipeline by stage
```sql
SELECT 
    s.vName as stage_name,
    COUNT(d.iId) as deal_count,
    SUM(d.fAmount) as total_value,
    AVG(d.fAmount) as avg_value
FROM mod_crm_deal_stages s
LEFT JOIN mod_crm_deals d ON s.iId = d.iStageId AND d.eDealStatus = 'open'
GROUP BY s.iId
ORDER BY s.iOrder;
```

---

## Migration Plan

### Phase 1: System Core (Required First)
1. sys_countries
2. sys_states
3. sys_industries
4. sys_users
5. sys_roles
6. sys_permissions
7. sys_role_permissions
8. sys_user_roles
9. sys_settings
10. sys_audit_logs
11. sys_notifications

### Phase 2: Master Data
1. mod_partner_tiers
2. mod_partner_regions
3. mod_product_categories
4. mod_crm_deal_stages

### Phase 3: Core Modules
1. mod_partners
2. mod_partner_contacts
3. mod_products
4. mod_product_lifecycle_history

### Phase 4: Business Modules
1. mod_product_shares
2. mod_product_feedback
3. mod_crm_companies
4. mod_crm_contacts
5. mod_crm_leads
6. mod_crm_deals
7. mod_crm_activities

### Phase 5: Collaboration Modules
1. mod_projects
2. mod_project_members
3. mod_project_messages
4. mod_project_message_comments
5. mod_project_todos
6. mod_project_todo_assignees
7. mod_project_events
8. mod_project_files
9. mod_project_documents
10. mod_project_chats

### Phase 6: Communication & Support
1. mod_communication_categories
2. mod_communication_subcategories
3. mod_communication_threads
4. mod_communication_messages
5. mod_escalations
6. mod_escalation_history
7. mod_support_tickets
8. mod_support_ticket_comments
9. mod_support_faqs

---

## Maintenance Notes

### Regular Maintenance Tasks

1. **Archive old audit logs** (older than 1 year)
2. **Clean up expired product shares** (eStatus = 'expired')
3. **Archive closed deals** (older than 6 months)
4. **Archive completed projects** (older than 3 months)
5. **Delete old notifications** (read, older than 30 days)

### Backup Strategy

1. **Full backup:** Daily at midnight
2. **Incremental backup:** Every 6 hours
3. **Transaction log backup:** Every hour
4. **Retention:** 30 days

---

## Security Considerations

1. **Password Hashing:** Use bcrypt with salt rounds ≥ 10
2. **Sensitive Data:** 
   - Encrypt: vPassword, vTaxId, credit card info (if added)
   - Hash: vEmail (for privacy in logs)
3. **Row-Level Security:** Use partner context in queries
4. **Audit Everything:** Log all CUD operations to sys_audit_logs
5. **Soft Deletes:** Consider adding `dtDeletedAt` for soft deletes

---

**Total Tables:** 50  
**Total Fields:** ~500+  
**Total Relationships:** 75+  
**Estimated DB Size:** ~50 GB after 1 year of operation

---

**Document Version:** 1.0.0  
**Last Updated:** January 29, 2026
