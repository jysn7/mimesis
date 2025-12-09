# Component Documentation

## Core Components Reference

### Header.tsx

Fixed navigation component displayed at the top of all pages.

**Props:** None (utilizes global context)

**State:** None (uses next-themes context for theme state)

**Features:**
- Responsive logo linking to home
- Theme toggle with animated overlay
- Add project button with Awwwards-style animations
- Fixed positioning with backdrop blur
- Smooth animations on mount

**Key Functions:**
- Theme toggle triggering with split-fade animation
- Navigation to add-project route
- Logo opacity transitions on hover

**CSS Variables Used:**
- `--background` - Header background
- `--foreground` - Text color
- `--border` - Button border color

---

### Footer.tsx

Site footer containing branding, navigation, social links, and copyright.

**Props:** None

**State:** None (animation state managed by Framer Motion)

**Features:**
- Multi-column layout responsive to screen size
- Animated decorative grid lines
- Social media icon buttons with hover effects
- Quick navigation links
- Category listing
- Copyright information

**Key Functions:**
- Social icon link handling with color transitions
- Animated content reveal on viewport intersection
- Responsive grid layout adaptation

**CSS Variables Used:**
- `--background` - Footer background
- `--foreground` - Primary text
- `--muted-foreground` - Secondary text
- `--border` - Divider lines

---

### ThemeToggle.tsx

Interactive button component for switching between light and dark modes.

**Props:** None

**State:**
- `mounted` - Hydration safety flag
- `isAnimating` - Animation in progress
- `theme` - Current theme (from next-themes)

**Features:**
- System preference detection
- localStorage persistence
- Smooth fade animation on toggle
- Icon animation with entrance effect
- Disabled state during animation

**Functions:**
```typescript
toggleTheme(): void
// Switches theme with full-screen fade animation
```

**Animation Details:**
- Duration: 400ms
- Easing: cubic-bezier(0.16, 1, 0.3, 1)
- Overlay fades from opaque to transparent
- New theme colors revealed beneath fade

**CSS Variables Used:**
- `--background` - Button background
- `--border` - Button border
- `--foreground` - Icon color

---

### ThemeProvider.tsx

Wrapper component initializing next-themes provider.

**Props:**
- `children: React.ReactNode` - Child components to wrap

**State:** None (managed by next-themes)

**Configuration:**
- `storageKey: "app-theme"` - localStorage key
- `attribute: "class"` - Use class-based theming
- `defaultTheme: "dark"` - Initial theme
- `disableTransitionOnChange: false` - Allow transitions

**Behavior:**
- Initializes theme context on client
- Detects system preference if no saved preference
- Automatically applies theme to document root

---

### GeometricBgProps.tsx

Decorative animated background with grid lines and geometric shapes.

**Props:**
- `variant?: "default" | "dense" | "sparse"` - Density of elements

**State:** None (Framer Motion handles animation state)

**Features:**
- Vertical gradient grid lines (5 lines)
- Horizontal gradient grid lines (3 lines)
- Animated geometric shapes (squares, circles)
- Triangle SVG elements
- Cross mark decorations
- Small circular dots (configurable by variant)

**Animation Timing:**
- Staggered entrance: 0ms to 2100ms total
- Grid lines: 0-500ms with sequential delays
- Shapes: 800-1300ms duration
- Dots: 1600-1900ms duration
- Cross marks: 2000-2100ms duration

**CSS Variables Used:**
- `--foreground` - Line and shape stroke color

**Variants:**
- `default` - Full set of decorative elements
- `dense` - Additional decorative elements (default behavior)
- `sparse` - Minimal set, no small dots

---

### Hero.tsx

Main section component introducing the platform.

**Props:** None

**State:** None

**Features:**
- Large responsive heading
- Descriptive tagline
- Animated entrance
- Responsive grid layout

**Responsive Behavior:**
- Single column on mobile
- Two-column layout on desktop
- Flexible spacing based on viewport

---

### ProjectCard.tsx

Individual project showcase card with hover overlay.

**Props:**
- `project: Project` - Project data object
- `index: number` - Position in list for staggered animation

**State:**
- `isOverlayVisible` - Controls overlay display

**Features:**
- Hover-triggered overlay with project details
- Animated entrance based on index
- Category badge
- Difficulty indicator
- Technology tags display
- Smooth opacity transitions

**Overlay Content:**
- Project description
- Featured technologies
- Key features list
- Learning outcomes
- Time estimate

**Event Handlers:**
- `onMouseEnter` - Show overlay
- `onMouseLeave` - Hide overlay

**CSS Variables Used:**
- `--card` - Card background
- `--card-foreground` - Card text
- `--muted-foreground` - Secondary text

---

### ProjectGrid.tsx

Grid container for project cards with responsive layout.

**Props:**
- `projects: Project[]` - Array of projects to display
- `currentPage: number` - Current pagination page

**State:** None

**Features:**
- Responsive grid layout (1-3 columns)
- Staggered animation of child cards
- Container query aware
- Automatic pagination offset

**Layout Breakpoints:**
- 1 column: small screens
- 2 columns: medium screens (md)
- 3 columns: large screens (lg)

---

### Pagination.tsx

Navigation component for paginated project listings.

**Props:**
- `currentPage: number` - Active page
- `totalPages: number` - Total number of pages
- `onPageChange: (page: number) => void` - Change handler
- `disabled?: boolean` - Disable all buttons

**State:** None

**Features:**
- Previous/Next buttons
- Current page display
- Disabled state on boundary pages
- Animated button transitions
- Smooth spring physics on interactions

