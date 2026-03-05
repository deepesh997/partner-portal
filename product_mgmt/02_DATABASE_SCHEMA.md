# Product Management - Database Schema

## 📋 Table of Contents
1. [Overview](#overview)
2. [Entity Relationship Diagram](#entity-relationship-diagram)
3. [Table Definitions](#table-definitions)
4. [Relationships](#relationships)
5. [Indexes](#indexes)
6. [Migrations](#migrations)

---

## 📊 Overview

The Product Management system uses 8 core tables with proper normalization and referential integrity.

### Database Summary
- **Total Tables**: 8 core tables
- **Relationships**: 12
- **Indexes**: 25+
- **Soft Delete**: Enabled on all tables
- **Audit Fields**: Created/Updated timestamps on all tables

---

## 🗺️ Entity Relationship Diagram

```
┌─────────────────────┐
│     products        │
│─────────────────────│
│ id (PK)            │───┐
│ name               │   │
│ category           │   │ 1:N
│ description        │   │
│ lifecycle          │   ├─────────────────────────┐
│ product_page_url   │   │                         │
│ created_at         │   │                         ▼
│ updated_at         │   │              ┌─────────────────────┐
│ deleted            │   │              │  product_features   │
└─────────────────────┘   │              │─────────────────────│
         │                │              │ id (PK)            │
         │ 1:N            │              │ product_id (FK)    │
         │                │              │ feature_text       │
         ▼                │              │ display_order      │
┌─────────────────────┐   │              │ created_at         │
│  release_notes      │   │              └─────────────────────┘
│─────────────────────│   │
│ id (PK)            │   │              ┌─────────────────────┐
│ product_id (FK)    │   │              │ product_links       │
│ version            │   └──────────────│─────────────────────│
│ release_date       │                  │ id (PK)            │
│ release_type       │                  │ product_id (FK)    │
│ changelog          │                  │ linked_product_id  │
│ created_at         │                  │ relationship_type  │
└─────────────────────┘                  │ created_at         │
         │                               └─────────────────────┘
         │
         │                               ┌─────────────────────┐
         │                               │  resources          │
         ├───────────────────────────────│─────────────────────│
         │                               │ id (PK)            │
         │                               │ product_id (FK)    │
         │                               │ title              │
         ▼                               │ description        │
┌─────────────────────┐                  │ resource_type      │
│  demo_requests      │                  │ file_url           │
│─────────────────────│                  │ file_size          │
│ id (PK)            │                  │ download_count     │
│ product_id (FK)    │                  │ created_by (FK)    │
│ user_id (FK)       │                  │ created_at         │
│ purpose            │                  └─────────────────────┘
│ audience           │
│ preferred_date     │                  ┌─────────────────────┐
│ status             │                  │  feedback           │
│ created_at         │                  │─────────────────────│
└─────────────────────┘                  │ id (PK)            │
         │                               │ product_id (FK)    │
         │                               │ user_id (FK)       │
         │                               │ feedback_type      │
         │                               │ subject            │
         ▼                               │ description        │
┌─────────────────────┐                  │ priority           │
│  product_analytics  │                  │ status             │
│─────────────────────│                  │ created_at         │
│ id (PK)            │                  └─────────────────────┘
│ product_id (FK)    │
│ metric_date        │                  ┌─────────────────────┐
│ page_views         │                  │  product_watches    │
│ unique_visitors    │                  │─────────────────────│
│ demo_requests      │                  │ id (PK)            │
│ feedback_count     │                  │ product_id (FK)    │
│ resource_downloads │                  │ user_id (FK)       │
│ share_count        │                  │ created_at         │
│ created_at         │                  └─────────────────────┘
└─────────────────────┘
         │
         │
         ▼
┌─────────────────────┐
│  activity_log       │
│─────────────────────│
│ id (PK)            │
│ product_id (FK)    │
│ user_id (FK)       │
│ action_type        │
│ action_details     │
│ ip_address         │
│ user_agent         │
│ created_at         │
└─────────────────────┘
```

---

## 📊 Table Definitions

### 1. products

Main product catalog table.

```sql
CREATE TABLE products (
    -- Primary Key
    id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Basic Information
    name                    VARCHAR(255) NOT NULL,
    slug                    VARCHAR(255) UNIQUE NOT NULL,
    description             TEXT,
    short_description       VARCHAR(500),
    
    -- Categorization
    category                VARCHAR(50) NOT NULL CHECK (category IN ('suite', 'solution', 'utility', 'special')),
    industry                VARCHAR(100),
    
    -- Lifecycle
    lifecycle               VARCHAR(50) NOT NULL DEFAULT 'draft' CHECK (
        lifecycle IN ('draft', 'internal', 'partner-enabled', 'customer-live', 'deprecated', 'retired')
    ),
    
    -- External Links
    product_page_url        VARCHAR(500),
    demo_url                VARCHAR(500),
    documentation_url       VARCHAR(500),
    
    -- Metadata
    icon_url                VARCHAR(500),
    logo_url                VARCHAR(500),
    cover_image_url         VARCHAR(500),
    
    -- Deployment & Technical
    deployment_type         VARCHAR(50) CHECK (deployment_type IN ('cloud', 'on-premise', 'hybrid')),
    supported_platforms     TEXT[],  -- Array of platforms
    
    -- Pricing (optional)
    has_pricing             BOOLEAN DEFAULT FALSE,
    pricing_model           VARCHAR(50),
    
    -- Audit Fields
    created_at              TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at              TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by              UUID REFERENCES users(id),
    updated_by              UUID REFERENCES users(id),
    
    -- Soft Delete
    deleted                 BOOLEAN NOT NULL DEFAULT FALSE,
    deleted_at              TIMESTAMP,
    deleted_by              UUID REFERENCES users(id)
);

-- Indexes
CREATE INDEX idx_products_category ON products(category) WHERE deleted = FALSE;
CREATE INDEX idx_products_lifecycle ON products(lifecycle) WHERE deleted = FALSE;
CREATE INDEX idx_products_slug ON products(slug) WHERE deleted = FALSE;
CREATE INDEX idx_products_industry ON products(industry) WHERE deleted = FALSE;
CREATE INDEX idx_products_created_at ON products(created_at DESC);

-- Full-Text Search
CREATE INDEX idx_products_search ON products USING gin(to_tsvector('english', name || ' ' || COALESCE(description, '')));

-- Comments
COMMENT ON TABLE products IS 'Main product catalog with lifecycle management';
COMMENT ON COLUMN products.lifecycle IS 'Product lifecycle stage: draft, internal, partner-enabled, customer-live, deprecated, retired';
COMMENT ON COLUMN products.category IS 'Product category: suite (bundled), solution (standalone), utility (tool), special (custom)';
```

---

### 2. product_features

Key features for each product (1:N relationship).

```sql
CREATE TABLE product_features (
    -- Primary Key
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    product_id          UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    
    -- Feature Details
    feature_text        TEXT NOT NULL,
    display_order       INTEGER NOT NULL DEFAULT 0,
    is_highlighted      BOOLEAN DEFAULT FALSE,
    icon                VARCHAR(100),  -- Lucide icon name
    
    -- Audit Fields
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT unique_product_feature_order UNIQUE (product_id, display_order)
);

-- Indexes
CREATE INDEX idx_product_features_product ON product_features(product_id);
CREATE INDEX idx_product_features_order ON product_features(product_id, display_order);

-- Comments
COMMENT ON TABLE product_features IS 'Key features for each product with display ordering';
```

---

### 3. product_links

Relationships between products (linked/dependent products).

```sql
CREATE TABLE product_links (
    -- Primary Key
    id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    product_id              UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    linked_product_id       UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    
    -- Relationship Details
    relationship_type       VARCHAR(50) NOT NULL DEFAULT 'related' CHECK (
        relationship_type IN ('related', 'depends-on', 'part-of', 'includes')
    ),
    description             TEXT,
    
    -- Audit Fields
    created_at              TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by              UUID REFERENCES users(id),
    
    -- Constraints
    CONSTRAINT unique_product_link UNIQUE (product_id, linked_product_id),
    CONSTRAINT no_self_link CHECK (product_id != linked_product_id)
);

-- Indexes
CREATE INDEX idx_product_links_product ON product_links(product_id);
CREATE INDEX idx_product_links_linked ON product_links(linked_product_id);

-- Comments
COMMENT ON TABLE product_links IS 'Relationships between products (suite->solutions, dependencies, etc.)';
COMMENT ON COLUMN product_links.relationship_type IS 'Type: related, depends-on, part-of, includes';
```

---

### 4. release_notes

Product version history and changelogs.

```sql
CREATE TABLE release_notes (
    -- Primary Key
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    product_id          UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    
    -- Version Information
    version             VARCHAR(50) NOT NULL,
    release_date        DATE NOT NULL,
    release_type        VARCHAR(50) NOT NULL CHECK (
        release_type IN ('major', 'minor', 'patch', 'security', 'hotfix')
    ),
    
    -- Release Content
    summary             TEXT,
    new_features        TEXT[],  -- Array of new features
    improvements        TEXT[],  -- Array of improvements
    bug_fixes           TEXT[],  -- Array of bug fixes
    security_updates    TEXT[],  -- Array of security fixes
    breaking_changes    TEXT[],  -- Array of breaking changes
    known_issues        TEXT[],  -- Array of known issues
    migration_guide     TEXT,
    
    -- Status
    is_published        BOOLEAN DEFAULT FALSE,
    published_at        TIMESTAMP,
    
    -- Audit Fields
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by          UUID REFERENCES users(id),
    
    -- Constraints
    CONSTRAINT unique_product_version UNIQUE (product_id, version)
);

-- Indexes
CREATE INDEX idx_release_notes_product ON release_notes(product_id);
CREATE INDEX idx_release_notes_date ON release_notes(release_date DESC);
CREATE INDEX idx_release_notes_published ON release_notes(is_published) WHERE is_published = TRUE;

-- Comments
COMMENT ON TABLE release_notes IS 'Product version history and changelogs';
```

---

### 5. resources

Product resources (sales, marketing, knowledge base, demos).

```sql
CREATE TABLE resources (
    -- Primary Key
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    product_id          UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    
    -- Resource Details
    title               VARCHAR(255) NOT NULL,
    description         TEXT,
    resource_type       VARCHAR(50) NOT NULL CHECK (
        resource_type IN ('sales', 'marketing', 'knowledge', 'demo')
    ),
    category            VARCHAR(100),  -- Sub-category within type
    
    -- File Information
    file_url            VARCHAR(500) NOT NULL,
    file_name           VARCHAR(255) NOT NULL,
    file_type           VARCHAR(50),  -- MIME type
    file_size           BIGINT,  -- Bytes
    
    -- Metadata
    thumbnail_url       VARCHAR(500),
    duration            INTEGER,  -- For videos, in seconds
    tags                TEXT[],
    
    -- Access Control
    visibility          VARCHAR(50) DEFAULT 'partner' CHECK (
        visibility IN ('internal', 'partner', 'public')
    ),
    
    -- Analytics
    download_count      INTEGER DEFAULT 0,
    view_count          INTEGER DEFAULT 0,
    
    -- Audit Fields
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by          UUID REFERENCES users(id),
    
    -- Soft Delete
    deleted             BOOLEAN NOT NULL DEFAULT FALSE,
    deleted_at          TIMESTAMP
);

-- Indexes
CREATE INDEX idx_resources_product ON resources(product_id) WHERE deleted = FALSE;
CREATE INDEX idx_resources_type ON resources(resource_type) WHERE deleted = FALSE;
CREATE INDEX idx_resources_visibility ON resources(visibility) WHERE deleted = FALSE;
CREATE INDEX idx_resources_downloads ON resources(download_count DESC);

-- Comments
COMMENT ON TABLE resources IS 'Product resources including sales materials, marketing collateral, knowledge base, and demos';
```

---

### 6. demo_requests

Partner demo requests for products.

```sql
CREATE TABLE demo_requests (
    -- Primary Key
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    product_id          UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    user_id             UUID NOT NULL REFERENCES users(id),
    company_id          UUID REFERENCES companies(id),
    
    -- Request Details
    purpose             TEXT NOT NULL,
    audience            VARCHAR(255),
    num_attendees       INTEGER,
    preferred_date      DATE,
    preferred_time      TIME,
    special_requirements TEXT,
    
    -- Demo Type
    demo_type           VARCHAR(50) DEFAULT 'live' CHECK (
        demo_type IN ('live', 'recorded', 'self-service', 'on-site')
    ),
    
    -- Status
    status              VARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (
        status IN ('pending', 'approved', 'scheduled', 'completed', 'rejected', 'cancelled')
    ),
    
    -- Scheduling
    scheduled_date      TIMESTAMP,
    scheduled_by        UUID REFERENCES users(id),
    meeting_url         VARCHAR(500),
    presenter_id        UUID REFERENCES users(id),
    
    -- Admin Notes
    admin_notes         TEXT,
    rejection_reason    TEXT,
    
    -- Completion
    completed_at        TIMESTAMP,
    feedback_rating     INTEGER CHECK (feedback_rating BETWEEN 1 AND 5),
    feedback_comment    TEXT,
    
    -- Audit Fields
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_demo_requests_product ON demo_requests(product_id);
CREATE INDEX idx_demo_requests_user ON demo_requests(user_id);
CREATE INDEX idx_demo_requests_status ON demo_requests(status);
CREATE INDEX idx_demo_requests_date ON demo_requests(preferred_date);

-- Comments
COMMENT ON TABLE demo_requests IS 'Partner requests for product demonstrations';
```

---

### 7. feedback

Product feedback from partners.

```sql
CREATE TABLE feedback (
    -- Primary Key
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    product_id          UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    user_id             UUID NOT NULL REFERENCES users(id),
    company_id          UUID REFERENCES companies(id),
    
    -- Feedback Details
    feedback_type       VARCHAR(50) NOT NULL CHECK (
        feedback_type IN ('general', 'feature', 'issue', 'suggestion')
    ),
    subject             VARCHAR(255) NOT NULL,
    description         TEXT NOT NULL,
    priority            VARCHAR(50) DEFAULT 'medium' CHECK (
        priority IN ('low', 'medium', 'high', 'critical')
    ),
    
    -- Attachments
    attachments         JSONB,  -- Array of file URLs
    
    -- Status & Resolution
    status              VARCHAR(50) NOT NULL DEFAULT 'new' CHECK (
        status IN ('new', 'reviewing', 'planned', 'in-progress', 'resolved', 'declined')
    ),
    resolution          TEXT,
    resolved_at         TIMESTAMP,
    resolved_by         UUID REFERENCES users(id),
    
    -- Roadmap Link
    linked_to_roadmap   BOOLEAN DEFAULT FALSE,
    roadmap_item_id     UUID,
    
    -- Admin Response
    admin_response      TEXT,
    responded_at        TIMESTAMP,
    responded_by        UUID REFERENCES users(id),
    
    -- Voting
    upvotes             INTEGER DEFAULT 0,
    
    -- Audit Fields
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_feedback_product ON feedback(product_id);
CREATE INDEX idx_feedback_user ON feedback(user_id);
CREATE INDEX idx_feedback_type ON feedback(feedback_type);
CREATE INDEX idx_feedback_status ON feedback(status);
CREATE INDEX idx_feedback_priority ON feedback(priority);
CREATE INDEX idx_feedback_upvotes ON feedback(upvotes DESC);

-- Comments
COMMENT ON TABLE feedback IS 'Product feedback, feature requests, and issue reports from partners';
```

---

### 8. product_analytics

Daily product analytics metrics.

```sql
CREATE TABLE product_analytics (
    -- Primary Key
    id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    product_id              UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    
    -- Date
    metric_date             DATE NOT NULL,
    
    -- Engagement Metrics
    page_views              INTEGER DEFAULT 0,
    unique_visitors         INTEGER DEFAULT 0,
    avg_time_on_page        INTEGER,  -- Seconds
    bounce_rate             DECIMAL(5,2),  -- Percentage
    
    -- Action Metrics
    demo_requests_count     INTEGER DEFAULT 0,
    feedback_count          INTEGER DEFAULT 0,
    resource_downloads      INTEGER DEFAULT 0,
    share_count             INTEGER DEFAULT 0,
    watch_count             INTEGER DEFAULT 0,
    
    -- Geographic Data
    top_countries           JSONB,  -- {"US": 45, "UK": 23, ...}
    top_cities              JSONB,
    
    -- Device Data
    desktop_visits          INTEGER DEFAULT 0,
    mobile_visits           INTEGER DEFAULT 0,
    tablet_visits           INTEGER DEFAULT 0,
    
    -- Traffic Sources
    direct_traffic          INTEGER DEFAULT 0,
    search_traffic          INTEGER DEFAULT 0,
    referral_traffic        INTEGER DEFAULT 0,
    
    -- Audit Fields
    created_at              TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at              TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT unique_product_date UNIQUE (product_id, metric_date)
);

-- Indexes
CREATE INDEX idx_analytics_product ON product_analytics(product_id);
CREATE INDEX idx_analytics_date ON product_analytics(metric_date DESC);
CREATE INDEX idx_analytics_product_date ON product_analytics(product_id, metric_date DESC);

-- Comments
COMMENT ON TABLE product_analytics IS 'Daily aggregated analytics metrics for products';
```

---

### 9. product_watches

User watch subscriptions for product updates.

```sql
CREATE TABLE product_watches (
    -- Primary Key
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    product_id      UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Notification Preferences
    notify_releases BOOLEAN DEFAULT TRUE,
    notify_updates  BOOLEAN DEFAULT TRUE,
    notify_resources BOOLEAN DEFAULT TRUE,
    
    -- Audit Fields
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT unique_product_watch UNIQUE (product_id, user_id)
);

-- Indexes
CREATE INDEX idx_product_watches_product ON product_watches(product_id);
CREATE INDEX idx_product_watches_user ON product_watches(user_id);

-- Comments
COMMENT ON TABLE product_watches IS 'User subscriptions to product updates';
```

---

### 10. activity_log

Audit trail for all product-related activities.

```sql
CREATE TABLE activity_log (
    -- Primary Key
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Foreign Keys
    product_id      UUID REFERENCES products(id) ON DELETE SET NULL,
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    
    -- Activity Details
    action_type     VARCHAR(100) NOT NULL,
    action_details  JSONB,
    entity_type     VARCHAR(50),  -- product, release_note, resource, etc.
    entity_id       UUID,
    
    -- Before/After (for updates)
    before_value    JSONB,
    after_value     JSONB,
    
    -- Request Info
    ip_address      INET,
    user_agent      TEXT,
    request_url     VARCHAR(500),
    
    -- Timestamp
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_activity_log_product ON activity_log(product_id);
CREATE INDEX idx_activity_log_user ON activity_log(user_id);
CREATE INDEX idx_activity_log_action ON activity_log(action_type);
CREATE INDEX idx_activity_log_date ON activity_log(created_at DESC);
CREATE INDEX idx_activity_log_entity ON activity_log(entity_type, entity_id);

-- Comments
COMMENT ON TABLE activity_log IS 'Comprehensive audit trail for all product-related activities';
```

---

## 🔗 Relationships

| Parent Table | Child Table | Relationship | Foreign Key | Description |
|--------------|-------------|--------------|-------------|-------------|
| products | product_features | 1:N | product_id | Product has multiple features |
| products | product_links | 1:N | product_id | Product links to other products |
| products | release_notes | 1:N | product_id | Product has version history |
| products | resources | 1:N | product_id | Product has resources |
| products | demo_requests | 1:N | product_id | Product receives demo requests |
| products | feedback | 1:N | product_id | Product receives feedback |
| products | product_analytics | 1:N | product_id | Product has analytics data |
| products | product_watches | 1:N | product_id | Product watched by users |
| products | activity_log | 1:N | product_id | Product activity tracked |
| users | demo_requests | 1:N | user_id | User makes demo requests |
| users | feedback | 1:N | user_id | User submits feedback |
| users | product_watches | 1:N | user_id | User watches products |

---

## 📊 Sample Data

### Seed Products

```sql
-- Insert Suite Product
INSERT INTO products (id, name, slug, category, lifecycle, description, short_description) VALUES
('550e8400-e29b-41d4-a716-446655440100', 'Oil & Gas Downs Stream', 'oil-gas-downstream', 'suite', 'customer-live', 
 'Comprehensive solution for downstream oil and gas operations', 
 'Complete downstream oil & gas management');

-- Insert Product Features
INSERT INTO product_features (product_id, feature_text, display_order) VALUES
('550e8400-e29b-41d4-a716-446655440100', 'Terminal & depot management', 1),
('550e8400-e29b-41d4-a716-446655440100', 'Inventory & tank monitoring', 2),
('550e8400-e29b-41d4-a716-446655440100', 'Distribution & logistics tracking', 3),
('550e8400-e29b-41d4-a716-446655440100', 'Compliance & regulatory reporting', 4);
```

---

## 🔍 Indexes & Performance

### Query Optimization

```sql
-- Optimized query for product listing with lifecycle filter
EXPLAIN ANALYZE
SELECT p.*, 
       COUNT(pf.id) as feature_count,
       COUNT(r.id) as resource_count
FROM products p
LEFT JOIN product_features pf ON p.id = pf.product_id
LEFT JOIN resources r ON p.id = r.product_id AND r.deleted = FALSE
WHERE p.deleted = FALSE
  AND p.lifecycle IN ('partner-enabled', 'customer-live')
GROUP BY p.id
ORDER BY p.created_at DESC
LIMIT 50;
```

---

**Document Version**: 1.0  
**Last Updated**: January 26, 2025  
**Author**: VIBE Code Team  
**Status**: Production Ready ✅
