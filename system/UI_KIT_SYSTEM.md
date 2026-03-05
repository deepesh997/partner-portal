# UI Kit & Design System Architecture

## Overview
This document defines the complete UI Kit and Design System for the Partner Portal CRM. It establishes all visual styles, components, patterns, and guidelines to ensure consistency across the entire application and support future VIBE code generation with dynamic structure.

---

## 📁 Recommended Folder Structure

```
/src/app/ui-kit/
├── README.md                           # Implementation guide
├── foundation/
│   ├── colors.ts                       # Complete color palette
│   ├── typography.ts                   # Font system
│   ├── spacing.ts                      # Spacing scale
│   ├── breakpoints.ts                  # Responsive breakpoints
│   ├── shadows.ts                      # Shadow/elevation system
│   ├── borders.ts                      # Border radius values
│   ├── transitions.ts                  # Animation timing
│   └── z-index.ts                      # Layer management
├── tokens/
│   ├── light-theme.ts                  # Light mode tokens
│   ├── dark-theme.ts                   # Dark mode tokens
│   └── theme.types.ts                  # Theme TypeScript types
├── components/
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.module.css
│   │   └── Button.stories.tsx
│   ├── Badge/
│   │   ├── Badge.tsx
│   │   ├── Badge.module.css
│   │   └── Badge.stories.tsx
│   ├── Card/
│   │   ├── Card.tsx
│   │   ├── Card.module.css
│   │   └── Card.stories.tsx
│   ├── Input/
│   │   ├── Input.tsx
│   │   ├── TextArea.tsx
│   │   ├── Select.tsx
│   │   ├── Checkbox.tsx
│   │   └── Input.module.css
│   ├── Modal/
│   │   ├── Modal.tsx
│   │   ├── ModalHeader.tsx
│   │   ├── ModalBody.tsx
│   │   ├── ModalFooter.tsx
│   │   └── Modal.module.css
│   └── Table/
│       ├── Table.tsx
│       ├── TableRow.tsx
│       ├── TableCell.tsx
│       └── Table.module.css
├── patterns/
│   ├── forms.patterns.ts               # Form layout patterns
│   ├── lists.patterns.ts               # List/grid patterns
│   ├── cards.patterns.ts               # Card patterns
│   └── modals.patterns.ts              # Modal patterns
├── hooks/
│   ├── useTheme.ts                     # Theme management
│   ├── useBreakpoint.ts                # Responsive detection
│   └── useColorMode.ts                 # Dark/light mode
├── utils/
│   ├── classnames.ts                   # Class utilities
│   ├── theme-helpers.ts                # Theme helpers
│   └── responsive.ts                   # Responsive utilities
└── styles/
    ├── global.css                      # Global styles
    ├── reset.css                       # CSS reset
    └── utilities.css                   # Utility classes
```

---

## 🎨 Foundation System

### 1. Colors (`foundation/colors.ts`)

#### Color Palette Structure

```typescript
export const colors = {
  // PRIMARY BRAND COLORS
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',  // Main brand color
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  
  // NEUTRAL - LIGHT MODE (Slate)
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  
  // NEUTRAL - DARK MODE (Neutral)
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
  
  // SEMANTIC COLORS
  success: {
    50: '#f0fdf4',
    500: '#22c55e',  // Primary success
    600: '#16a34a',
    700: '#15803d',
  },
  warning: {
    50: '#fffbeb',
    500: '#f97316',  // Primary warning
    600: '#ea580c',
  },
  error: {
    50: '#fef2f2',
    500: '#ef4444',  // Primary error
    600: '#dc2626',
  },
  info: {
    50: '#eff6ff',
    500: '#3b82f6',  // Primary info
    600: '#2563eb',
  },
  
  // TIER COLORS
  tier: {
    platinum: '#e5e4e2',
    gold: '#ffd700',
    silver: '#c0c0c0',
    referral: '#ff8c42',
  },
  
  // LIFECYCLE COLORS (6-state product lifecycle)
  lifecycle: {
    planning: '#3b82f6',      // Blue
    development: '#6366f1',   // Indigo
    beta: '#f59e0b',          // Amber
    production: '#22c55e',    // Green
    maintenance: '#ec4899',   // Pink
    eol: '#6b7280',           // Gray
  },
  
  // STATUS COLORS
  status: {
    active: '#22c55e',        // Green
    inactive: '#6b7280',      // Gray
    pending: '#f97316',       // Orange
    expired: '#ef4444',       // Red
    suspended: '#ef4444',     // Red
  },
  
  // SPECIAL COLORS
  black: '#000000',
  white: '#ffffff',
};
```