**Button Animations:**
- Scale 1.05 on hover (enabled state)
- Scale 0.95 on tap/click
- Opacity 0.5 when disabled
- No animation when disabled

**CSS Variables Used:**
- `--foreground` - Button text color
- `--muted-foreground` - Disabled state color

---

### CategoryFilter.tsx

Multi-select filter component for project categories and technologies.

**Props:**
- `activeCategory: string` - Currently selected category
- `onCategoryChange: (category: string) => void` - Category selection handler
- `selectedTechs: string[]` - Array of selected technologies
- `onTechChange: (techs: string[]) => void` - Technology selection handler
- `onSearch: (query: string) => void` - Search query handler

**State:**
- `searchQuery` - Search input value
- `showTechDropdown` - Technology dropdown visibility

**Features:**
- Horizontal category button list
- Searchable technology multi-select
- Visual indication of selected items
- Animated transitions between states
- Responsive layout adaptation

**Category Buttons:**
- Scale animation on hover (1.05x)
- Border color transition
- Active state highlighting
- Tap feedback (0.95x scale)

**Technology Selector:**
- Text input with search filtering
- Dropdown list of matching technologies
- Selected items display below input
- Remove button for each selected item
- Enter key support for selection

**CSS Variables Used:**
- `--foreground` - Button and text color
- `--border` - Button and input borders
- `--background` - Dropdown background

---

## Form Components

### AddProjectForm

Located in `src/app/add-project/page.tsx`

**Form Fields:**

1. **Title Input** - Text field
   - Validation: Required
   - Placeholder: "Enter project title..."

2. **Description** - Textarea
   - Validation: Required
   - Rows: 5
   - Placeholder: "Describe the project idea in detail..."

3. **Category Select** - Dropdown
   - Options: All non-"ALL" categories
   - Default: "WEBDEV"

4. **Difficulty Select** - Dropdown
   - Options: Beginner, Intermediate, Advanced
   - Default: Intermediate

5. **Time Estimate** - Text field
   - Example: "3-4 weeks"
   - Optional

6. **Technologies** - Dynamic array input
   - Add button with Plus icon
   - Remove button with X icon
   - Validation: At least one required

7. **Features** - Dynamic array input
   - Add button with Plus icon
   - Remove button with X icon
   - Validation: At least one required

8. **Learning Outcomes** - Dynamic array input
   - Add button with Plus icon
   - Remove button with X icon
   - Validation: At least one required

9. **Submit Button** - Awwwards-style animated button
   - Background fill animation on hover
   - Arrow animation and movement
   - Corner accents fade in
   - Form validation on submit

**Validation:**
```typescript
if (!formData.title || !formData.description) {
  // Show error: required fields
}

if (technologies.length === 0 || features.length === 0 || 
    learningOutcomes.length === 0) {
  // Show error: all arrays required
}
```

---

### SubmitIdeaForm

Located in `src/app/submit-idea/page.tsx`

Simplified submission interface with fewer fields.

**Form Fields:**

1. **Title** - Required text input
2. **Description** - Required textarea
3. **Category** - Required select
4. **Difficulty** - Required select

**Status Indicators:**
- Success: Green border, checkmark icon, success message
- Error: Red border, alert icon, error message
- Loading: Submission in progress

**Back Navigation:**
- ArrowLeft icon button
- Links to home page
- Hover color transition

---

## Utility Components

### GeometricBackground Variants

**Default Variant:**
```typescript
<GeometricBackground variant="default" />
```
Includes all grid lines, shapes, dots, and decorative elements.

**Dense Variant:**
```typescript
<GeometricBackground variant="dense" />
```
Maximum number of decorative elements for visual richness.

**Sparse Variant:**
```typescript
<GeometricBackground variant="sparse" />
```
Minimal decorative elements, excludes small dots for cleaner look.

---

## Animation Patterns

### Entrance Animation Pattern

All list items use staggered entrance:
```typescript
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{
  delay: index * 0.1,  // 100ms stagger
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1]
}}
```

### Hover State Pattern

Interactive elements use spring physics:
```typescript
whileHover={{
  scale: 1.05,
  transition: {
    type: 'spring',
    stiffness: 300,
    damping: 20
  }
}}
whileTap={{ scale: 0.95 }}
```

### Page Transition Pattern

Page content fades in on mount:
```typescript
initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
transition={{
  delay: 0.2,
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1]
}}
```

---

## Accessibility Features

### Keyboard Navigation
- All buttons accessible via Tab key
- Enter/Space triggers button actions
- Form inputs have associated labels
- Escape closes dropdowns

### ARIA Labels
- ThemeToggle: `aria-label="Toggle theme"`
- Icon buttons: `aria-label` describing action
- Form inputs: `<label>` elements

### Focus Styles
- Input fields highlight with `focus:border-foreground`
- Buttons show scale change on focus
- High contrast focus visible states

### Color Contrast
- Dark mode: #F5F3F0 on #0A0A0A (WCAG AAA compliant)
- Light mode: #1A1A1A on #E8E4DF (WCAG AAA compliant)
- Muted text: Sufficient contrast for readability

---

## Performance Optimizations

### Component Memoization
```typescript
export default memo(ProjectCard, (prevProps, nextProps) => {
  return prevProps.project.id === nextProps.project.id &&
         prevProps.index === nextProps.index
})
```

### Lazy Animation
Decorative elements animated only when viewport-visible via Framer Motion's `whileInView`.

### CSS Variables
Theme colors applied globally via CSS variables, eliminating need for component re-renders on theme change.
