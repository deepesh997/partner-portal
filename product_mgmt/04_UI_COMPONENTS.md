# Product Management - UI Components & Screens

## 📋 Table of Contents
1. [Component Overview](#component-overview)
2. [Main Products Page](#main-products-page)
3. [Product Detail View](#product-detail-view)
4. [Admin Screens](#admin-screens)
5. [Partner Screens](#partner-screens)
6. [Modals & Dialogs](#modals--dialogs)
7. [Component Specifications](#component-specifications)
8. [Responsive Design](#responsive-design)

---

## 📊 Component Overview

### Complete Component Tree

```
Products (Root Component)
│
├── PageHeader
│   ├── Title: "Products"
│   ├── View Mode Toggle (Grid/List)
│   ├── Search Icon Button
│   └── Add Product Button (Admin only)
│
├── Tabs Navigation
│   ├── Suites Tab
│   ├── Solutions Tab
│   ├── Utilities Tab
│   └── Special Solutions Tab
│
├── Search & Filter Bar (Conditional)
│   ├── Search Input (when isSearchOpen)
│   ├── Filter Button
│   ├── Active Filter Tags
│   └── Clear All Button
│
├── Advanced Filter Panel
│   ├── "Where" Dropdown
│   ├── "What" Dropdown
│   └── Filter Preview
│
├── Product Grid/List
│   ├── Product Card (Grid Mode)
│   │   ├── Product Icon/Logo
│   │   ├── Product Name
│   │   ├── Short Description
│   │   ├── Lifecycle Badge
│   │   ├── Watch Icon
│   │   ├── Info Icon (Popover)
│   │   └── More Menu (3-dot)
│   │       ├── View Details
│   │       ├── Share Product
│   │       ├── Request Demo
│   │       ├── Provide Feedback
│   │       ├── Request Support
│   │       ├── Analytics (Admin)
│   │       ├── Demo Requests (Admin)
│   │       ├── View Feedback (Admin)
│   │       ├── Release Notes (Admin)
│   │       ├── Activity Log (Admin)
│   │       ├── Upload Resources (Admin)
│   │       ├── Edit Product (Admin)
│   │       └── Delete Product (Admin)
│   │
│   └── Product Row (List Mode)
│       └── Same actions as Grid Mode
│
└── Product-Related Pages/Modals
    ├── ProductDetail
    │   ├── Header with Back Button
    │   ├── Product Info Section
    │   ├── Tabs (8 tabs)
    │   │   ├── Product Info
    │   │   ├── Pricing
    │   │   ├── Sales Material
    │   │   ├── Marketing Material
    │   │   ├── Social Media
    │   │   ├── Knowledge Base
    │   │   ├── Technical
    │   │   └── Release
    │   └── Resource Downloads
    │
    ├── AddProduct (Admin only)
    │   ├── Basic Info Form
    │   ├── Features Editor
    │   ├── Linked Products Selector
    │   └── Submit Button
    │
    ├── ProductAnalytics (Admin only)
    │   ├── KPI Cards
    │   ├── Trend Charts
    │   ├── Geographic Map
    │   └── Top Resources Table
    │
    ├── DemoRequests (Admin only)
    │   ├── Requests Table
    │   ├── Filter by Status
    │   ├── Approve/Reject Actions
    │   └── Schedule Demo Form
    │
    ├── ViewFeedback (Admin only)
    │   ├── Feedback List
    │   ├── Filter by Type/Status
    │   ├── Respond to Feedback
    │   └── Link to Roadmap
    │
    ├── ReleaseNotes (Admin only)
    │   ├── Version List
    │   ├── Add Release Form
    │   ├── Changelog Editor
    │   └── Publish Button
    │
    ├── ActivityLog (Admin only)
    │   ├── Activity Timeline
    │   ├── Filter by Action Type
    │   └── Export Logs
    │
    ├── ShareProduct Dialog
    │   ├── Prospect Info Form
    │   ├── Shareable Items Checklist
    │   ├── Custom Message
    │   └── Send Button
    │
    ├── ProvideFeedback Dialog
    │   ├── Feedback Type Selector
    │   ├── Subject Input
    │   ├── Description Textarea
    │   ├── Priority Selector
    │   └── Submit Button
    │
    ├── RequestDemo Dialog
    │   ├── Purpose Textarea
    │   ├── Audience Input
    │   ├── Preferred Date Picker
    │   ├── Special Requirements
    │   └── Submit Button
    │
    ├── RequestSupport Dialog
    │   ├── Support Type Selector
    │   ├── Message Textarea
    │   └── Submit Button
    │
    └── UploadResource Dialog (Admin)
        ├── Resource Type Selector
        ├── Title Input
        ├── Description Textarea
        ├── File Upload
        ├── Category Selector
        └── Upload Button
```

---

## 🏠 Main Products Page

### Page Layout (Desktop 1920×1080)

```
┌─────────────────────────────────────────────────────────────────┐
│  Sidebar (240px)          Main Content Area                     │
│  ┌──────────┐  ┌──────────────────────────────────────────────┐│
│  │          │  │ Header: Products                              ││
│  │          │  │ [Grid][List] [🔍] [+ Add Product]            ││
│  │  Nav     │  ├──────────────────────────────────────────────┤│
│  │  Items   │  │ Tabs: [Suites] [Solutions] [Utilities] [...] ││
│  │          │  ├──────────────────────────────────────────────┤│
│  │          │  │ Search & Filters (Conditional)                ││
│  │          │  │ [Search...] [Filter] [Tag1 ×] [Tag2 ×]       ││
│  │          │  ├──────────────────────────────────────────────┤│
│  │          │  │ Product Grid (3 columns)                      ││
│  │          │  │ ┌──────┐  ┌──────┐  ┌──────┐                ││
│  │          │  │ │Product│  │Product│  │Product│                ││
│  │          │  │ │Card 1 │  │Card 2 │  │Card 3 │                ││
│  │          │  │ └──────┘  └──────┘  └──────┘                ││
│  │          │  │ ┌──────┐  ┌──────┐  ┌──────┐                ││
│  │          │  │ │Product│  │Product│  │Product│                ││
│  │          │  │ │Card 4 │  │Card 5 │  │Card 6 │                ││
│  │          │  │ └──────┘  └──────┘  └──────┘                ││
│  └──────────┘  └──────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

### Header Component

**Design Specifications**:
```tsx
<div className="flex items-center justify-between p-6 border-b">
  {/* Left: Title */}
  <div className="flex items-center gap-3">
    <Package className="w-6 h-6" />
    <h1 className="text-2xl font-semibold">Products</h1>
  </div>
  
  {/* Right: Actions */}
  <div className="flex items-center gap-3">
    {/* View Mode Toggle */}
    <div className="flex rounded-lg border overflow-hidden">
      <button 
        onClick={() => setViewMode('grid')}
        className={`p-2 ${viewMode === 'grid' ? 'bg-black text-white' : 'bg-white text-gray-600'}`}
      >
        <Grid3x3 className="w-4 h-4" />
      </button>
      <button 
        onClick={() => setViewMode('list')}
        className={`p-2 ${viewMode === 'list' ? 'bg-black text-white' : 'bg-white text-gray-600'}`}
      >
        <List className="w-4 h-4" />
      </button>
    </div>
    
    {/* Search Toggle */}
    <button 
      onClick={() => setIsSearchOpen(!isSearchOpen)}
      className="p-2 border rounded-lg hover:bg-gray-50"
    >
      <Search className="w-4 h-4" />
    </button>
    
    {/* Add Product (Admin Only) */}
    {userType === 'rockeye_admin' && (
      <button 
        onClick={() => setShowAddProduct(true)}
        className="px-4 py-2 bg-black text-white rounded-lg flex items-center gap-2"
      >
        <Plus className="w-4 h-4" />
        Add Product
      </button>
    )}
  </div>
</div>
```

---

### Tabs Navigation

**Design**:
- Height: 56px
- Active tab: Black bottom border (2px)
- Inactive tab: Transparent, gray text
- Hover: Gray background

```tsx
<div className="flex gap-8 px-6 border-b">
  {['suites', 'solutions', 'utility', 'special'].map(tab => (
    <button
      key={tab}
      onClick={() => setActiveTab(tab)}
      className={`
        py-4 border-b-2 transition-colors
        ${activeTab === tab 
          ? 'border-black text-black font-medium'
          : 'border-transparent text-gray-600 hover:text-gray-900'
        }
      `}
    >
      {tab.charAt(0).toUpperCase() + tab.slice(1)}
    </button>
  ))}
</div>
```

---

### Search & Filter Bar

```tsx
{isSearchOpen && (
  <div className="p-4 border-b bg-gray-50">
    <div className="flex items-center gap-3">
      {/* Search Input */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg"
        />
      </div>
      
      {/* Filter Button */}
      <button
        onClick={handleOpenFilterPanel}
        className="px-4 py-2 border rounded-lg flex items-center gap-2 hover:bg-white"
      >
        <Filter className="w-4 h-4" />
        Filter
      </button>
    </div>
    
    {/* Active Filters */}
    {appliedFilters.length > 0 && (
      <div className="flex items-center gap-2 mt-3 flex-wrap">
        {appliedFilters.map(filter => (
          <span key={filter.id} className="
            inline-flex items-center gap-2 px-3 py-1 
            bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-sm
          ">
            {filter.whereLabel}: {filter.whatLabel}
            <button onClick={() => handleRemoveFilter(filter.id)}>
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
        <button
          onClick={handleClearAllFilters}
          className="text-sm text-gray-600 hover:text-black"
        >
          Clear all
        </button>
      </div>
    )}
  </div>
)}
```

---

### Product Card (Grid View)

**Card Dimensions**:
- Width: calc(33.333% - 16px) on desktop
- Height: auto (min 280px)
- Padding: 24px
- Border: 1px solid #E2E8F0
- Border Radius: 12px
- Hover: Shadow + border color change

```tsx
<div className="
  group relative p-6 border border-gray-200 rounded-xl
  hover:border-gray-300 hover:shadow-md transition-all
  bg-white
">
  {/* Top Row: Watch + Info + Menu */}
  <div className="flex items-start justify-between mb-4">
    {/* Watch Icon */}
    <button
      onClick={() => toggleWatch(product.id)}
      className="p-1.5 rounded hover:bg-gray-100"
    >
      {watchedProducts.includes(product.id) ? (
        <Bell className="w-4 h-4 text-blue-600 fill-current" />
      ) : (
        <BellOff className="w-4 h-4 text-gray-400" />
      )}
    </button>
    
    <div className="flex items-center gap-1">
      {/* Info Popover */}
      <button
        onClick={() => setInfoPopoverId(product.id)}
        className="p-1.5 rounded hover:bg-gray-100"
      >
        <HelpCircle className="w-4 h-4 text-gray-400" />
      </button>
      
      {/* More Menu */}
      <button
        ref={el => menuButtonRef.current[product.id] = el}
        onClick={() => setOpenMenuId(openMenuId === product.id ? null : product.id)}
        className="p-1.5 rounded hover:bg-gray-100"
      >
        <MoreVertical className="w-4 h-4 text-gray-600" />
      </button>
    </div>
  </div>
  
  {/* Product Icon */}
  <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-lg mb-4">
    <Package className="w-8 h-8 text-blue-600" />
  </div>
  
  {/* Product Name */}
  <h3 className="text-lg font-semibold mb-2 text-gray-900">
    {product.title}
  </h3>
  
  {/* Short Description */}
  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
    {product.shortDescription || product.description}
  </p>
  
  {/* Lifecycle Badge */}
  {product.lifecycle && (
    <span className="
      inline-flex items-center gap-1 px-2 py-0.5 
      rounded-full text-xs font-medium border
      bg-transparent text-gray-600 border-gray-300
    ">
      <Circle 
        className="w-2 h-2 fill-current" 
        style={{ color: getLifecycleBadge(product.lifecycle)?.dotColor }}
      />
      {getLifecycleBadge(product.lifecycle)?.label}
    </span>
  )}
  
  {/* Linked Products (if any) */}
  {product.linkedProducts && product.linkedProducts.length > 0 && (
    <div className="mt-4 pt-4 border-t">
      <p className="text-xs text-gray-500 mb-2">Linked Products:</p>
      <div className="flex flex-wrap gap-1">
        {product.linkedProducts.slice(0, 3).map(linked => (
          <span key={linked.id} className="
            text-xs px-2 py-0.5 bg-gray-100 text-gray-700 rounded
          ">
            {linked.name}
          </span>
        ))}
        {product.linkedProducts.length > 3 && (
          <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-700 rounded">
            +{product.linkedProducts.length - 3} more
          </span>
        )}
      </div>
    </div>
  )}
</div>
```

---

### Product Row (List View)

```tsx
<div className="
  flex items-center gap-4 p-4 border-b border-gray-200
  hover:bg-gray-50 transition-colors
">
  {/* Product Icon */}
  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
    <Package className="w-6 h-6 text-blue-600" />
  </div>
  
  {/* Product Info */}
  <div className="flex-1 min-w-0">
    <h3 className="text-base font-semibold text-gray-900 mb-1">
      {product.title}
    </h3>
    <p className="text-sm text-gray-600 truncate">
      {product.description}
    </p>
  </div>
  
  {/* Lifecycle Badge */}
  <div className="flex-shrink-0">
    {product.lifecycle && (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs">
        <Circle className="w-2 h-2" style={{ color: getLifecycleBadge(product.lifecycle)?.dotColor }} />
        {getLifecycleBadge(product.lifecycle)?.label}
      </span>
    )}
  </div>
  
  {/* Actions */}
  <div className="flex items-center gap-2 flex-shrink-0">
    <button onClick={() => toggleWatch(product.id)}>
      {watchedProducts.includes(product.id) ? (
        <Bell className="w-4 h-4 text-blue-600" />
      ) : (
        <BellOff className="w-4 h-4 text-gray-400" />
      )}
    </button>
    
    <button onClick={() => setOpenMenuId(product.id)}>
      <MoreVertical className="w-4 h-4 text-gray-600" />
    </button>
  </div>
</div>
```

---

### More Menu (3-dot dropdown)

**Smart Positioning**: Menu opens upward if not enough space below

```tsx
{openMenuId === product.id && (
  <div
    ref={menuRef}
    className={`
      absolute right-0 w-64 bg-white border rounded-lg shadow-xl z-50
      ${menuPosition === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'}
    `}
  >
    {/* Partner Actions */}
    <button onClick={() => { /* View Details */ }} className="menu-item">
      <Eye className="w-4 h-4" />
      View Details
    </button>
    
    <button onClick={() => { /* Share */ }} className="menu-item">
      <Share2 className="w-4 h-4" />
      Share Product
    </button>
    
    <button onClick={() => { /* Request Demo */ }} className="menu-item">
      <Play className="w-4 h-4" />
      Request Demo
    </button>
    
    <button onClick={() => { /* Provide Feedback */ }} className="menu-item">
      <MessageSquare className="w-4 h-4" />
      Provide Feedback
    </button>
    
    <button onClick={() => { /* Request Support */ }} className="menu-item">
      <HelpCircle className="w-4 h-4" />
      Request Support
    </button>
    
    {/* Admin-Only Actions */}
    {userType === 'rockeye_admin' && (
      <>
        <div className="border-t my-1"></div>
        
        <button onClick={() => { /* Analytics */ }} className="menu-item">
          <BarChart3 className="w-4 h-4" />
          Analytics
        </button>
        
        <button onClick={() => { /* Demo Requests */ }} className="menu-item">
          <Users className="w-4 h-4" />
          Demo Requests
        </button>
        
        <button onClick={() => { /* View Feedback */ }} className="menu-item">
          <MessageSquare className="w-4 h-4" />
          View Feedback
        </button>
        
        <button onClick={() => { /* Release Notes */ }} className="menu-item">
          <FileText className="w-4 h-4" />
          Release Notes
        </button>
        
        <button onClick={() => { /* Activity Log */ }} className="menu-item">
          <Activity className="w-4 h-4" />
          Activity Log
        </button>
        
        <button onClick={() => { /* Upload Resources */ }} className="menu-item">
          <Upload className="w-4 h-4" />
          Upload Resources
        </button>
        
        <div className="border-t my-1"></div>
        
        <button onClick={() => { /* Edit */ }} className="menu-item">
          <Edit className="w-4 h-4" />
          Edit Product
        </button>
        
        <button onClick={() => { /* Delete */ }} className="menu-item text-red-600">
          <Trash2 className="w-4 h-4" />
          Delete Product
        </button>
      </>
    )}
  </div>
)}
```

**Menu Item Style**:
```css
.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 16px;
  font-size: 14px;
  text-align: left;
  transition: background-color 150ms;
}

.menu-item:hover {
  background-color: #F3F4F6;
}
```

---

## 📄 Product Detail View

### Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ ← Back to Products                                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Oil & Gas Downs Stream                    [Watch] [Share] [⋮] │
│  Complete downstream oil & gas management                       │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│ [Product Info] [Pricing] [Sales] [Marketing] [Social] ... More▼│
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Tab Content Area                                               │
│                                                                  │
│  • Overview                                                     │
│  • Key Features                                                 │
│  • Product Details                                              │
│  • Linked Products                                              │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Header Section

```tsx
<div className="p-6 border-b">
  {/* Back Button */}
  <button
    onClick={onBack}
    className="flex items-center gap-2 text-gray-600 hover:text-black mb-4"
  >
    <ArrowLeft className="w-4 h-4" />
    Back to Products
  </button>
  
  {/* Product Header */}
  <div className="flex items-start justify-between">
    <div className="flex-1">
      <h1 className="text-3xl font-semibold mb-2">{productName}</h1>
      <p className="text-gray-600">Complete downstream oil & gas management</p>
    </div>
    
    <div className="flex items-center gap-3">
      <button className="px-4 py-2 border rounded-lg flex items-center gap-2">
        <Bell className="w-4 h-4" />
        Watch
      </button>
      
      <button className="px-4 py-2 border rounded-lg flex items-center gap-2">
        <Share2 className="w-4 h-4" />
        Share
      </button>
      
      <button className="p-2 border rounded-lg">
        <MoreVertical className="w-4 h-4" />
      </button>
    </div>
  </div>
</div>
```

### Tabs with Responsive "More" Dropdown

**8 Tabs Total**:
1. Product Info
2. Pricing
3. Sales Material
4. Marketing Material
5. Social Media
6. Knowledge Base
7. Technical
8. Release

**Responsive Behavior**:
- **XL (1536px+)**: All 8 tabs visible
- **LG (1024-1535px)**: 6 tabs visible + More dropdown
- **MD (768-1023px)**: 4 tabs visible + More dropdown
- **SM (< 768px)**: 2 tabs visible + More dropdown

```tsx
<div className="flex items-center gap-1 px-6 border-b overflow-x-auto">
  {/* Always Visible Tabs (responsive count) */}
  <button
    onClick={() => setActiveTab('info')}
    className={`tab-button ${activeTab === 'info' ? 'active' : ''}`}
  >
    Product Info
  </button>
  
  <button
    onClick={() => setActiveTab('pricing')}
    className={`tab-button ${activeTab === 'pricing' ? 'active' : ''}`}
  >
    Pricing
  </button>
  
  {/* More visible on larger screens */}
  <button className="tab-button hidden md:block">
    Sales Material
  </button>
  
  <button className="tab-button hidden md:block">
    Marketing Material
  </button>
  
  <button className="tab-button hidden lg:block">
    Social Media
    {tabsWithNewContent.includes('social') && (
      <span className="ml-1 w-2 h-2 bg-red-500 rounded-full"></span>
    )}
  </button>
  
  {/* More Dropdown */}
  <div className="relative">
    <button
      onClick={() => setIsMoreDropdownOpen(!isMoreDropdownOpen)}
      className="tab-button flex items-center gap-1"
    >
      More
      <ChevronDown className="w-3 h-3" />
      {hasNewContentInMore && (
        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
      )}
    </button>
    
    {isMoreDropdownOpen && (
      <div className="absolute top-full left-0 mt-1 w-48 bg-white border rounded-lg shadow-lg z-10">
        <button className="dropdown-item">Knowledge Base</button>
        <button className="dropdown-item">Technical</button>
        <button className="dropdown-item flex items-center justify-between">
          Release
          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    )}
  </div>
</div>
```

### Product Info Tab Content

```tsx
{activeTab === 'info' && (
  <div className="p-6 space-y-6">
    {/* Overview Section */}
    <section>
      <h2 className="text-xl font-semibold mb-3">Overview</h2>
      <p className="text-gray-700 leading-relaxed">
        Comprehensive solution for downstream oil and gas operations including 
        terminal management, inventory tracking, distribution logistics, 
        and compliance reporting.
      </p>
    </section>
    
    {/* Key Features */}
    <section>
      <h2 className="text-xl font-semibold mb-3">Key Features</h2>
      <ul className="space-y-2">
        {keyFeatures.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>
    </section>
    
    {/* Product Details */}
    <section>
      <h2 className="text-xl font-semibold mb-3">Product Details</h2>
      <dl className="grid grid-cols-2 gap-4">
        <div>
          <dt className="text-sm text-gray-500 mb-1">Category</dt>
          <dd className="font-medium">Suite</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-500 mb-1">Industry</dt>
          <dd className="font-medium">Oil & Gas</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-500 mb-1">Deployment</dt>
          <dd className="font-medium">Hybrid (Cloud + On-Premise)</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-500 mb-1">Support</dt>
          <dd className="font-medium">24/7 Enterprise</dd>
        </div>
      </dl>
    </section>
    
    {/* Linked Products */}
    <section>
      <h2 className="text-xl font-semibold mb-3">Linked Products</h2>
      <div className="grid grid-cols-2 gap-4">
        {linkedProducts.map(linked => (
          <div key={linked.id} className="p-4 border rounded-lg flex items-center gap-3">
            <Package className="w-8 h-8 text-blue-600" />
            <div>
              <h4 className="font-medium">{linked.name}</h4>
              <p className="text-sm text-gray-500">Solution</p>
            </div>
          </div>
        ))}
      </div>
    </section>
    
    {/* External Links */}
    <section>
      <div className="flex gap-3">
        {productPageUrl && (
          <a
            href={productPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border rounded-lg flex items-center gap-2 hover:bg-gray-50"
          >
            <Globe className="w-4 h-4" />
            Product Website
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
        
        <button className="px-4 py-2 border rounded-lg flex items-center gap-2 hover:bg-gray-50">
          <Play className="w-4 h-4" />
          Watch Demo
        </button>
      </div>
    </section>
  </div>
)}
```

### Sales Material Tab

```tsx
{activeTab === 'sales' && (
  <div className="p-6">
    <h2 className="text-xl font-semibold mb-4">Sales Materials</h2>
    
    {/* Material List */}
    <div className="space-y-3">
      {salesMaterials.map(material => (
        <div key={material.id} className="
          flex items-center justify-between p-4 
          border rounded-lg hover:bg-gray-50
        ">
          <div className="flex items-center gap-4">
            {/* File Icon */}
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-red-600" />
            </div>
            
            {/* File Info */}
            <div>
              <h4 className="font-medium">{material.name}</h4>
              <p className="text-sm text-gray-500">
                {material.type} • {material.size} • v{material.version}
              </p>
              <p className="text-xs text-gray-400">
                Uploaded by {material.uploadedBy} on {material.uploadedDate}
              </p>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Status Badge */}
            <span className={`
              px-2 py-0.5 rounded text-xs
              ${material.status === 'approved' 
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
              }
            `}>
              {material.status === 'approved' ? (
                <CheckCircle className="w-3 h-3 inline mr-1" />
              ) : (
                <Clock className="w-3 h-3 inline mr-1" />
              )}
              {material.status}
            </span>
            
            {/* Download Count */}
            <span className="text-xs text-gray-500">
              {material.downloads} downloads
            </span>
            
            {/* Download Button */}
            <button className="p-2 hover:bg-gray-100 rounded">
              <Download className="w-4 h-4" />
            </button>
            
            {/* Version History */}
            <button
              onClick={() => setSelectedMaterialForVersion(material.id)}
              className="p-2 hover:bg-gray-100 rounded"
            >
              <History className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
)}
```

---

## 🔧 Admin Screens

### Add Product Modal

**Modal Size**: 700px × 600px

```tsx
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
  <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
    {/* Header */}
    <div className="p-6 border-b flex items-center justify-between">
      <h2 className="text-xl font-semibold">Add New Product</h2>
      <button onClick={() => setShowAddProduct(false)}>
        <X className="w-5 h-5" />
      </button>
    </div>
    
    {/* Body - Scrollable */}
    <div className="p-6 overflow-y-auto flex-1">
      <form className="space-y-4">
        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Product Name *
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="Smart Warehouse"
          />
        </div>
        
        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Category *
          </label>
          <select className="w-full px-3 py-2 border rounded-lg">
            <option value="">Select category</option>
            <option value="suite">Suite</option>
            <option value="solution">Solution</option>
            <option value="utility">Utility</option>
            <option value="special">Special Solution</option>
          </select>
        </div>
        
        {/* Lifecycle */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Lifecycle Stage *
          </label>
          <select className="w-full px-3 py-2 border rounded-lg">
            <option value="draft">Draft</option>
            <option value="internal">Internal Only</option>
            <option value="partner-enabled">Partner Enabled</option>
            <option value="customer-live">Customer Live</option>
          </select>
        </div>
        
        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Description *
          </label>
          <textarea
            rows={4}
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="Detailed product description..."
          />
        </div>
        
        {/* Short Description */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Short Description
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="Brief one-liner"
            maxLength={100}
          />
        </div>
        
        {/* Key Features */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Key Features (4-6 recommended)
          </label>
          <div className="space-y-2">
            {[1, 2, 3, 4].map(i => (
              <input
                key={i}
                type="text"
                className="w-full px-3 py-2 border rounded-lg"
                placeholder={`Feature ${i}`}
              />
            ))}
          </div>
        </div>
        
        {/* Product Page URL */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Product Page URL
          </label>
          <input
            type="url"
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="https://rockeye.com/products/..."
          />
        </div>
      </form>
    </div>
    
    {/* Footer */}
    <div className="p-6 border-t flex justify-end gap-3">
      <button
        onClick={() => setShowAddProduct(false)}
        className="px-4 py-2 border rounded-lg hover:bg-gray-50"
      >
        Cancel
      </button>
      <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800">
        Create Product
      </button>
    </div>
  </div>
</div>
```

---

### Product Analytics Screen

**Full-page overlay with charts**

```tsx
<div className="fixed inset-0 bg-white z-50 overflow-y-auto">
  {/* Header */}
  <div className="p-6 border-b flex items-center justify-between">
    <div className="flex items-center gap-3">
      <button onClick={() => setActiveAdminPage(null)}>
        <ArrowLeft className="w-5 h-5" />
      </button>
      <h1 className="text-2xl font-semibold">Analytics: {productName}</h1>
    </div>
    
    <button className="px-4 py-2 border rounded-lg flex items-center gap-2">
      <Download className="w-4 h-4" />
      Export Report
    </button>
  </div>
  
  {/* KPI Cards */}
  <div className="p-6">
    <div className="grid grid-cols-4 gap-6 mb-8">
      <div className="p-6 bg-blue-50 border border-blue-200 rounded-xl">
        <div className="text-sm text-blue-600 mb-1">Page Views</div>
        <div className="text-3xl font-semibold text-blue-900">1,250</div>
        <div className="text-sm text-blue-600 mt-2">↑ 12% vs last month</div>
      </div>
      
      <div className="p-6 bg-green-50 border border-green-200 rounded-xl">
        <div className="text-sm text-green-600 mb-1">Demo Requests</div>
        <div className="text-3xl font-semibold text-green-900">12</div>
        <div className="text-sm text-green-600 mt-2">↑ 3 new this week</div>
      </div>
      
      <div className="p-6 bg-purple-50 border border-purple-200 rounded-xl">
        <div className="text-sm text-purple-600 mb-1">Downloads</div>
        <div className="text-3xl font-semibold text-purple-900">156</div>
        <div className="text-sm text-purple-600 mt-2">↑ 8% vs last month</div>
      </div>
      
      <div className="p-6 bg-orange-50 border border-orange-200 rounded-xl">
        <div className="text-sm text-orange-600 mb-1">Watching</div>
        <div className="text-3xl font-semibold text-orange-900">45</div>
        <div className="text-sm text-orange-600 mt-2">5 new watchers</div>
      </div>
    </div>
    
    {/* Charts Section */}
    <div className="grid grid-cols-2 gap-6">
      {/* Trend Chart */}
      <div className="p-6 border rounded-xl">
        <h3 className="font-semibold mb-4">Page Views Trend</h3>
        {/* Chart component here */}
        <div className="h-64 bg-gray-50 rounded flex items-center justify-center">
          Line Chart Placeholder
        </div>
      </div>
      
      {/* Top Resources */}
      <div className="p-6 border rounded-xl">
        <h3 className="font-semibold mb-4">Top Resources</h3>
        <div className="space-y-3">
          {/* Resource items */}
        </div>
      </div>
    </div>
  </div>
</div>
```

---

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile */
@media (max-width: 640px) {
  - Product Grid: 1 column
  - Tabs: 2 visible + More dropdown
  - Card padding: 16px
  - Hide less important info
}

/* Tablet */
@media (min-width: 641px) and (max-width: 1024px) {
  - Product Grid: 2 columns
  - Tabs: 4 visible + More dropdown
}

/* Desktop */
@media (min-width: 1025px) {
  - Product Grid: 3 columns
  - Tabs: 6 visible + More dropdown
}

/* Large Desktop */
@media (min-width: 1536px) {
  - All 8 tabs visible
  - Product Grid: 3-4 columns
}
```

---

**Document Version**: 1.0  
**Last Updated**: January 26, 2025  
**Author**: VIBE Code Team  
**Status**: Production Ready ✅