#### Color Usage Guidelines

**Text Colors (Theme-aware):**
```typescript
// Light Mode
text: {
  primary: slate[900],      // Main text
  secondary: slate[600],    // Secondary text
  tertiary: slate[500],     // Helper text
  disabled: slate[400],     // Disabled state
}

// Dark Mode
text: {
  primary: neutral[50],     // Main text
  secondary: neutral[300],  // Secondary text
  tertiary: neutral[400],   // Helper text
  disabled: neutral[600],   // Disabled state
}
```

**Background Colors (Theme-aware):**
```typescript
// Light Mode
background: {
  primary: white,           // Main background
  secondary: slate[50],     // Section background
  tertiary: slate[100],     // Elevated background
}

// Dark Mode
background: {
  primary: neutral[900],    // Main background
  secondary: neutral[800],  // Section background
  tertiary: neutral[700],   // Elevated background
}
```

---

### 2. Typography (`foundation/typography.ts`)

#### Font Family
```typescript
export const fontFamily = {
  primary: ['Inter', 'system-ui', 'sans-serif'],
  mono: ['JetBrains Mono', 'monospace'],
};
```

**Font Import (in `/src/styles/fonts.css`):**
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
```

#### Font Sizes
```typescript
export const fontSize = {
  xs: '0.75rem',      // 12px
  sm: '0.875rem',     // 14px
  base: '1rem',       // 16px
  lg: '1.125rem',     // 18px
  xl: '1.25rem',      // 20px
  '2xl': '1.5rem',    // 24px
  '3xl': '1.875rem',  // 30px
  '4xl': '2.25rem',   // 36px
  '5xl': '3rem',      // 48px
};
```

#### Font Weights
```typescript
export const fontWeight = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};
```

#### Line Heights
```typescript
export const lineHeight = {
  tight: 1.25,
  normal: 1.5,
  relaxed: 1.75,
};
```

#### Typography Presets
```typescript
export const typographyPresets = {
  'heading-1': {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold,
    lineHeight: lineHeight.tight,
  },
  'heading-2': {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.semibold,
    lineHeight: lineHeight.tight,
  },
  'heading-3': {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
    lineHeight: lineHeight.normal,
  },
  'body-large': {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.normal,
    lineHeight: lineHeight.relaxed,
  },
  'body-base': {
    fontSize: fontSize.base,
    fontWeight: fontWeight.normal,
    lineHeight: lineHeight.normal,
  },
  'body-small': {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.normal,
    lineHeight: lineHeight.normal,
  },
  'label-medium': {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    lineHeight: lineHeight.normal,
  },
  'caption': {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.normal,
    lineHeight: lineHeight.normal,
  },
};
```

---

### 3. Spacing (`foundation/spacing.ts`)

#### Spacing Scale
```typescript
export const spacing = {
  0: '0',
  0.5: '0.125rem',  // 2px
  1: '0.25rem',     // 4px
  1.5: '0.375rem',  // 6px
  2: '0.5rem',      // 8px
  2.5: '0.625rem',  // 10px
  3: '0.75rem',     // 12px
  4: '1rem',        // 16px
  5: '1.25rem',     // 20px
  6: '1.5rem',      // 24px
  8: '2rem',        // 32px
  10: '2.5rem',     // 40px
  12: '3rem',       // 48px
  16: '4rem',       // 64px
  20: '5rem',       // 80px
  24: '6rem',       // 96px
};
```

#### Semantic Spacing
```typescript
export const semanticSpacing = {
  // Component internal spacing
  component: {
    xs: spacing[1],   // 4px
    sm: spacing[2],   // 8px
    md: spacing[3],   // 12px
    lg: spacing[4],   // 16px
  },
  
  // Between components
  stack: {
    xs: spacing[2],   // 8px
    sm: spacing[3],   // 12px
    md: spacing[4],   // 16px
    lg: spacing[6],   // 24px
    xl: spacing[8],   // 32px
  },
  
  // Container padding
  container: {
    sm: spacing[6],   // 24px - Mobile
    md: spacing[8],   // 32px - Desktop
    lg: spacing[12],  // 48px - Large
  },
  
  // Card spacing
  card: {
    padding: spacing[4],  // 16px
    gap: spacing[3],      // 12px
  },
  
  // Modal spacing
  modal: {
    padding: spacing[6],  // 24px
  },
};
```

---

### 4. Breakpoints (`foundation/breakpoints.ts`)

```typescript
export const breakpoints = {
  sm: '640px',    // Mobile landscape
  md: '768px',    // Tablet
  lg: '1024px',   // Desktop
  xl: '1280px',   // Large desktop
  '2xl': '1536px' // Extra large
};
```

**Usage in CSS:**
```css
/* Mobile first */
.component {
  /* Mobile styles */
}

