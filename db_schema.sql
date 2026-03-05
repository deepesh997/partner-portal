-- ============================================================================
-- ROCKEYE Partner Portal CRM - Database Schema
-- Version: 2.0.0 (Corrected)
-- Created: January 29, 2026
-- 
-- Naming Conventions:
-- - System tables: sys_ prefix
-- - Module tables: mod_ prefix
-- - Field prefixes:
--   * i = integer (iId, iUserId)
--   * v = varchar (vFirstName, vEmail)
--   * t = text (tDescription, tContent)
--   * dt = datetime (dtCreatedAt, dtUpdatedAt)
--   * d = date (dBirthDate, dDueDate)
--   * f = decimal/float (fAmount, fPercentage)
--   * e = enum (eStatus, eType)
--   * b = boolean (bIsActive)
-- ============================================================================

-- ============================================================================
-- SYSTEM CORE TABLES (sys_)
-- ============================================================================

-- System Modules (for permissions)
CREATE TABLE sys_modules (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vKey VARCHAR(50) NOT NULL UNIQUE COMMENT 'e.g., products, partners, users',
    vName VARCHAR(100) NOT NULL,
    tDescription TEXT NULL,
    vIcon VARCHAR(50) NULL COMMENT 'Lucide icon name',
    iOrder INT NOT NULL DEFAULT 0,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_key (vKey),
    INDEX idx_order (iOrder),
    INDEX idx_status (eStatus)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Module Actions (for permissions)
CREATE TABLE sys_module_actions (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vKey VARCHAR(50) NOT NULL UNIQUE COMMENT 'e.g., view, create, edit, delete',
    vName VARCHAR(100) NOT NULL,
    tDescription TEXT NULL,
    iOrder INT NOT NULL DEFAULT 0,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_key (vKey),
    INDEX idx_order (iOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Module Permissions (combines modules + actions)
CREATE TABLE sys_module_permissions (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iModuleId INT UNSIGNED NOT NULL,
    iActionId INT UNSIGNED NOT NULL,
    vDisplayName VARCHAR(200) NULL COMMENT 'e.g., View Products, Create Partner',
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_module_action (iModuleId, iActionId),
    INDEX idx_module (iModuleId),
    INDEX idx_action (iActionId),
    FOREIGN KEY (iModuleId) REFERENCES sys_modules(iId) ON DELETE CASCADE,
    FOREIGN KEY (iActionId) REFERENCES sys_module_actions(iId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Roles
CREATE TABLE sys_roles (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vKey VARCHAR(100) NOT NULL UNIQUE,
    vName VARCHAR(100) NOT NULL,
    tDescription TEXT NULL,
    eType ENUM('system', 'custom') NOT NULL DEFAULT 'custom',
    eUserType ENUM('rockeye_admin', 'partner') NOT NULL,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    INDEX idx_key (vKey),
    INDEX idx_type (eType),
    INDEX idx_user_type (eUserType),
    INDEX idx_status (eStatus)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Role-Module Permission mapping
CREATE TABLE sys_role_module_permissions (
    iRoleId INT UNSIGNED NOT NULL,
    iModulePermissionId INT UNSIGNED NOT NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (iRoleId, iModulePermissionId),
    INDEX idx_role (iRoleId),
    INDEX idx_permission (iModulePermissionId),
    FOREIGN KEY (iRoleId) REFERENCES sys_roles(iId) ON DELETE CASCADE,
    FOREIGN KEY (iModulePermissionId) REFERENCES sys_module_permissions(iId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Partner Companies (must be before users)
CREATE TABLE mod_partners (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vCompanyName VARCHAR(255) NOT NULL,
    vLegalName VARCHAR(255) NULL,
    vEmail VARCHAR(255) NULL,
    vPhone VARCHAR(20) NULL,
    vWebsite VARCHAR(255) NULL,
    vLogo VARCHAR(500) NULL,
    iTierId INT UNSIGNED NULL,
    iRegionId INT UNSIGNED NULL,
    iIndustryId INT UNSIGNED NULL,
    vTaxId VARCHAR(50) NULL,
    
    -- Address
    vAddressLine1 VARCHAR(255) NULL,
    vAddressLine2 VARCHAR(255) NULL,
    vCity VARCHAR(100) NULL,
    iStateId INT UNSIGNED NULL,
    iCountryId INT UNSIGNED NULL,
    vPostalCode VARCHAR(20) NULL,
    
    -- Business details
    dEstablishedDate DATE NULL,
    iEmployeeCount INT NULL,
    fAnnualRevenue DECIMAL(15,2) NULL,
    
    -- Partnership details
    dPartnerSince DATE NULL,
    vPartnerCode VARCHAR(50) UNIQUE NULL,
    eStatus ENUM('active', 'inactive', 'pending', 'suspended') NOT NULL DEFAULT 'pending',
    
    -- Metadata
    tNotes TEXT NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    iUpdatedBy INT UNSIGNED NULL,
    
    INDEX idx_company_name (vCompanyName),
    INDEX idx_tier (iTierId),
    INDEX idx_region (iRegionId),
    INDEX idx_status (eStatus),
    INDEX idx_partner_code (vPartnerCode)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Users
CREATE TABLE sys_users (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vEmail VARCHAR(255) NOT NULL UNIQUE,
    vPassword VARCHAR(255) NOT NULL,
    vFirstName VARCHAR(100) NOT NULL,
    vLastName VARCHAR(100) NOT NULL,
    vFullName VARCHAR(200) GENERATED ALWAYS AS (CONCAT(vFirstName, ' ', vLastName)) STORED,
    vAvatar VARCHAR(500) NULL,
    eUserType ENUM('rockeye_admin', 'partner') NOT NULL DEFAULT 'partner',
    eStatus ENUM('active', 'inactive', 'suspended') NOT NULL DEFAULT 'active',
    iPartnerCompanyId INT UNSIGNED NULL,
    vPhone VARCHAR(20) NULL,
    vJobTitle VARCHAR(100) NULL,
    dtLastLogin DATETIME NULL,
    dtEmailVerifiedAt DATETIME NULL,
    vResetToken VARCHAR(255) NULL,
    dtResetTokenExpiry DATETIME NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    iUpdatedBy INT UNSIGNED NULL,
    INDEX idx_email (vEmail),
    INDEX idx_user_type (eUserType),
    INDEX idx_status (eStatus),
    INDEX idx_partner_company (iPartnerCompanyId),
    FOREIGN KEY (iPartnerCompanyId) REFERENCES mod_partners(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iUpdatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Update foreign keys for roles and partners
ALTER TABLE sys_roles 
    ADD CONSTRAINT fk_role_created_by FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL;

ALTER TABLE mod_partners
    ADD CONSTRAINT fk_partner_created_by FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL,
    ADD CONSTRAINT fk_partner_updated_by FOREIGN KEY (iUpdatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL;

-- User-Role mapping
CREATE TABLE sys_user_roles (
    iUserId INT UNSIGNED NOT NULL,
    iRoleId INT UNSIGNED NOT NULL,
    dtAssignedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    iAssignedBy INT UNSIGNED NULL,
    PRIMARY KEY (iUserId, iRoleId),
    INDEX idx_user (iUserId),
    INDEX idx_role (iRoleId),
    FOREIGN KEY (iUserId) REFERENCES sys_users(iId) ON DELETE CASCADE,
    FOREIGN KEY (iRoleId) REFERENCES sys_roles(iId) ON DELETE CASCADE,
    FOREIGN KEY (iAssignedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Setting Categories
CREATE TABLE sys_setting_categories (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vKey VARCHAR(50) NOT NULL UNIQUE,
    vName VARCHAR(100) NOT NULL,
    iOrder INT NOT NULL DEFAULT 0,
    INDEX idx_key (vKey),
    INDEX idx_order (iOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- System settings
CREATE TABLE sys_settings (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vKey VARCHAR(100) NOT NULL UNIQUE,
    vValue TEXT NULL,
    vLabel VARCHAR(200) NOT NULL,
    tDescription TEXT NULL,
    iCategoryId INT UNSIGNED NOT NULL,
    eType ENUM('string', 'number', 'boolean', 'json') NOT NULL DEFAULT 'string',
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iUpdatedBy INT UNSIGNED NULL,
    INDEX idx_key (vKey),
    INDEX idx_category (iCategoryId),
    FOREIGN KEY (iCategoryId) REFERENCES sys_setting_categories(iId) ON DELETE CASCADE,
    FOREIGN KEY (iUpdatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Audit logs
CREATE TABLE sys_audit_logs (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iUserId INT UNSIGNED NULL,
    vAction VARCHAR(100) NOT NULL COMMENT 'e.g., create, update, delete, login',
    vEntityType VARCHAR(100) NOT NULL COMMENT 'e.g., product, user, partner',
    iEntityId INT UNSIGNED NULL,
    tOldData JSON NULL,
    tNewData JSON NULL,
    vIpAddress VARCHAR(45) NULL,
    vUserAgent TEXT NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user (iUserId),
    INDEX idx_action (vAction),
    INDEX idx_entity (vEntityType, iEntityId),
    INDEX idx_created_at (dtCreatedAt),
    FOREIGN KEY (iUserId) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Notifications
CREATE TABLE sys_notifications (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iUserId INT UNSIGNED NOT NULL,
    vTitle VARCHAR(255) NOT NULL,
    tMessage TEXT NOT NULL,
    eType ENUM('info', 'success', 'warning', 'error') NOT NULL DEFAULT 'info',
    vEntityType VARCHAR(100) NULL,
    iEntityId INT UNSIGNED NULL,
    vActionUrl VARCHAR(500) NULL,
    bIsRead TINYINT(1) NOT NULL DEFAULT 0,
    dtReadAt DATETIME NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user (iUserId),
    INDEX idx_read (bIsRead),
    INDEX idx_created_at (dtCreatedAt),
    FOREIGN KEY (iUserId) REFERENCES sys_users(iId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- MASTER DATA TABLES (sys_)
-- ============================================================================

-- Countries
CREATE TABLE sys_countries (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vCode VARCHAR(3) NOT NULL UNIQUE COMMENT 'ISO 3166-1 alpha-3',
    vName VARCHAR(100) NOT NULL,
    vPhoneCode VARCHAR(10) NULL,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    INDEX idx_code (vCode),
    INDEX idx_name (vName)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- States/Provinces
CREATE TABLE sys_states (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iCountryId INT UNSIGNED NOT NULL,
    vCode VARCHAR(10) NULL,
    vName VARCHAR(100) NOT NULL,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    INDEX idx_country (iCountryId),
    INDEX idx_name (vName),
    FOREIGN KEY (iCountryId) REFERENCES sys_countries(iId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Industries
CREATE TABLE sys_industries (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(100) NOT NULL,
    tDescription TEXT NULL,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    INDEX idx_name (vName)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- PARTNER MANAGEMENT MODULE (mod_partners)
-- ============================================================================

-- Partner Tiers master
CREATE TABLE mod_partner_tiers (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vKey VARCHAR(50) NOT NULL UNIQUE COMMENT 'platinum, gold, silver, referral',
    vName VARCHAR(100) NOT NULL,
    tDescription TEXT NULL,
    vColor VARCHAR(7) NOT NULL COMMENT 'Hex color code',
    iMinRevenue DECIMAL(15,2) NULL COMMENT 'Minimum annual revenue',
    iMaxRevenue DECIMAL(15,2) NULL COMMENT 'Maximum annual revenue',
    iOrder INT NOT NULL DEFAULT 0,
    tBenefits JSON NULL COMMENT 'Array of benefits',
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_key (vKey),
    INDEX idx_order (iOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Partner Regions master
CREATE TABLE mod_partner_regions (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(100) NOT NULL,
    vCode VARCHAR(20) NULL,
    tDescription TEXT NULL,
    tCountries JSON NULL COMMENT 'Array of country codes',
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_name (vName),
    INDEX idx_code (vCode)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add foreign keys to mod_partners
ALTER TABLE mod_partners
    ADD CONSTRAINT fk_partner_tier FOREIGN KEY (iTierId) REFERENCES mod_partner_tiers(iId) ON DELETE SET NULL,
    ADD CONSTRAINT fk_partner_region FOREIGN KEY (iRegionId) REFERENCES mod_partner_regions(iId) ON DELETE SET NULL,
    ADD CONSTRAINT fk_partner_industry FOREIGN KEY (iIndustryId) REFERENCES sys_industries(iId) ON DELETE SET NULL,
    ADD CONSTRAINT fk_partner_state FOREIGN KEY (iStateId) REFERENCES sys_states(iId) ON DELETE SET NULL,
    ADD CONSTRAINT fk_partner_country FOREIGN KEY (iCountryId) REFERENCES sys_countries(iId) ON DELETE SET NULL;

-- Partner tier history
CREATE TABLE mod_partner_tier_history (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iPartnerId INT UNSIGNED NOT NULL,
    iOldTierId INT UNSIGNED NULL,
    iNewTierId INT UNSIGNED NOT NULL,
    vReason TEXT NULL,
    dtChangedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    iChangedBy INT UNSIGNED NULL,
    INDEX idx_partner (iPartnerId),
    INDEX idx_changed_at (dtChangedAt),
    FOREIGN KEY (iPartnerId) REFERENCES mod_partners(iId) ON DELETE CASCADE,
    FOREIGN KEY (iOldTierId) REFERENCES mod_partner_tiers(iId) ON DELETE SET NULL,
    FOREIGN KEY (iNewTierId) REFERENCES mod_partner_tiers(iId) ON DELETE CASCADE,
    FOREIGN KEY (iChangedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Partner Contacts
CREATE TABLE mod_partner_contacts (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iPartnerId INT UNSIGNED NOT NULL,
    vFirstName VARCHAR(100) NOT NULL,
    vLastName VARCHAR(100) NOT NULL,
    vEmail VARCHAR(255) NOT NULL,
    vPhone VARCHAR(20) NULL,
    vJobTitle VARCHAR(100) NULL,
    bIsPrimary TINYINT(1) NOT NULL DEFAULT 0,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_partner (iPartnerId),
    INDEX idx_email (vEmail),
    INDEX idx_primary (bIsPrimary),
    FOREIGN KEY (iPartnerId) REFERENCES mod_partners(iId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- PRODUCT MODULE (mod_products)
-- ============================================================================

-- Product Categories
CREATE TABLE mod_product_categories (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(100) NOT NULL,
    vSlug VARCHAR(100) NOT NULL UNIQUE,
    tDescription TEXT NULL,
    iParentId INT UNSIGNED NULL,
    iOrder INT NOT NULL DEFAULT 0,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    INDEX idx_slug (vSlug),
    INDEX idx_parent (iParentId),
    INDEX idx_order (iOrder),
    FOREIGN KEY (iParentId) REFERENCES mod_product_categories(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Products
CREATE TABLE mod_products (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(255) NOT NULL,
    vSlug VARCHAR(255) NOT NULL UNIQUE,
    tDescription TEXT NULL,
    tFeatures JSON NULL COMMENT 'Array of features',
    iCategoryId INT UNSIGNED NULL,
    
    -- Lifecycle (6 states)
    eLifecycleStage ENUM('planning', 'development', 'beta', 'production', 'maintenance', 'eol') NOT NULL DEFAULT 'planning',
    
    -- Versioning
    vVersion VARCHAR(50) NULL,
    dReleaseDate DATE NULL,
    dEndOfLifeDate DATE NULL,
    
    -- Pricing
    fPrice DECIMAL(15,2) NULL,
    vPricingModel VARCHAR(50) NULL COMMENT 'e.g., subscription, one-time, usage-based',
    
    -- Media
    vThumbnail VARCHAR(500) NULL,
    tImages JSON NULL COMMENT 'Array of image URLs',
    tDocuments JSON NULL COMMENT 'Array of document URLs',
    
    -- Metadata
    vSKU VARCHAR(100) UNIQUE NULL,
    tTags JSON NULL COMMENT 'Array of tags',
    eStatus ENUM('active', 'inactive', 'archived') NOT NULL DEFAULT 'active',
    eVisibility ENUM('public', 'private', 'partners_only') NOT NULL DEFAULT 'partners_only',
    
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    iUpdatedBy INT UNSIGNED NULL,
    
    INDEX idx_slug (vSlug),
    INDEX idx_name (vName),
    INDEX idx_category (iCategoryId),
    INDEX idx_lifecycle (eLifecycleStage),
    INDEX idx_status (eStatus),
    INDEX idx_sku (vSKU),
    FOREIGN KEY (iCategoryId) REFERENCES mod_product_categories(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iUpdatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Product lifecycle history
CREATE TABLE mod_product_lifecycle_history (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iProductId INT UNSIGNED NOT NULL,
    eOldStage ENUM('planning', 'development', 'beta', 'production', 'maintenance', 'eol') NULL,
    eNewStage ENUM('planning', 'development', 'beta', 'production', 'maintenance', 'eol') NOT NULL,
    tNotes TEXT NULL,
    dtChangedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    iChangedBy INT UNSIGNED NULL,
    INDEX idx_product (iProductId),
    INDEX idx_changed_at (dtChangedAt),
    FOREIGN KEY (iProductId) REFERENCES mod_products(iId) ON DELETE CASCADE,
    FOREIGN KEY (iChangedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Product shares
CREATE TABLE mod_product_shares (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iProductId INT UNSIGNED NOT NULL,
    iPartnerId INT UNSIGNED NOT NULL,
    iSharedByUserId INT UNSIGNED NOT NULL,
    eAccessLevel ENUM('view', 'download', 'feedback') NOT NULL DEFAULT 'view',
    dExpiresAt DATE NULL,
    eStatus ENUM('active', 'expired', 'revoked') NOT NULL DEFAULT 'active',
    dtSharedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtLastAccessedAt DATETIME NULL,
    INDEX idx_product (iProductId),
    INDEX idx_partner (iPartnerId),
    INDEX idx_status (eStatus),
    UNIQUE KEY unique_product_partner (iProductId, iPartnerId),
    FOREIGN KEY (iProductId) REFERENCES mod_products(iId) ON DELETE CASCADE,
    FOREIGN KEY (iPartnerId) REFERENCES mod_partners(iId) ON DELETE CASCADE,
    FOREIGN KEY (iSharedByUserId) REFERENCES sys_users(iId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Product feedback
CREATE TABLE mod_product_feedback (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iProductId INT UNSIGNED NOT NULL,
    iUserId INT UNSIGNED NOT NULL,
    iPartnerId INT UNSIGNED NULL,
    vTitle VARCHAR(255) NOT NULL,
    tFeedback TEXT NOT NULL,
    eFeedbackType ENUM('bug', 'feature', 'improvement', 'question', 'other') NOT NULL,
    ePriority ENUM('low', 'medium', 'high') NOT NULL DEFAULT 'medium',
    eStatus ENUM('open', 'reviewing', 'planned', 'in_progress', 'completed', 'closed') NOT NULL DEFAULT 'open',
    iRating INT NULL COMMENT '1-5 rating',
    tAttachments JSON NULL,
    tResponse TEXT NULL,
    iRespondedBy INT UNSIGNED NULL,
    dtRespondedAt DATETIME NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_product (iProductId),
    INDEX idx_user (iUserId),
    INDEX idx_partner (iPartnerId),
    INDEX idx_type (eFeedbackType),
    INDEX idx_status (eStatus),
    FOREIGN KEY (iProductId) REFERENCES mod_products(iId) ON DELETE CASCADE,
    FOREIGN KEY (iUserId) REFERENCES sys_users(iId) ON DELETE CASCADE,
    FOREIGN KEY (iPartnerId) REFERENCES mod_partners(iId) ON DELETE SET NULL,
    FOREIGN KEY (iRespondedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- OPERATIONS/CRM MODULE (mod_crm)
-- ============================================================================

-- CRM Companies
CREATE TABLE mod_crm_companies (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(255) NOT NULL,
    vWebsite VARCHAR(255) NULL,
    vEmail VARCHAR(255) NULL,
    vPhone VARCHAR(20) NULL,
    iIndustryId INT UNSIGNED NULL,
    iEmployeeCount INT NULL,
    fAnnualRevenue DECIMAL(15,2) NULL,
    
    -- Address
    vAddressLine1 VARCHAR(255) NULL,
    vAddressLine2 VARCHAR(255) NULL,
    vCity VARCHAR(100) NULL,
    iStateId INT UNSIGNED NULL,
    iCountryId INT UNSIGNED NULL,
    vPostalCode VARCHAR(20) NULL,
    
    -- Assignment
    iOwnerId INT UNSIGNED NULL,
    
    tNotes TEXT NULL,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    
    INDEX idx_name (vName),
    INDEX idx_owner (iOwnerId),
    INDEX idx_status (eStatus),
    FOREIGN KEY (iIndustryId) REFERENCES sys_industries(iId) ON DELETE SET NULL,
    FOREIGN KEY (iStateId) REFERENCES sys_states(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCountryId) REFERENCES sys_countries(iId) ON DELETE SET NULL,
    FOREIGN KEY (iOwnerId) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- CRM Contacts
CREATE TABLE mod_crm_contacts (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vFirstName VARCHAR(100) NOT NULL,
    vLastName VARCHAR(100) NOT NULL,
    vEmail VARCHAR(255) NULL,
    vPhone VARCHAR(20) NULL,
    vMobile VARCHAR(20) NULL,
    vJobTitle VARCHAR(100) NULL,
    iCompanyId INT UNSIGNED NULL,
    
    -- Social
    vLinkedIn VARCHAR(255) NULL,
    vTwitter VARCHAR(255) NULL,
    
    -- Assignment
    iOwnerId INT UNSIGNED NULL,
    
    tNotes TEXT NULL,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    
    INDEX idx_name (vFirstName, vLastName),
    INDEX idx_email (vEmail),
    INDEX idx_company (iCompanyId),
    INDEX idx_owner (iOwnerId),
    FOREIGN KEY (iCompanyId) REFERENCES mod_crm_companies(iId) ON DELETE SET NULL,
    FOREIGN KEY (iOwnerId) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- CRM Lead Sources
CREATE TABLE mod_crm_lead_sources (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(100) NOT NULL,
    vKey VARCHAR(50) NOT NULL UNIQUE,
    iOrder INT NOT NULL DEFAULT 0,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    INDEX idx_key (vKey),
    INDEX idx_order (iOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- CRM Leads
CREATE TABLE mod_crm_leads (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vFirstName VARCHAR(100) NOT NULL,
    vLastName VARCHAR(100) NOT NULL,
    vEmail VARCHAR(255) NOT NULL,
    vPhone VARCHAR(20) NULL,
    vCompanyName VARCHAR(255) NULL,
    vJobTitle VARCHAR(100) NULL,
    
    -- Lead details
    iLeadSourceId INT UNSIGNED NULL,
    eLeadStatus ENUM('new', 'contacted', 'qualified', 'unqualified', 'converted', 'lost') NOT NULL DEFAULT 'new',
    iLeadScore INT NULL COMMENT '0-100 lead score',
    
    -- Interest
    iInterestedProductId INT UNSIGNED NULL,
    fEstimatedValue DECIMAL(15,2) NULL,
    dExpectedCloseDate DATE NULL,
    
    -- Assignment
    iOwnerId INT UNSIGNED NULL,
    iPartnerId INT UNSIGNED NULL,
    
    -- Conversion
    iConvertedContactId INT UNSIGNED NULL,
    iConvertedDealId INT UNSIGNED NULL,
    dtConvertedAt DATETIME NULL,
    
    tNotes TEXT NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    
    INDEX idx_email (vEmail),
    INDEX idx_name (vFirstName, vLastName),
    INDEX idx_status (eLeadStatus),
    INDEX idx_source (iLeadSourceId),
    INDEX idx_owner (iOwnerId),
    INDEX idx_partner (iPartnerId),
    INDEX idx_product (iInterestedProductId),
    FOREIGN KEY (iLeadSourceId) REFERENCES mod_crm_lead_sources(iId) ON DELETE SET NULL,
    FOREIGN KEY (iOwnerId) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iPartnerId) REFERENCES mod_partners(iId) ON DELETE SET NULL,
    FOREIGN KEY (iInterestedProductId) REFERENCES mod_products(iId) ON DELETE SET NULL,
    FOREIGN KEY (iConvertedContactId) REFERENCES mod_crm_contacts(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Deal Stages
CREATE TABLE mod_crm_deal_stages (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(100) NOT NULL,
    vKey VARCHAR(50) NOT NULL UNIQUE,
    iOrder INT NOT NULL DEFAULT 0,
    fProbability DECIMAL(5,2) NOT NULL DEFAULT 0.00 COMMENT 'Win probability %',
    vColor VARCHAR(7) NULL,
    bIsWon TINYINT(1) NOT NULL DEFAULT 0,
    bIsLost TINYINT(1) NOT NULL DEFAULT 0,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    INDEX idx_key (vKey),
    INDEX idx_order (iOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- CRM Deals
CREATE TABLE mod_crm_deals (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(255) NOT NULL,
    iContactId INT UNSIGNED NULL,
    iCompanyId INT UNSIGNED NULL,
    iStageId INT UNSIGNED NOT NULL,
    fAmount DECIMAL(15,2) NOT NULL DEFAULT 0.00,
    fProbability DECIMAL(5,2) NULL,
    dExpectedCloseDate DATE NULL,
    dActualCloseDate DATE NULL,
    
    -- Products
    tProductIds JSON NULL COMMENT 'Array of product IDs',
    
    -- Assignment
    iOwnerId INT UNSIGNED NULL,
    iPartnerId INT UNSIGNED NULL,
    
    -- Status
    eDealStatus ENUM('open', 'won', 'lost') NOT NULL DEFAULT 'open',
    vLostReason VARCHAR(255) NULL,
    
    tNotes TEXT NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    
    INDEX idx_name (vName),
    INDEX idx_contact (iContactId),
    INDEX idx_company (iCompanyId),
    INDEX idx_stage (iStageId),
    INDEX idx_status (eDealStatus),
    INDEX idx_owner (iOwnerId),
    INDEX idx_partner (iPartnerId),
    FOREIGN KEY (iContactId) REFERENCES mod_crm_contacts(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCompanyId) REFERENCES mod_crm_companies(iId) ON DELETE SET NULL,
    FOREIGN KEY (iStageId) REFERENCES mod_crm_deal_stages(iId) ON DELETE RESTRICT,
    FOREIGN KEY (iOwnerId) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iPartnerId) REFERENCES mod_partners(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Activity Types
CREATE TABLE mod_crm_activity_types (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(100) NOT NULL,
    vKey VARCHAR(50) NOT NULL UNIQUE,
    vIcon VARCHAR(50) NULL,
    iOrder INT NOT NULL DEFAULT 0,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    INDEX idx_key (vKey),
    INDEX idx_order (iOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- CRM Activities
CREATE TABLE mod_crm_activities (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iActivityTypeId INT UNSIGNED NOT NULL,
    vSubject VARCHAR(255) NULL,
    tDescription TEXT NULL,
    
    -- Related entity
    eRelatedType ENUM('lead', 'contact', 'company', 'deal') NOT NULL,
    iRelatedId INT UNSIGNED NOT NULL,
    
    -- Scheduled activities
    dtScheduledAt DATETIME NULL,
    dtCompletedAt DATETIME NULL,
    eStatus ENUM('pending', 'completed', 'cancelled') NULL,
    
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    
    INDEX idx_related (eRelatedType, iRelatedId),
    INDEX idx_type (iActivityTypeId),
    INDEX idx_scheduled (dtScheduledAt),
    INDEX idx_status (eStatus),
    FOREIGN KEY (iActivityTypeId) REFERENCES mod_crm_activity_types(iId) ON DELETE RESTRICT,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- PROJECT MODULE (mod_projects)
-- ============================================================================

-- Projects
CREATE TABLE mod_projects (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(255) NOT NULL,
    vSlug VARCHAR(255) NOT NULL UNIQUE,
    tDescription TEXT NULL,
    vColor VARCHAR(7) NULL,
    
    -- Relationships
    iPartnerId INT UNSIGNED NULL,
    iDealId INT UNSIGNED NULL,
    
    -- Dates
    dStartDate DATE NULL,
    dEndDate DATE NULL,
    
    -- Status
    eStatus ENUM('active', 'on_hold', 'completed', 'cancelled', 'archived') NOT NULL DEFAULT 'active',
    iProgress INT NOT NULL DEFAULT 0,
    
    -- Settings
    bEnableMessageBoard TINYINT(1) NOT NULL DEFAULT 1,
    bEnableTodos TINYINT(1) NOT NULL DEFAULT 1,
    bEnableSchedule TINYINT(1) NOT NULL DEFAULT 1,
    bEnableFiles TINYINT(1) NOT NULL DEFAULT 1,
    bEnableDocuments TINYINT(1) NOT NULL DEFAULT 1,
    bEnableChat TINYINT(1) NOT NULL DEFAULT 1,
    
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    
    INDEX idx_slug (vSlug),
    INDEX idx_name (vName),
    INDEX idx_partner (iPartnerId),
    INDEX idx_deal (iDealId),
    INDEX idx_status (eStatus),
    FOREIGN KEY (iPartnerId) REFERENCES mod_partners(iId) ON DELETE SET NULL,
    FOREIGN KEY (iDealId) REFERENCES mod_crm_deals(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Project Members
CREATE TABLE mod_project_members (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iProjectId INT UNSIGNED NOT NULL,
    iUserId INT UNSIGNED NOT NULL,
    eRole ENUM('owner', 'admin', 'member', 'viewer') NOT NULL DEFAULT 'member',
    dtJoinedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    iAddedBy INT UNSIGNED NULL,
    UNIQUE KEY unique_project_user (iProjectId, iUserId),
    INDEX idx_project (iProjectId),
    INDEX idx_user (iUserId),
    FOREIGN KEY (iProjectId) REFERENCES mod_projects(iId) ON DELETE CASCADE,
    FOREIGN KEY (iUserId) REFERENCES sys_users(iId) ON DELETE CASCADE,
    FOREIGN KEY (iAddedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Project Messages
CREATE TABLE mod_project_messages (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iProjectId INT UNSIGNED NOT NULL,
    vTitle VARCHAR(255) NOT NULL,
    tContent TEXT NOT NULL,
    iAuthorId INT UNSIGNED NOT NULL,
    bIsPinned TINYINT(1) NOT NULL DEFAULT 0,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_project (iProjectId),
    INDEX idx_author (iAuthorId),
    INDEX idx_pinned (bIsPinned),
    FOREIGN KEY (iProjectId) REFERENCES mod_projects(iId) ON DELETE CASCADE,
    FOREIGN KEY (iAuthorId) REFERENCES sys_users(iId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Project Message Comments
CREATE TABLE mod_project_message_comments (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iMessageId BIGINT UNSIGNED NOT NULL,
    tContent TEXT NOT NULL,
    iAuthorId INT UNSIGNED NOT NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_message (iMessageId),
    INDEX idx_author (iAuthorId),
    FOREIGN KEY (iMessageId) REFERENCES mod_project_messages(iId) ON DELETE CASCADE,
    FOREIGN KEY (iAuthorId) REFERENCES sys_users(iId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Project To-Dos
CREATE TABLE mod_project_todos (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iProjectId INT UNSIGNED NOT NULL,
    vTitle VARCHAR(255) NOT NULL,
    tDescription TEXT NULL,
    dDueDate DATE NULL,
    ePriority ENUM('low', 'medium', 'high', 'urgent') NOT NULL DEFAULT 'medium',
    bIsCompleted TINYINT(1) NOT NULL DEFAULT 0,
    dtCompletedAt DATETIME NULL,
    iCompletedBy INT UNSIGNED NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    INDEX idx_project (iProjectId),
    INDEX idx_completed (bIsCompleted),
    INDEX idx_due_date (dDueDate),
    INDEX idx_priority (ePriority),
    FOREIGN KEY (iProjectId) REFERENCES mod_projects(iId) ON DELETE CASCADE,
    FOREIGN KEY (iCompletedBy) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Project To-Do Assignees
CREATE TABLE mod_project_todo_assignees (
    iTodoId BIGINT UNSIGNED NOT NULL,
    iUserId INT UNSIGNED NOT NULL,
    dtAssignedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (iTodoId, iUserId),
    INDEX idx_todo (iTodoId),
    INDEX idx_user (iUserId),
    FOREIGN KEY (iTodoId) REFERENCES mod_project_todos(iId) ON DELETE CASCADE,
    FOREIGN KEY (iUserId) REFERENCES sys_users(iId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Project Events
CREATE TABLE mod_project_events (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iProjectId INT UNSIGNED NOT NULL,
    vTitle VARCHAR(255) NOT NULL,
    tDescription TEXT NULL,
    dtStartDateTime DATETIME NOT NULL,
    dtEndDateTime DATETIME NOT NULL,
    bIsAllDay TINYINT(1) NOT NULL DEFAULT 0,
    vLocation VARCHAR(255) NULL,
    tAttendees JSON NULL COMMENT 'Array of user IDs',
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    INDEX idx_project (iProjectId),
    INDEX idx_start_date (dtStartDateTime),
    FOREIGN KEY (iProjectId) REFERENCES mod_projects(iId) ON DELETE CASCADE,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- File Categories
CREATE TABLE mod_file_categories (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(100) NOT NULL,
    vKey VARCHAR(50) NOT NULL UNIQUE,
    iOrder INT NOT NULL DEFAULT 0,
    INDEX idx_key (vKey),
    INDEX idx_order (iOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Project Files
CREATE TABLE mod_project_files (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iProjectId INT UNSIGNED NOT NULL,
    vFileName VARCHAR(255) NOT NULL,
    vOriginalName VARCHAR(255) NOT NULL,
    vFilePath VARCHAR(500) NOT NULL,
    vMimeType VARCHAR(100) NULL,
    iFileSize BIGINT NOT NULL COMMENT 'In bytes',
    iCategoryId INT UNSIGNED NULL,
    tDescription TEXT NULL,
    dtUploadedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    iUploadedBy INT UNSIGNED NULL,
    INDEX idx_project (iProjectId),
    INDEX idx_category (iCategoryId),
    FOREIGN KEY (iProjectId) REFERENCES mod_projects(iId) ON DELETE CASCADE,
    FOREIGN KEY (iCategoryId) REFERENCES mod_file_categories(iId) ON DELETE SET NULL,
    FOREIGN KEY (iUploadedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Project Documents
CREATE TABLE mod_project_documents (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iProjectId INT UNSIGNED NOT NULL,
    vTitle VARCHAR(255) NOT NULL,
    tContent LONGTEXT NULL,
    iVersion INT NOT NULL DEFAULT 1,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    iLastEditedBy INT UNSIGNED NULL,
    INDEX idx_project (iProjectId),
    FOREIGN KEY (iProjectId) REFERENCES mod_projects(iId) ON DELETE CASCADE,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iLastEditedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Project Chats
CREATE TABLE mod_project_chats (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iProjectId INT UNSIGNED NOT NULL,
    tMessage TEXT NOT NULL,
    iUserId INT UNSIGNED NOT NULL,
    iReplyToId BIGINT UNSIGNED NULL,
    tAttachments JSON NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_project (iProjectId),
    INDEX idx_user (iUserId),
    INDEX idx_created_at (dtCreatedAt),
    INDEX idx_reply_to (iReplyToId),
    FOREIGN KEY (iProjectId) REFERENCES mod_projects(iId) ON DELETE CASCADE,
    FOREIGN KEY (iUserId) REFERENCES sys_users(iId) ON DELETE CASCADE,
    FOREIGN KEY (iReplyToId) REFERENCES mod_project_chats(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- COMMUNICATION HUB MODULE (mod_communication)
-- ============================================================================

-- Communication Categories
CREATE TABLE mod_communication_categories (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(100) NOT NULL,
    vSlug VARCHAR(100) NOT NULL UNIQUE,
    tDescription TEXT NULL,
    vIcon VARCHAR(50) NULL,
    vColor VARCHAR(7) NULL,
    iOrder INT NOT NULL DEFAULT 0,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    INDEX idx_slug (vSlug),
    INDEX idx_order (iOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Communication Sub-categories
CREATE TABLE mod_communication_subcategories (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iCategoryId INT UNSIGNED NOT NULL,
    vName VARCHAR(100) NOT NULL,
    vSlug VARCHAR(100) NOT NULL UNIQUE,
    tDescription TEXT NULL,
    iOrder INT NOT NULL DEFAULT 0,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    INDEX idx_category (iCategoryId),
    INDEX idx_slug (vSlug),
    INDEX idx_order (iOrder),
    FOREIGN KEY (iCategoryId) REFERENCES mod_communication_categories(iId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Communication Threads
CREATE TABLE mod_communication_threads (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iCategoryId INT UNSIGNED NOT NULL,
    iSubcategoryId INT UNSIGNED NULL,
    vTitle VARCHAR(255) NOT NULL,
    tContent TEXT NOT NULL,
    
    -- Author info
    iAuthorId INT UNSIGNED NOT NULL,
    iPartnerCompanyId INT UNSIGNED NULL,
    iRegionId INT UNSIGNED NULL,
    
    -- Status
    bIsPinned TINYINT(1) NOT NULL DEFAULT 0,
    bIsLocked TINYINT(1) NOT NULL DEFAULT 0,
    eStatus ENUM('open', 'closed', 'archived') NOT NULL DEFAULT 'open',
    
    -- Stats
    iViewCount INT NOT NULL DEFAULT 0,
    iReplyCount INT NOT NULL DEFAULT 0,
    
    -- Timestamps
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    dtLastActivityAt DATETIME NULL,
    
    INDEX idx_category (iCategoryId),
    INDEX idx_subcategory (iSubcategoryId),
    INDEX idx_author (iAuthorId),
    INDEX idx_partner (iPartnerCompanyId),
    INDEX idx_region (iRegionId),
    INDEX idx_pinned (bIsPinned),
    INDEX idx_status (eStatus),
    INDEX idx_last_activity (dtLastActivityAt),
    FOREIGN KEY (iCategoryId) REFERENCES mod_communication_categories(iId) ON DELETE CASCADE,
    FOREIGN KEY (iSubcategoryId) REFERENCES mod_communication_subcategories(iId) ON DELETE SET NULL,
    FOREIGN KEY (iAuthorId) REFERENCES sys_users(iId) ON DELETE CASCADE,
    FOREIGN KEY (iPartnerCompanyId) REFERENCES mod_partners(iId) ON DELETE SET NULL,
    FOREIGN KEY (iRegionId) REFERENCES mod_partner_regions(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Communication Messages
CREATE TABLE mod_communication_messages (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iThreadId BIGINT UNSIGNED NOT NULL,
    tContent TEXT NOT NULL,
    iAuthorId INT UNSIGNED NOT NULL,
    iReplyToId BIGINT UNSIGNED NULL,
    tAttachments JSON NULL,
    bIsEdited TINYINT(1) NOT NULL DEFAULT 0,
    dtEditedAt DATETIME NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_thread (iThreadId),
    INDEX idx_author (iAuthorId),
    INDEX idx_reply_to (iReplyToId),
    INDEX idx_created_at (dtCreatedAt),
    FOREIGN KEY (iThreadId) REFERENCES mod_communication_threads(iId) ON DELETE CASCADE,
    FOREIGN KEY (iAuthorId) REFERENCES sys_users(iId) ON DELETE CASCADE,
    FOREIGN KEY (iReplyToId) REFERENCES mod_communication_messages(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- ESCALATION MODULE (mod_escalations)
-- ============================================================================

-- Escalations
CREATE TABLE mod_escalations (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vTitle VARCHAR(255) NOT NULL,
    tDescription TEXT NOT NULL,
    
    -- Related entity
    eRelatedType ENUM('lead', 'deal', 'project', 'product', 'partner', 'other') NOT NULL,
    iRelatedId INT UNSIGNED NULL,
    
    -- Escalation details
    eEscalationType ENUM('issue', 'risk', 'blocker', 'opportunity', 'other') NOT NULL,
    ePriority ENUM('low', 'medium', 'high', 'critical') NOT NULL DEFAULT 'medium',
    eSeverity ENUM('minor', 'moderate', 'major', 'critical') NOT NULL DEFAULT 'moderate',
    
    -- Assignment
    iEscalatedBy INT UNSIGNED NOT NULL,
    iEscalatedTo INT UNSIGNED NULL,
    iCurrentOwnerId INT UNSIGNED NULL,
    
    -- Status
    eStatus ENUM('open', 'acknowledged', 'in_progress', 'resolved', 'closed', 'cancelled') NOT NULL DEFAULT 'open',
    
    -- Resolution
    tResolution TEXT NULL,
    iResolvedBy INT UNSIGNED NULL,
    dtResolvedAt DATETIME NULL,
    
    -- Dates
    dDueDate DATE NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_related (eRelatedType, iRelatedId),
    INDEX idx_type (eEscalationType),
    INDEX idx_priority (ePriority),
    INDEX idx_severity (eSeverity),
    INDEX idx_status (eStatus),
    INDEX idx_escalated_by (iEscalatedBy),
    INDEX idx_escalated_to (iEscalatedTo),
    INDEX idx_owner (iCurrentOwnerId),
    FOREIGN KEY (iEscalatedBy) REFERENCES sys_users(iId) ON DELETE CASCADE,
    FOREIGN KEY (iEscalatedTo) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCurrentOwnerId) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iResolvedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Escalation History
CREATE TABLE mod_escalation_history (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iEscalationId BIGINT UNSIGNED NOT NULL,
    eAction ENUM('created', 'assigned', 'escalated', 'de-escalated', 'status_changed', 'priority_changed', 'resolved', 'closed', 'reopened', 'commented') NOT NULL,
    eOldStatus ENUM('open', 'acknowledged', 'in_progress', 'resolved', 'closed', 'cancelled') NULL,
    eNewStatus ENUM('open', 'acknowledged', 'in_progress', 'resolved', 'closed', 'cancelled') NULL,
    iOldOwnerId INT UNSIGNED NULL,
    iNewOwnerId INT UNSIGNED NULL,
    tComment TEXT NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    INDEX idx_escalation (iEscalationId),
    INDEX idx_action (eAction),
    INDEX idx_created_at (dtCreatedAt),
    FOREIGN KEY (iEscalationId) REFERENCES mod_escalations(iId) ON DELETE CASCADE,
    FOREIGN KEY (iOldOwnerId) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iNewOwnerId) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SUPPORT MODULE (mod_support)
-- ============================================================================

-- Support Ticket Categories
CREATE TABLE mod_support_categories (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(100) NOT NULL,
    vKey VARCHAR(50) NOT NULL UNIQUE,
    iOrder INT NOT NULL DEFAULT 0,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    INDEX idx_key (vKey),
    INDEX idx_order (iOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Support Tickets
CREATE TABLE mod_support_tickets (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vTicketNumber VARCHAR(50) NOT NULL UNIQUE,
    vSubject VARCHAR(255) NOT NULL,
    tDescription TEXT NOT NULL,
    
    -- Requester
    iRequesterId INT UNSIGNED NOT NULL,
    iPartnerCompanyId INT UNSIGNED NULL,
    
    -- Categorization
    iCategoryId INT UNSIGNED NULL,
    ePriority ENUM('low', 'medium', 'high', 'urgent') NOT NULL DEFAULT 'medium',
    
    -- Related entities
    iProductId INT UNSIGNED NULL,
    iLeadId INT UNSIGNED NULL,
    iProjectId INT UNSIGNED NULL,
    
    -- Assignment
    iAssignedToId INT UNSIGNED NULL,
    
    -- Status
    eStatus ENUM('open', 'pending', 'in_progress', 'waiting_customer', 'resolved', 'closed') NOT NULL DEFAULT 'open',
    
    -- Resolution
    tResolution TEXT NULL,
    iResolvedBy INT UNSIGNED NULL,
    dtResolvedAt DATETIME NULL,
    
    -- Attachments
    tAttachments JSON NULL,
    
    -- Timestamps
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    dtLastResponseAt DATETIME NULL,
    
    INDEX idx_ticket_number (vTicketNumber),
    INDEX idx_requester (iRequesterId),
    INDEX idx_partner (iPartnerCompanyId),
    INDEX idx_category (iCategoryId),
    INDEX idx_priority (ePriority),
    INDEX idx_status (eStatus),
    INDEX idx_assigned_to (iAssignedToId),
    FOREIGN KEY (iRequesterId) REFERENCES sys_users(iId) ON DELETE CASCADE,
    FOREIGN KEY (iPartnerCompanyId) REFERENCES mod_partners(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCategoryId) REFERENCES mod_support_categories(iId) ON DELETE SET NULL,
    FOREIGN KEY (iProductId) REFERENCES mod_products(iId) ON DELETE SET NULL,
    FOREIGN KEY (iLeadId) REFERENCES mod_crm_leads(iId) ON DELETE SET NULL,
    FOREIGN KEY (iProjectId) REFERENCES mod_projects(iId) ON DELETE SET NULL,
    FOREIGN KEY (iAssignedToId) REFERENCES sys_users(iId) ON DELETE SET NULL,
    FOREIGN KEY (iResolvedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Support Ticket Comments
CREATE TABLE mod_support_ticket_comments (
    iId BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    iTicketId BIGINT UNSIGNED NOT NULL,
    tComment TEXT NOT NULL,
    iAuthorId INT UNSIGNED NOT NULL,
    bIsInternal TINYINT(1) NOT NULL DEFAULT 0,
    tAttachments JSON NULL,
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_ticket (iTicketId),
    INDEX idx_author (iAuthorId),
    INDEX idx_internal (bIsInternal),
    INDEX idx_created_at (dtCreatedAt),
    FOREIGN KEY (iTicketId) REFERENCES mod_support_tickets(iId) ON DELETE CASCADE,
    FOREIGN KEY (iAuthorId) REFERENCES sys_users(iId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- FAQ Categories
CREATE TABLE mod_support_faq_categories (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vName VARCHAR(100) NOT NULL,
    vKey VARCHAR(50) NOT NULL UNIQUE,
    iOrder INT NOT NULL DEFAULT 0,
    eStatus ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
    INDEX idx_key (vKey),
    INDEX idx_order (iOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Support FAQs
CREATE TABLE mod_support_faqs (
    iId INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    vQuestion VARCHAR(255) NOT NULL,
    tAnswer TEXT NOT NULL,
    iCategoryId INT UNSIGNED NULL,
    tTags JSON NULL,
    iViewCount INT NOT NULL DEFAULT 0,
    bIsHelpful TINYINT(1) NOT NULL DEFAULT 1,
    iOrder INT NOT NULL DEFAULT 0,
    eStatus ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'published',
    dtCreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dtUpdatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    iCreatedBy INT UNSIGNED NULL,
    INDEX idx_category (iCategoryId),
    INDEX idx_status (eStatus),
    INDEX idx_order (iOrder),
    FOREIGN KEY (iCategoryId) REFERENCES mod_support_faq_categories(iId) ON DELETE SET NULL,
    FOREIGN KEY (iCreatedBy) REFERENCES sys_users(iId) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- PERFORMANCE INDEXES
-- ============================================================================

-- User authentication
CREATE INDEX idx_user_auth ON sys_users(vEmail, vPassword, eStatus);

-- Product search
CREATE INDEX idx_product_search ON mod_products(vName, eLifecycleStage, eStatus);

-- Lead management
CREATE INDEX idx_lead_management ON mod_crm_leads(eLeadStatus, iOwnerId, dtCreatedAt);

-- Deal pipeline
CREATE INDEX idx_deal_pipeline ON mod_crm_deals(iStageId, eDealStatus, iOwnerId);

-- Project activity
CREATE INDEX idx_project_activity ON mod_projects(eStatus, dtUpdatedAt);

-- Communication threads
CREATE INDEX idx_comm_threads ON mod_communication_threads(iCategoryId, eStatus, dtLastActivityAt);

-- Support tickets
CREATE INDEX idx_support_tickets ON mod_support_tickets(eStatus, ePriority, iAssignedToId);

-- ============================================================================
-- END OF SCHEMA
-- ============================================================================
