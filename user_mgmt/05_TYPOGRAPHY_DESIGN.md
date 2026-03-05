# User Management - Typography & Design System

## 📋 Table of Contents
1. [Typography](#typography)
2. [Color Palette](#color-palette)
3. [Spacing System](#spacing-system)
4. [Component Styling](#component-styling)
5. [Dark Mode](#dark-mode)
6. [Design Tokens](#design-tokens)

---

## 🔤 Typography

### Font Family

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

**Inter Font Weights Used**:
- Regular (400): Body text
- Medium (500): Buttons, labels, tabs
- Semibold (600): Card titles, section headers
- Bold (700): Page titles (not used in this module)

---

### Typography Scale

| Element | Size | Weight | Line Height | Letter Spacing | Usage |
|---------|------|--------|-------------|----------------|-------|
| Page Title | 24px | 600 | 32px | -0.01em | Page headers |
| Section Title | 20px | 600 | 28px | -0.01em | Modal titles |
| Card Title | 18px | 600 | 24px | 0 | Role/Group card titles |
| Subsection | 16px | 500 | 24px | 0 | Form labels |
| Body | 14px | 400 | 20px | 0 | Table cells, descriptions |
| Small | 12px | 400 | 16px | 0 | Badges, meta info |
| Tiny | 11px | 400 | 14px | 0 | Timestamps, helper text |

---

### Text Styles

```css
/* Page Title */
.page-title {
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}

/* Section Title */
.section-title {
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  color: var(--text-primary);
}

/* Body Text */
.body-text {
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: var(--text-secondary);
}

/* Label */
.form-label {
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--text-primary);
  margin-bottom: 8px;
}

/* Badge Text */
.badge-text {
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

/* Helper Text */
.helper-text {
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  color: var(--text-tertiary);
}
```

---

## 🎨 Color Palette

### Primary Colors

```css
/* Day Mode */
--color-black: #000000;
--color-white: #FFFFFF;

/* Text Colors */
--text-primary: #0F172A;      /* slate-900 */
--text-secondary: #475569;    /* slate-600 */
--text-tertiary: #94A3B8;     /* slate-400 */

/* Border Colors */
--border-primary: #E2E8F0;    /* slate-200 */
--border-hover: #CBD5E1;      /* slate-300 */
--border-active: #000000;     /* black */

/* Background Colors */
--bg-primary: #FFFFFF;
--bg-secondary: #F8FAFC;      /* slate-50 */
--bg-tertiary: #F1F5F9;       /* slate-100 */
```

---

### Status Colors

```css
/* Active/Success */
--status-active-bg: #DCFCE7;        /* green-100 */
--status-active-text: #15803D;      /* green-700 */
--status-active-border: #BBF7D0;    /* green-200 */
--status-active-dot: #16A34A;       /* green-600 */

/* Inactive/Disabled */
--status-inactive-bg: #F3F4F6;      /* gray-100 */
--status-inactive-text: #374151;    /* gray-700 */
--status-inactive-border: #E5E7EB;  /* gray-200 */
--status-inactive-dot: #6B7280;     /* gray-500 */

/* Pending/Warning */
--status-pending-bg: #FEF3C7;       /* yellow-100 */
--status-pending-text: #A16207;     /* yellow-700 */
--status-pending-border: #FDE68A;   /* yellow-200 */
--status-pending-dot: #EAB308;      /* yellow-500 */

/* Error/Danger */
--status-error-bg: #FEE2E2;         /* red-100 */
--status-error-text: #B91C1C;       /* red-700 */
--status-error-border: #FECACA;     /* red-200 */
--status-error-dot: #DC2626;        /* red-600 */
```

---

### Role Badge Colors

**Design Requirement**: All badges use gray border and gray text with only the icon/dot being colorful (for day/night mode compatibility).

```css
/* Role Badge */
--role-badge-bg: transparent;
--role-badge-text: #64748B;         /* slate-500 */
--role-badge-border: #CBD5E1;       /* slate-300 */
--role-badge-icon: #3B82F6;         /* blue-500 (colorful icon) */

/* Example Usage */
.role-badge {
  background: var(--role-badge-bg);
  color: var(--role-badge-text);
  border: 1px solid var(--role-badge-border);
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.role-badge svg {
  color: var(--role-badge-icon);  /* Icon is colorful */
}
```

---

### Interactive States

```css
/* Button - Primary (Black) */
.btn-primary {
  background: #000000;
  color: #FFFFFF;
  border: none;
}

.btn-primary:hover {
  background: #1F2937;  /* gray-800 */
}

.btn-primary:active {
  background: #374151;  /* gray-700 */
}

.btn-primary:disabled {
  background: #9CA3AF;  /* gray-400 */
  cursor: not-allowed;
}

/* Button - Secondary (White) */
.btn-secondary {
  background: #FFFFFF;
  color: #000000;
  border: 1px solid #CBD5E1;  /* slate-300 */
}

.btn-secondary:hover {
  background: #F8FAFC;  /* slate-50 */
  border-color: #94A3B8;  /* slate-400 */
}

/* Link */
.link {
  color: #3B82F6;  /* blue-500 */
  text-decoration: none;
}

.link:hover {
  color: #1D4ED8;  /* blue-700 */
  text-decoration: underline;
}
```

---

## 📏 Spacing System

### Base Unit: 4px

```css
/* Spacing Scale */
--space-1: 4px;    /* 0.25rem */
--space-2: 8px;    /* 0.5rem */
--space-3: 12px;   /* 0.75rem */
--space-4: 16px;   /* 1rem */
--space-5: 20px;   /* 1.25rem */
--space-6: 24px;   /* 1.5rem */
--space-8: 32px;   /* 2rem */
--space-10: 40px;  /* 2.5rem */
--space-12: 48px;  /* 3rem */
--space-16: 64px;  /* 4rem */
```

### Component Spacing

```css
/* Card Padding */
.card {
  padding: 24px;  /* var(--space-6) */
}

/* Modal Padding */
.modal-content {
  padding: 24px;  /* var(--space-6) */
}

/* Table Cell Padding */
.table-cell {
  padding: 12px 16px;  /* var(--space-3) var(--space-4) */
}

/* Form Field Spacing */
.form-field {
  margin-bottom: 16px;  /* var(--space-4) */
}

/* Button Padding */
.btn {
  padding: 8px 16px;  /* var(--space-2) var(--space-4) */
}

/* Badge Padding */
.badge {
  padding: 2px 8px;  /* var(--space-1/2) var(--space-2) */
}
```

---

## 🎨 Component Styling

### Buttons

```css
/* Primary Button */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: #000000;
  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 150ms ease;
}

/* Icon Button */
.btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 150ms ease;
}

.btn-icon:hover {
  background: #F1F5F9;  /* slate-100 */
}
```

---

### Input Fields

```css
.input {
  width: 100%;
  padding: 8px 12px;
  font-size: 14px;
  line-height: 20px;
  color: #0F172A;  /* slate-900 */
  background: #FFFFFF;
  border: 1px solid #CBD5E1;  /* slate-300 */
  border-radius: 8px;
  outline: none;
  transition: all 150ms ease;
}

.input:focus {
  border-color: #000000;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
}

.input:disabled {
  background: #F1F5F9;  /* slate-100 */
  color: #94A3B8;  /* slate-400 */
  cursor: not-allowed;
}

.input::placeholder {
  color: #94A3B8;  /* slate-400 */
}
```

---

### Select Dropdowns

```css
.select {
  width: 100%;
  padding: 8px 32px 8px 12px;
  font-size: 14px;
  color: #0F172A;  /* slate-900 */
  background: #FFFFFF url("data:image/svg+xml...") no-repeat right 12px center;
  background-size: 16px;
  border: 1px solid #CBD5E1;  /* slate-300 */
  border-radius: 8px;
  appearance: none;
  cursor: pointer;
}

.select:focus {
  border-color: #000000;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
}
```

---

### Cards

```css
.card {
  background: #FFFFFF;
  border: 1px solid #E2E8F0;  /* slate-200 */
  border-radius: 12px;
  padding: 24px;
  transition: all 200ms ease;
}

.card:hover {
  border-color: #CBD5E1;  /* slate-300 */
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  color: #0F172A;  /* slate-900 */
  margin-bottom: 8px;
}

.card-description {
  font-size: 14px;
  line-height: 20px;
  color: #64748B;  /* slate-500 */
}
```

---

### Tables

```css
.table {
  width: 100%;
  border-collapse: collapse;
}

.table-header {
  background: #F8FAFC;  /* slate-50 */
  border-bottom: 1px solid #E2E8F0;  /* slate-200 */
}

.table-header-cell {
  padding: 12px 16px;
  font-size: 12px;
  font-weight: 500;
  color: #64748B;  /* slate-500 */
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.table-row {
  border-bottom: 1px solid #E2E8F0;  /* slate-200 */
  transition: background 150ms ease;
}

.table-row:hover {
  background: #F8FAFC;  /* slate-50 */
}

.table-cell {
  padding: 12px 16px;
  font-size: 14px;
  color: #0F172A;  /* slate-900 */
}
```

---

### Badges

```css
/* Status Badge - Active */
.badge-active {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  background: #DCFCE7;  /* green-100 */
  color: #15803D;  /* green-700 */
  border: 1px solid #BBF7D0;  /* green-200 */
  border-radius: 9999px;  /* fully rounded */
  font-size: 12px;
  font-weight: 500;
}

.badge-active .dot {
  width: 6px;
  height: 6px;
  background: #16A34A;  /* green-600 */
  border-radius: 50%;
}

/* Role Badge (Gray with Colorful Icon) */
.badge-role {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  background: transparent;
  color: #64748B;  /* slate-500 - gray text */
  border: 1px solid #CBD5E1;  /* slate-300 - gray border */
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.badge-role svg {
  color: #3B82F6;  /* blue-500 - colorful icon */
  width: 12px;
  height: 12px;
}
```

---

### Modals

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}

.modal {
  background: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  width: 90%;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-header {
  padding: 24px;
  border-bottom: 1px solid #E2E8F0;  /* slate-200 */
}

.modal-title {
  font-size: 20px;
  font-weight: 600;
  color: #0F172A;  /* slate-900 */
}

.modal-body {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
}

.modal-footer {
  padding: 24px;
  border-top: 1px solid #E2E8F0;  /* slate-200 */
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
```

---

## 🌙 Dark Mode

### Color Tokens (Night Mode)

```css
/* Dark Mode Palette */
--dm-bg-primary: #0F172A;         /* slate-900 */
--dm-bg-secondary: #1E293B;       /* slate-800 */
--dm-bg-tertiary: #334155;        /* slate-700 */

--dm-text-primary: #F8FAFC;       /* slate-50 */
--dm-text-secondary: #CBD5E1;     /* slate-300 */
--dm-text-tertiary: #94A3B8;      /* slate-400 */

--dm-border-primary: #334155;     /* slate-700 */
--dm-border-hover: #475569;       /* slate-600 */
--dm-border-active: #FFFFFF;

/* Dark Mode Status Colors */
--dm-status-active-bg: rgba(34, 197, 94, 0.1);
--dm-status-active-text: #86EFAC;  /* green-300 */
--dm-status-active-border: #166534;  /* green-800 */
```

### Implementation

```tsx
// Component with dark mode support
<div className={`
  p-6 rounded-lg border
  ${isDarkMode 
    ? 'bg-neutral-800 border-neutral-700 text-white'
    : 'bg-white border-slate-200 text-black'
  }
`}>
  Content
</div>
```

### Badge Design in Dark Mode

```css
/* Role Badge - Dark Mode (Gray border/text, colorful icon) */
.dark .badge-role {
  background: transparent;
  color: #94A3B8;  /* slate-400 - gray text */
  border: 1px solid #475569;  /* slate-600 - gray border */
}

.dark .badge-role svg {
  color: #60A5FA;  /* blue-400 - colorful icon (brighter for dark bg) */
}
```

---

## 🎯 Design Tokens

### Tailwind Config

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Primary
        primary: '#000000',
        
        // Status
        'status-active': '#16A34A',
        'status-inactive': '#6B7280',
        'status-pending': '#EAB308',
        'status-error': '#DC2626',
        
        // Badge Icons (Colorful)
        'badge-icon-blue': '#3B82F6',
        'badge-icon-green': '#10B981',
        'badge-icon-purple': '#8B5CF6',
      },
      
      borderRadius: {
        'sm': '4px',
        'DEFAULT': '8px',
        'lg': '12px',
        'full': '9999px',
      },
      
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'modal': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      },
    },
  },
};
```

---

## 📐 Layout Grid

### Container Widths

```css
.container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 24px;
}

@media (min-width: 1536px) {
  .container {
    max-width: 1536px;
  }
}
```

### Grid System

```css
.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

/* Responsive */
@media (max-width: 768px) {
  .grid-2, .grid-3, .grid-4 {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .grid-3, .grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

---

## ✨ Animations

```css
/* Fade In */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.fade-in {
  animation: fadeIn 200ms ease-in-out;
}

/* Slide Up */
@keyframes slideUp {
  from {
    transform: translateY(10px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.slide-up {
  animation: slideUp 200ms ease-out;
}

/* Pulse (for loading) */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.skeleton {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  background: #E2E8F0;
  border-radius: 4px;
}
```

---

**Document Version**: 1.0  
**Last Updated**: January 26, 2025  
**Author**: VIBE Code Team  
**Status**: Production Ready ✅