@media (min-width: 768px) {
  /* Tablet styles */
}

@media (min-width: 1024px) {
  /* Desktop styles */
}
```

---

### 5. Shadows (`foundation/shadows.ts`)

```typescript
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  none: 'none',
};
```

**Usage:**
- **Cards:** `shadow-base`
- **Modals:** `shadow-2xl`
- **Dropdowns:** `shadow-lg`
- **Hover states:** `hover:shadow-md`

---

### 6. Border Radius (`foundation/borders.ts`)

```typescript
export const borderRadius = {
  none: '0',
  sm: '0.125rem',   // 2px
  base: '0.25rem',  // 4px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  full: '9999px',   // Fully rounded
};
```

**Standard Usage:**
- **Buttons:** `rounded-lg` (8px)
- **Inputs:** `rounded-lg` (8px)
- **Cards:** `rounded-xl` (12px)
- **Badges:** `rounded-full`
- **Modals:** `rounded-xl` (12px)

---

### 7. Transitions (`foundation/transitions.ts`)

```typescript
export const transitions = {
  fast: '150ms',
  base: '200ms',
  slow: '300ms',
};

export const easing = {
  ease: 'ease',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
};
```

**Standard Transitions:**
```css
/* Hover effects */
transition: colors 200ms ease;

/* Transform */
transition: transform 300ms ease-out;

/* Opacity */
transition: opacity 200ms ease;
```

---

## 🧱 Component Standards

### Button System

#### Primary Button (Black/White)
```tsx
// Light mode: Black background, white text
// Dark mode: White background, black text
<button className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-800 dark:hover:bg-neutral-200 transition-colors">
  Primary Action
</button>
```

#### Secondary Button (Border only)
```tsx
<button className="border border-slate-300 dark:border-neutral-600 text-slate-700 dark:text-neutral-300 px-4 py-2 rounded-lg font-medium text-sm hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
  Secondary Action
</button>
```

#### Button Sizes
- **Small:** `px-3 py-1.5 text-xs` (height: ~28px)
- **Medium:** `px-4 py-2 text-sm` (height: ~36px)
- **Large:** `px-6 py-3 text-base` (height: ~48px)

---

### Badge System

#### Standard Badge (Gray border, gray text, colored dot/icon only)

**IMPORTANT:** Badges must have:
- Gray border: `border border-slate-300 dark:border-neutral-600`
- Gray text: `text-slate-600 dark:text-neutral-400`
- ONLY the dot or icon should be colorful

```tsx
// Active status badge
<div className="px-2 py-0.5 rounded-full border border-slate-300 dark:border-neutral-600 inline-flex items-center gap-1">
  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
  <span className="text-xs text-slate-600 dark:text-neutral-400">Active</span>
