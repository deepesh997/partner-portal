# VIBE Code - UI Guidelines

## Overview

This document defines the UI/UX design system for VIBE Code project management system, ensuring consistency across all screens and components.

---

## Table of Contents

1. [Design Principles](#design-principles)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Components](#components)
5. [Layout Patterns](#layout-patterns)
6. [Interaction Patterns](#interaction-patterns)
7. [Icons](#icons)
8. [Spacing & Sizing](#spacing--sizing)
9. [Accessibility](#accessibility)

---

## Design Principles

### 1. Consistency
- Use standardized components throughout the application
- Maintain consistent spacing, colors, and interactions
- Follow established patterns for similar actions

### 2. Clarity
- Clear visual hierarchy with proper contrast
- Descriptive labels and helpful error messages
- Obvious primary and secondary actions

### 3. Efficiency
- Minimize clicks to complete common tasks
- Keyboard shortcuts for power users
- Inline editing where appropriate

### 4. Accessibility
- WCAG 2.1 AA compliance minimum
- Keyboard navigation support
- Screen reader compatible
- Sufficient color contrast ratios

### 5. Responsiveness
- Mobile-first design approach
- Adaptive layouts for different screen sizes
- Touch-friendly target sizes (minimum 44x44px)

---

## Color System

### Theme Modes

VIBE Code supports two theme modes: **Day Mode** (light) and **Night Mode** (dark).

### Day Mode Colors

**Background Colors:**
```css
--bg-primary: #F8FAFC;      /* slate-50 - Main background */
--bg-secondary: #FFFFFF;    /* white - Cards, panels */
--bg-tertiary: #F1F5F9;     /* slate-100 - Hover states */
```

**Text Colors:**
```css
--text-primary: #0F172A;    /* slate-900 - Headings, primary text */
--text-secondary: #475569;  /* slate-600 - Body text */
--text-tertiary: #94A3B8;   /* slate-400 - Muted text */
```

**Border Colors:**
```css
--border-primary: #E2E8F0;  /* slate-200 - Default borders */
--border-secondary: #CBD5E1; /* slate-300 - Emphasized borders */
```

### Night Mode Colors

**Background Colors:**
```css
--bg-primary: #171717;      /* neutral-900 - Main background */
--bg-secondary: #262626;    /* neutral-800 - Cards, panels */
--bg-tertiary: #404040;     /* neutral-700 - Hover states */
```

**Text Colors:**
```css
--text-primary: #FFFFFF;    /* white - Headings, primary text */
--text-secondary: #D4D4D4;  /* neutral-300 - Body text */
--text-tertiary: #737373;   /* neutral-500 - Muted text */
```

**Border Colors:**
```css
--border-primary: #404040;  /* neutral-700 - Default borders */
--border-secondary: #525252; /* neutral-600 - Emphasized borders */
```

### Semantic Colors

**Status Colors:**
```css
/* Success */
--success-bg: #DCFCE7;      /* green-100 (day) */
--success-text: #166534;    /* green-800 (day) */
--success-dot: #22C55E;     /* green-500 */

/* Warning */
--warning-bg: #FEF3C7;      /* amber-100 (day) */
--warning-text: #92400E;    /* amber-800 (day) */
--warning-dot: #F59E0B;     /* amber-500 */

/* Error */
--error-bg: #FEE2E2;        /* red-100 (day) */
--error-text: #991B1B;      /* red-800 (day) */
--error-dot: #EF4444;       /* red-500 */

/* Info */
--info-bg: #DBEAFE;         /* blue-100 (day) */
--info-text: #1E40AF;       /* blue-800 (day) */
--info-dot: #3B82F6;        /* blue-500 */
```

**Priority Colors:**
```css
--priority-urgent: #EF4444;  /* red-500 */
--priority-high: #F97316;    /* orange-500 */
--priority-medium: #F59E0B;  /* amber-500 */
--priority-low: #3B82F6;     /* blue-500 */
```

**Health Status Colors:**
```css
--health-on-track: #22C55E;  /* green-500 */
--health-at-risk: #F59E0B;   /* amber-500 */
--health-off-track: #EF4444; /* red-500 */
```

### Action Colors

**Primary Actions:**
```css
/* Day Mode */
--btn-primary-bg: #000000;
--btn-primary-text: #FFFFFF;
--btn-primary-hover: #1F2937; /* gray-800 */

/* Night Mode */
--btn-primary-bg: #FFFFFF;
--btn-primary-text: #000000;
--btn-primary-hover: #E5E5E5; /* neutral-200 */
```

**Secondary Actions:**
```css
/* Day Mode */
--btn-secondary-bg: transparent;
--btn-secondary-text: #475569; /* slate-700 */
--btn-secondary-border: #CBD5E1; /* slate-300 */
--btn-secondary-hover-bg: #F1F5F9; /* slate-50 */

/* Night Mode */
--btn-secondary-bg: transparent;
--btn-secondary-text: #D4D4D4; /* neutral-300 */
--btn-secondary-border: #525252; /* neutral-600 */
--btn-secondary-hover-bg: #404040; /* neutral-700 */
```

---

## Typography

### Font Family

**Primary Font:** Inter
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Font Sizes

```css
--text-xs: 0.75rem;     /* 12px */
--text-sm: 0.875rem;    /* 14px */
--text-base: 1rem;      /* 16px */
--text-lg: 1.125rem;    /* 18px */
--text-xl: 1.25rem;     /* 20px */
--text-2xl: 1.5rem;     /* 24px */
--text-3xl: 1.875rem;   /* 30px */
--text-4xl: 2.25rem;    /* 36px */
```

### Font Weights

```css
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### Line Heights

```css
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

### Typography Usage

**Page Titles:**
```css
font-size: 2.25rem;      /* text-4xl */
font-weight: 700;        /* font-bold */
line-height: 1.25;       /* leading-tight */
```

**Section Headers:**
```css
font-size: 1.5rem;       /* text-2xl */
font-weight: 600;        /* font-semibold */
line-height: 1.25;       /* leading-tight */
```

**Card Titles:**
```css
font-size: 1.125rem;     /* text-lg */
font-weight: 600;        /* font-semibold */
line-height: 1.5;        /* leading-normal */
```

**Body Text:**
```css
font-size: 0.875rem;     /* text-sm */
font-weight: 400;        /* font-normal */
line-height: 1.5;        /* leading-normal */
```

**Labels:**
```css
font-size: 0.75rem;      /* text-xs */
font-weight: 500;        /* font-medium */
line-height: 1.5;        /* leading-normal */
text-transform: uppercase;
letter-spacing: 0.05em;
```

---

## Components

### Buttons

#### Primary Button

**Usage:** Main call-to-action, most important action on the page.

**Day Mode:**
```jsx
<button className="px-4 py-2.5 bg-black text-white rounded-lg font-medium text-sm hover:bg-gray-800 transition-colors">
  Create Project
</button>
```

**Night Mode:**
```jsx
<button className="px-4 py-2.5 bg-white text-black rounded-lg font-medium text-sm hover:bg-neutral-200 transition-colors">
  Create Project
</button>
```

#### Secondary Button

**Usage:** Secondary actions, less emphasis than primary.

**Day Mode:**
```jsx
<button className="px-4 py-2.5 border border-slate-300 text-slate-700 rounded-lg font-medium text-sm hover:bg-slate-50 transition-colors">
  Cancel
</button>
```

**Night Mode:**
```jsx
<button className="px-4 py-2.5 border border-neutral-600 text-neutral-300 rounded-lg font-medium text-sm hover:bg-neutral-800 transition-colors">
  Cancel
</button>
```

#### Ghost Button

**Usage:** Tertiary actions, minimal visual weight.

```jsx
<button className="px-4 py-2.5 text-slate-700 dark:text-neutral-300 rounded-lg font-medium text-sm hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors">
  View Details
</button>
```

#### Icon Button

**Usage:** Actions represented by icons only.

```jsx
<button className="p-2 rounded-lg text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors">
  <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
</button>
```

#### Button Sizes

```jsx
/* Small */
<button className="px-3 py-1.5 text-xs">Small Button</button>

/* Medium (default) */
<button className="px-4 py-2.5 text-sm">Medium Button</button>

/* Large */
<button className="px-6 py-3 text-base">Large Button</button>
```

### Badges

#### Standard Badge Pattern

**Rule:** Gray border + Gray text + Colorful dot only

**Day Mode:**
```jsx
<div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full border border-slate-300 text-slate-600 text-xs">
  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
  Active
</div>
```

**Night Mode:**
```jsx
<div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full border border-neutral-600 text-neutral-400 text-xs">
  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
  Active
</div>
```

#### Badge Variations

**Status Badge:**
```jsx
{/* On Track */}
<div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full border border-slate-300 text-slate-600 text-xs">
  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
  On Track
</div>

{/* At Risk */}
<div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full border border-slate-300 text-slate-600 text-xs">
  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
  At Risk
</div>

{/* Off Track */}
<div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full border border-slate-300 text-slate-600 text-xs">
  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
  Off Track
</div>
```

**Priority Badge:**
```jsx
{/* Urgent */}
<div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full border border-slate-300 text-slate-600 text-xs">
  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
  Urgent
</div>

{/* High */}
<div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full border border-slate-300 text-slate-600 text-xs">
  <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
  High
</div>
```

**Count Badge:**
```jsx
<div className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-neutral-700 text-slate-600 dark:text-neutral-400 text-xs">
  24
</div>
```

### Input Fields

#### Text Input

```jsx
<div className="w-full">
  <label className="block text-sm font-medium text-slate-900 dark:text-white mb-1.5">
    Project Name
  </label>
  <input
    type="text"
    placeholder="Enter project name"
    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none focus:border-slate-400 dark:focus:border-neutral-600 transition-colors"
  />
</div>
```

#### Textarea

```jsx
<textarea
  rows={4}
  placeholder="Enter description"
  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none focus:border-slate-400 dark:focus:border-neutral-600 transition-colors resize-none"
/>
```

#### Select Dropdown

```jsx
<select className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-900 dark:text-white outline-none focus:border-slate-400 dark:focus:border-neutral-600 transition-colors">
  <option>Active</option>
  <option>On Hold</option>
  <option>Completed</option>
</select>
```

#### Search Input

```jsx
<div className="relative">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-neutral-500" strokeWidth={1.5} />
  <input
    type="text"
    placeholder="Search projects..."
    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none focus:border-slate-300 dark:focus:border-neutral-600 transition-colors text-sm"
  />
</div>
```

### Cards

#### Standard Card

```jsx
<div className="rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-6">
  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
    Card Title
  </h3>
  <p className="text-sm text-slate-600 dark:text-neutral-400">
    Card content goes here...
  </p>
</div>
```

#### Hoverable Card

```jsx
<div className="rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-6 hover:border-slate-300 dark:hover:border-neutral-600 transition-colors cursor-pointer">
  {/* Content */}
</div>
```

#### Compact Card (List Item)

```jsx
<div className="p-4 border-b border-slate-200 dark:border-neutral-700 hover:bg-slate-50 dark:hover:bg-neutral-750 transition-colors cursor-pointer">
  {/* Content */}
</div>
```

### Tabs

#### Horizontal Tabs (Gmail Style)

```jsx
<div className="border-b border-slate-200 dark:border-neutral-700">
  <div className="flex items-center overflow-x-auto">
    {/* Active Tab */}
    <button className="flex items-center gap-2 px-4 py-3 border-b-2 border-black dark:border-white text-slate-900 dark:text-white text-sm font-medium">
      <Icon className="w-4 h-4" strokeWidth={1.5} />
      Messages
      <span className="px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-neutral-700 text-slate-900 dark:text-white text-xs">
        12
      </span>
    </button>
    
    {/* Inactive Tab */}
    <button className="flex items-center gap-2 px-4 py-3 border-b-2 border-transparent text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-300 hover:bg-slate-50 dark:hover:bg-neutral-750 text-sm font-medium transition-colors">
      <Icon className="w-4 h-4" strokeWidth={1.5} />
      To-Dos
      <span className="px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-neutral-700 text-slate-600 dark:text-neutral-400 text-xs">
        8
      </span>
    </button>
  </div>
</div>
```

### Modals

#### Standard Modal

```jsx
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
  <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden flex flex-col">
    {/* Header */}
    <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-neutral-700">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
        Modal Title
      </h2>
      <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors">
        <X className="w-5 h-5" strokeWidth={1.5} />
      </button>
    </div>
    
    {/* Content */}
    <div className="flex-1 overflow-y-auto p-6">
      {/* Modal content */}
    </div>
    
    {/* Footer */}
    <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-200 dark:border-neutral-700">
      <button className="px-4 py-2.5 border border-slate-300 dark:border-neutral-600 text-slate-700 dark:text-neutral-300 rounded-lg font-medium text-sm hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors">
        Cancel
      </button>
      <button className="px-4 py-2.5 bg-black dark:bg-white text-white dark:text-black rounded-lg font-medium text-sm hover:bg-gray-800 dark:hover:bg-neutral-200 transition-colors">
        Save Changes
      </button>
    </div>
  </div>
</div>
```

### Avatars

#### User Avatar

```jsx
{/* With Image */}
<img
  src="avatar-url"
  alt="User Name"
  className="w-8 h-8 rounded-full"
/>

{/* With Initials */}
<div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 flex items-center justify-center text-xs font-medium">
  JD
</div>

{/* ROCKEYE User */}
<div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 flex items-center justify-center text-xs font-medium">
  RK
</div>

{/* Partner User */}
<div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400 flex items-center justify-center text-xs font-medium">
  TC
</div>
```

#### Avatar Group

```jsx
<div className="flex -space-x-2">
  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-medium border-2 border-white dark:border-neutral-800">
    JD
  </div>
  <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-medium border-2 border-white dark:border-neutral-800">
    TC
  </div>
  <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-xs font-medium border-2 border-white dark:border-neutral-800">
    +3
  </div>
</div>
```

### Progress Bars

```jsx
{/* Linear Progress */}
<div className="w-full h-2 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
  <div className="h-full bg-green-500 rounded-full transition-all" style={{ width: '45%' }} />
</div>

{/* With Label */}
<div className="space-y-2">
  <div className="flex items-center justify-between text-sm">
    <span className="text-slate-600 dark:text-neutral-400">Progress</span>
    <span className="text-slate-900 dark:text-white font-medium">45%</span>
  </div>
  <div className="w-full h-2 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
    <div className="h-full bg-green-500 rounded-full transition-all" style={{ width: '45%' }} />
  </div>
</div>
```

### Tooltips

```jsx
<div className="relative group">
  <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors">
    <Info className="w-4 h-4" strokeWidth={1.5} />
  </button>
  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-slate-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
    Tooltip text
    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-900" />
  </div>
</div>
```

### Dropdown Menus

```jsx
<div className="relative">
  <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors">
    <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
  </button>
  
  {/* Dropdown */}
  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-lg shadow-lg py-1 z-10">
    <button className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors">
      Edit
    </button>
    <button className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors">
      Duplicate
    </button>
    <div className="border-t border-slate-200 dark:border-neutral-700 my-1" />
    <button className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
      Delete
    </button>
  </div>
</div>
```

---

## Layout Patterns

### Page Header

```jsx
<div className="mb-6">
  <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
    Page Title
  </h1>
  <p className="text-slate-600 dark:text-neutral-400">
    Page description goes here
  </p>
</div>
```

### Two-Column Layout

```jsx
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  {/* Sidebar */}
  <div className="lg:col-span-1">
    {/* Sidebar content */}
  </div>
  
  {/* Main Content */}
  <div className="lg:col-span-2">
    {/* Main content */}
  </div>
</div>
```

### Three-Column Grid

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Cards */}
  <div className="rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-6">
    {/* Card content */}
  </div>
</div>
```

### List with Sidebar

```jsx
<div className="flex h-screen">
  {/* Sidebar */}
  <div className="w-80 border-r border-slate-200 dark:border-neutral-700 overflow-y-auto">
    {/* List items */}
  </div>
  
  {/* Detail View */}
  <div className="flex-1 overflow-y-auto">
    {/* Detail content */}
  </div>
</div>
```

---

## Interaction Patterns

### Loading States

```jsx
{/* Skeleton Loader */}
<div className="animate-pulse space-y-4">
  <div className="h-4 bg-slate-200 dark:bg-neutral-700 rounded w-3/4" />
  <div className="h-4 bg-slate-200 dark:bg-neutral-700 rounded w-1/2" />
</div>

{/* Spinner */}
<div className="flex items-center justify-center p-8">
  <div className="w-8 h-8 border-4 border-slate-200 dark:border-neutral-700 border-t-slate-900 dark:border-t-white rounded-full animate-spin" />
</div>
```

### Empty States

```jsx
<div className="flex flex-col items-center justify-center p-12 text-center">
  <Icon className="w-16 h-16 text-slate-400 dark:text-neutral-500 mb-4 opacity-50" strokeWidth={1.5} />
  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
    No items found
  </h3>
  <p className="text-sm text-slate-600 dark:text-neutral-400 mb-6 max-w-sm">
    Get started by creating your first item.
  </p>
  <button className="px-4 py-2.5 bg-black dark:bg-white text-white dark:text-black rounded-lg font-medium text-sm hover:bg-gray-800 dark:hover:bg-neutral-200 transition-colors">
    Create Item
  </button>
</div>
```

### Error States

```jsx
<div className="rounded-lg border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-500/10 p-4">
  <div className="flex items-start gap-3">
    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
    <div>
      <h4 className="font-medium text-red-900 dark:text-red-400 mb-1">
        Error Title
      </h4>
      <p className="text-sm text-red-700 dark:text-red-400/80">
        Error message explaining what went wrong.
      </p>
    </div>
  </div>
</div>
```

### Success Notifications

```jsx
<div className="rounded-lg border border-green-200 dark:border-green-900/50 bg-green-50 dark:bg-green-500/10 p-4">
  <div className="flex items-start gap-3">
    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
    <div>
      <h4 className="font-medium text-green-900 dark:text-green-400 mb-1">
        Success!
      </h4>
      <p className="text-sm text-green-700 dark:text-green-400/80">
        Your changes have been saved successfully.
      </p>
    </div>
  </div>
</div>
```

### Hover Effects

```jsx
{/* Card Hover */}
<div className="rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-6 hover:shadow-lg transition-shadow cursor-pointer">
  {/* Content */}
</div>

{/* Button Hover */}
<button className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:scale-105 transition-transform">
  Hover Me
</button>
```

---

## Icons

### Icon Library

**Primary:** Lucide React (`lucide-react`)

### Icon Usage

```jsx
import { MessageSquare, User, Settings } from 'lucide-react';

{/* Standard Icon */}
<MessageSquare className="w-4 h-4" strokeWidth={1.5} />

{/* With Color */}
<User className="w-4 h-4 text-blue-500" strokeWidth={1.5} />

{/* Larger Icon */}
<Settings className="w-6 h-6" strokeWidth={1.5} />
```

### Common Icons

```jsx
/* Navigation */
<Menu className="w-5 h-5" />
<Home className="w-5 h-5" />
<Settings className="w-5 h-5" />

/* Actions */
<Plus className="w-4 h-4" />
<Edit className="w-4 h-4" />
<Trash2 className="w-4 h-4" />
<MoreVertical className="w-4 h-4" />

/* Status */
<Check className="w-4 h-4" />
<X className="w-4 h-4" />
<AlertCircle className="w-4 h-4" />
<Info className="w-4 h-4" />

/* Project Modules */
<MessageSquare className="w-4 h-4" />  {/* Messages */}
<CheckSquare className="w-4 h-4" />    {/* To-Dos */}
<Calendar className="w-4 h-4" />       {/* Schedule */}
<FileText className="w-4 h-4" />       {/* Files */}
<Book className="w-4 h-4" />           {/* Documents */}
<MessageCircle className="w-4 h-4" />  {/* Chat */}
```

---

## Spacing & Sizing

### Spacing Scale

```css
--spacing-1: 0.25rem;   /* 4px */
--spacing-2: 0.5rem;    /* 8px */
--spacing-3: 0.75rem;   /* 12px */
--spacing-4: 1rem;      /* 16px */
--spacing-6: 1.5rem;    /* 24px */
--spacing-8: 2rem;      /* 32px */
--spacing-12: 3rem;     /* 48px */
```

### Border Radius

```css
--radius-sm: 0.375rem;  /* 6px - Small elements */
--radius-md: 0.5rem;    /* 8px - Buttons, inputs */
--radius-lg: 0.75rem;   /* 12px - Cards */
--radius-xl: 1rem;      /* 16px - Modals */
--radius-full: 9999px;  /* Circular - Badges, avatars */
```

### Container Widths

```css
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-2xl: 1536px;
```

---

## Accessibility

### Keyboard Navigation

**Tab Order:**
- Logical flow from top to bottom, left to right
- Skip links for main content
- Focus visible on all interactive elements

**Focus Styles:**
```jsx
<button className="focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  Button
</button>
```

### Screen Reader Support

**ARIA Labels:**
```jsx
<button aria-label="Close modal">
  <X className="w-5 h-5" />
</button>

<input type="text" aria-label="Search projects" />
```

**ARIA Descriptions:**
```jsx
<button aria-describedby="delete-warning">
  Delete
</button>
<div id="delete-warning" className="sr-only">
  This action cannot be undone
</div>
```

### Color Contrast

**Minimum Ratios:**
- Normal text: 4.5:1
- Large text: 3:1
- UI components: 3:1

**Testing:**
- Use browser DevTools accessibility checker
- WebAIM Contrast Checker tool
- Lighthouse accessibility audit

### Touch Targets

**Minimum Size:** 44x44px for all interactive elements

```jsx
{/* Good - 44x44px minimum */}
<button className="p-3 rounded-lg">
  <Icon className="w-5 h-5" />
</button>

{/* Bad - Too small */}
<button className="p-1 rounded-lg">
  <Icon className="w-3 h-3" />
</button>
```

---

## Responsive Design

### Breakpoints

```css
/* Mobile First */
--screen-sm: 640px;   /* Tablets */
--screen-md: 768px;   /* Small laptops */
--screen-lg: 1024px;  /* Desktops */
--screen-xl: 1280px;  /* Large desktops */
--screen-2xl: 1536px; /* Extra large */
```

### Mobile Optimizations

**Stack on Mobile:**
```jsx
<div className="flex flex-col lg:flex-row gap-6">
  {/* Stacks vertically on mobile, horizontal on desktop */}
</div>
```

**Hide on Mobile:**
```jsx
<div className="hidden lg:block">
  {/* Hidden on mobile, visible on desktop */}
</div>
```

**Responsive Padding:**
```jsx
<div className="px-4 lg:px-8">
  {/* Smaller padding on mobile */}
</div>
```

---

**Document Version**: 1.0  
**Last Updated**: January 2026  
**Maintained By**: ROCKEYE Design Team