</div>

// Pending status badge
<div className="px-2 py-0.5 rounded-full border border-slate-300 dark:border-neutral-600 inline-flex items-center gap-1">
  <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
  <span className="text-xs text-slate-600 dark:text-neutral-400">Pending</span>
</div>
```

#### Badge Colors (Dot/Icon Only)
- **Active/Success:** `bg-green-500` or `text-green-600`
- **Pending/Warning:** `bg-orange-500` or `text-orange-600`
- **Error/Expired:** `bg-red-500` or `text-red-600`
- **Info/Under Review:** `bg-blue-500` or `text-blue-600`
- **Inactive/Neutral:** `bg-slate-400` or `text-slate-600`

#### Two-Tone Badge (Tier - Status)
```tsx
// Platinum - Expiring Soon
<div className="px-2 py-0.5 rounded-full border border-slate-300 dark:border-neutral-600 inline-flex items-center gap-1">
  <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
  <span className="text-xs">
    <span className="text-slate-600 dark:text-neutral-400">Platinum - </span>
    <span className="text-orange-600">Expiring Soon</span>
  </span>
</div>
```

---

### Card System

#### Standard Card
```tsx
<div className="rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
  {/* Card content */}
</div>
```

#### Card with Hover
```tsx
<div className="rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4 hover:shadow-md transition-shadow cursor-pointer">
  {/* Card content */}
</div>
```

#### Card Sections
```tsx
<div className="rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800">
  {/* Header */}
  <div className="p-4 border-b border-slate-200 dark:border-neutral-700">
    <h3>Card Title</h3>
  </div>
  
  {/* Body */}
  <div className="p-4">
    {/* Content */}
  </div>
  
  {/* Footer */}
  <div className="p-4 border-t border-slate-200 dark:border-neutral-700">
    <button>Action</button>
  </div>
</div>
```

---

### Input System

#### Text Input
```tsx
<input 
  type="text"
  placeholder="Enter text..."
  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-400 focus:ring-2 focus:ring-primary-500 focus:outline-none transition-colors"
/>
```

#### Select Dropdown
```tsx
<select className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:outline-none">
  <option>Option 1</option>
  <option>Option 2</option>
</select>
```

#### Checkbox
```tsx
<label className="flex items-center gap-2 cursor-pointer">
  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 dark:border-neutral-600 text-primary-500 focus:ring-2 focus:ring-primary-500" />
  <span className="text-sm text-slate-700 dark:text-neutral-300">Option</span>
</label>
```

---

### Modal System

#### Standard Modal
```tsx
{/* Backdrop */}
<div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />

{/* Modal */}
<div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-xl shadow-2xl z-50 bg-white dark:bg-neutral-800">
  {/* Header */}
  <div className="sticky top-0 flex items-center justify-between p-6 border-b border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800">
    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Modal Title</h2>
    <button onClick={onClose}>
      <X className="w-5 h-5" />
    </button>
  </div>
  
  {/* Body */}
  <div className="p-6">
    {/* Content */}
  </div>
  
  {/* Footer (optional) */}
  <div className="flex items-center gap-3 p-6 border-t border-slate-200 dark:border-neutral-700">
    <button className="flex-1 bg-slate-100 dark:bg-neutral-700 text-slate-900 dark:text-white px-4 py-2 rounded-lg">
      Cancel
    </button>
    <button className="flex-1 bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-lg">
      Confirm
    </button>
  </div>
</div>
```

---

### Table System

#### Standard Table
```tsx
<div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-neutral-700">
  <table className="w-full">
    <thead className="bg-slate-50 dark:bg-neutral-800 border-b border-slate-200 dark:border-neutral-700">
      <tr>
        <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 dark:text-neutral-400">Column 1</th>
        <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 dark:text-neutral-400">Column 2</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-slate-200 dark:divide-neutral-700">
      <tr className="hover:bg-slate-50 dark:hover:bg-neutral-800">
        <td className="px-4 py-3 text-sm text-slate-900 dark:text-white">Data 1</td>
        <td className="px-4 py-3 text-sm text-slate-900 dark:text-white">Data 2</td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## 📐 Layout Patterns

### Two-Column Grid
```tsx
<div className="grid grid-cols-2 gap-4">
  <div>{/* Item 1 */}</div>
  <div>{/* Item 2 */}</div>
</div>
```

### Three-Column Grid
```tsx
<div className="grid grid-cols-3 gap-4">
  <div>{/* Item 1 */}</div>
  <div>{/* Item 2 */}</div>
  <div>{/* Item 3 */}</div>
</div>
```

### Responsive Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Auto-responsive: 1 col mobile, 2 cols tablet, 3 cols desktop */}
</div>
```

### Form Layout (Two Columns)
```tsx
<div className="grid grid-cols-2 gap-4">
  <div>
    <label className="block text-sm font-medium mb-2">Field 1</label>
    <input type="text" />
  </div>
  <div>
    <label className="block text-sm font-medium mb-2">Field 2</label>
    <input type="text" />
  </div>
</div>
```

---

## ♿ Accessibility Guidelines

### Color Contrast
- **Text on Background:** Minimum 4.5:1 ratio
- **Large Text (18px+):** Minimum 3:1 ratio
- **UI Components:** Minimum 3:1 ratio

### Keyboard Navigation
- All interactive elements must be keyboard accessible
- Visible focus indicators: `focus:ring-2 focus:ring-primary-500`
- Logical tab order
- Escape key closes modals/dropdowns

### Screen Readers
- Use semantic HTML (`<button>`, `<nav>`, `<main>`)
- Provide ARIA labels: `aria-label="Close modal"`
- Alt text for images
- Announce status changes

---

## 📚 Documentation Requirements

### Component Documentation Template

Each component should include:

1. **Purpose:** What the component does
2. **Props:** TypeScript interface with descriptions
3. **Usage Example:** Code snippet
4. **Variants:** Different states/styles
5. **Accessibility:** A11y considerations
6. **Do's and Don'ts:** Best practices

**Example:**
```markdown
## Button Component

### Purpose
Primary action button for user interactions.

### Props
- `variant`: 'primary' | 'secondary'
- `size`: 'sm' | 'md' | 'lg'
- `disabled`: boolean
- `onClick`: () => void

### Usage
```tsx
<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>
```

### Accessibility
- Uses semantic `<button>` element
- Keyboard accessible
- Focus visible
- Disabled state clear
```

---

## ✅ Implementation Checklist

### Phase 1: Foundation
- [ ] Create color system file
- [ ] Create typography system file
- [ ] Create spacing system file
- [ ] Create breakpoints file
- [ ] Create shadows file
- [ ] Create borders file
- [ ] Create transitions file

### Phase 2: Tokens
- [ ] Create light theme tokens
- [ ] Create dark theme tokens
- [ ] Create theme types
- [ ] Create theme utilities

### Phase 3: Components
- [ ] Button component
- [ ] Badge component
- [ ] Card component
- [ ] Input components (text, select, checkbox, radio)
- [ ] Modal components
- [ ] Table components

### Phase 4: Patterns
- [ ] Form patterns
- [ ] List patterns
- [ ] Card patterns
- [ ] Modal patterns

### Phase 5: Documentation
- [ ] Component usage guide
- [ ] Pattern library
- [ ] Accessibility guidelines
- [ ] Contribution guide

---

## 📞 Support & Maintenance

**Owner:** Design System Team  
**Last Updated:** January 28, 2025  
**Version:** 1.0.0  

For questions or updates, contact the design team.
