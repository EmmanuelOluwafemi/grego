---
name: ui-design-best-practices
description: Applies modern UI/UX design principles, accessibility standards, and best practices when creating or reviewing user interfaces. Use when designing components, building user interfaces, reviewing UI code, or when the user asks about UI design, UX patterns, accessibility, responsive design, or visual design.
---

# UI Design and Best Practices

## Core Principles

### 1. Accessibility First (a11y)

**Always prioritize accessibility:**

- **Semantic HTML**: Use proper HTML elements (`<button>`, `<nav>`, `<main>`, `<form>`, etc.)
- **ARIA attributes**: Use when semantic HTML isn't sufficient (`aria-label`, `aria-describedby`, `aria-invalid`, `aria-expanded`)
- **Keyboard navigation**: All interactive elements must be keyboard accessible
- **Focus management**: Visible focus indicators, logical tab order, trap focus in modals
- **Color contrast**: Minimum 4.5:1 for text, 3:1 for UI components (WCAG AA)
- **Screen reader support**: Test with screen readers, provide descriptive labels

**Example - Accessible button:**
```tsx
<button
  type="button"
  aria-label="Close dialog"
  className="focus-visible:ring-2 focus-visible:ring-ring"
>
  <XIcon aria-hidden="true" />
</button>
```

### 2. Visual Hierarchy

**Guide users' attention effectively:**

- **Size**: Larger elements draw more attention
- **Color**: Use color contrast to establish importance
- **Spacing**: White space creates separation and grouping
- **Typography**: Font weight, size, and style establish hierarchy
- **Position**: Important elements above the fold, primary actions prominent

**Hierarchy checklist:**
- [ ] Most important action is visually prominent
- [ ] Related elements are grouped with spacing
- [ ] Text hierarchy is clear (headings > body > captions)
- [ ] Interactive elements are distinguishable

### 3. Responsive Design

**Design for all screen sizes:**

- **Mobile-first**: Start with mobile, enhance for larger screens
- **Breakpoints**: Use consistent breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)
- **Touch targets**: Minimum 44×44px for touch interfaces
- **Flexible layouts**: Use flexbox/grid, avoid fixed widths
- **Content priority**: Show essential content first on mobile

**Responsive patterns:**
```tsx
// Mobile-first responsive design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Content */}
</div>

// Responsive typography
<h1 className="text-2xl md:text-3xl lg:text-4xl">
  Responsive Heading
</h1>
```

### 4. Color and Contrast

**Use color meaningfully:**

- **Semantic colors**: Use consistent color meanings (red = error, green = success, blue = info)
- **Contrast ratios**: Ensure sufficient contrast for readability
- **Color blindness**: Don't rely solely on color to convey information
- **Dark mode**: Support both light and dark themes
- **Brand colors**: Use sparingly for accents and primary actions

**Color usage:**
- Primary: Main actions, brand elements
- Secondary: Supporting actions
- Destructive: Delete, remove, dangerous actions
- Muted: Disabled states, subtle information
- Accent: Highlights, emphasis

### 5. Typography

**Readable and hierarchical text:**

- **Font sizes**: Clear size scale (12px, 14px, 16px, 18px, 24px, 32px, etc.)
- **Line height**: 1.5-1.6 for body text, tighter for headings
- **Font weight**: Use weight to establish hierarchy (400 normal, 500 medium, 600 semibold, 700 bold)
- **Line length**: 45-75 characters for optimal readability
- **Font pairing**: Limit to 2-3 font families

**Typography scale:**
```tsx
// Heading hierarchy
<h1 className="text-4xl font-bold">Page Title</h1>
<h2 className="text-2xl font-semibold">Section Title</h2>
<h3 className="text-xl font-medium">Subsection</h3>
<p className="text-base leading-relaxed">Body text</p>
<small className="text-sm text-muted-foreground">Caption</small>
```

## Component Design Patterns

### Buttons

**Button best practices:**

- **Clear labels**: Action-oriented text ("Save Changes" not "Submit")
- **Visual hierarchy**: Primary actions prominent, secondary actions subtle
- **Loading states**: Show loading indicator during async operations
- **Disabled states**: Clearly indicate when actions aren't available
- **Icon usage**: Icons enhance clarity, don't replace text for primary actions

```tsx
// Primary action
<Button variant="default" size="lg">
  Save Changes
</Button>

// Secondary action
<Button variant="outline">
  Cancel
</Button>

// Destructive action
<Button variant="destructive">
  Delete Account
</Button>

// With loading state
<Button disabled={isLoading}>
  {isLoading ? <Spinner /> : "Submit"}
</Button>
```

### Forms

**Form design principles:**

- **Labels**: Always visible, associated with inputs
- **Placeholders**: Use for hints, not as labels
- **Validation**: Show errors inline, near the field
- **Required fields**: Indicate clearly (asterisk + "required" text)
- **Help text**: Provide context when needed
- **Grouping**: Group related fields visually
- **Progressive disclosure**: Show advanced options when needed

```tsx
<Field>
  <Label htmlFor="email">
    Email Address <span className="text-destructive">*</span>
  </Label>
  <Input
    id="email"
    type="email"
    aria-invalid={errors.email ? "true" : "false"}
    aria-describedby={errors.email ? "email-error" : "email-help"}
  />
  {errors.email ? (
    <p id="email-error" className="text-sm text-destructive">
      {errors.email}
    </p>
  ) : (
    <p id="email-help" className="text-sm text-muted-foreground">
      We'll never share your email
    </p>
  )}
</Field>
```

### Navigation

**Navigation patterns:**

- **Consistency**: Same navigation structure across pages
- **Breadcrumbs**: For deep hierarchies
- **Active states**: Clearly indicate current location
- **Mobile menu**: Collapsible navigation for mobile
- **Skip links**: Allow keyboard users to skip navigation

### Cards and Containers

**Container design:**

- **Padding**: Consistent internal spacing (16px, 24px, 32px)
- **Borders/Shadows**: Subtle separation from background
- **Grouping**: Related content grouped together
- **Hover states**: Interactive cards should have hover feedback

```tsx
<Card className="p-6 hover:shadow-lg transition-shadow">
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    {/* Content */}
  </CardContent>
</Card>
```

## Interaction Design

### Feedback and States

**Provide clear feedback:**

- **Hover states**: Visual feedback on interactive elements
- **Active states**: Show when element is being activated
- **Focus states**: Visible focus indicators (keyboard navigation)
- **Loading states**: Show progress for async operations
- **Success states**: Confirm completed actions
- **Error states**: Clear error messages with recovery options

### Animations and Transitions

**Use motion purposefully:**

- **Purpose**: Guide attention, provide feedback, improve perceived performance
- **Duration**: 150-300ms for most interactions
- **Easing**: Natural motion curves (ease-in-out)
- **Reduce motion**: Respect `prefers-reduced-motion`
- **Performance**: Use CSS transforms/opacity for smooth animations

```tsx
// Respect reduced motion preference
<div className="transition-all duration-200 motion-reduce:transition-none">
  {/* Content */}
</div>
```

### Error Handling

**Error state design:**

- **Inline errors**: Show near the problematic field
- **Clear messages**: Explain what went wrong and how to fix it
- **Recovery options**: Provide actionable next steps
- **Non-blocking**: Don't prevent users from continuing where possible
- **Visual distinction**: Use color, icons, and styling to indicate errors

```tsx
<div className="rounded-lg border border-destructive bg-destructive/10 p-4">
  <div className="flex items-start gap-3">
    <AlertCircleIcon className="text-destructive mt-0.5" />
    <div>
      <h4 className="font-semibold text-destructive">Error</h4>
      <p className="text-sm text-destructive/90">{errorMessage}</p>
      <Button variant="outline" size="sm" className="mt-2">
        Try Again
      </Button>
    </div>
  </div>
</div>
```

## Layout Principles

### Spacing System

**Consistent spacing:**

- Use a spacing scale (4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px)
- Group related elements with less space
- Separate sections with more space
- Maintain consistent padding/margins

### Grid and Alignment

**Structured layouts:**

- **Grid systems**: Use CSS Grid or Flexbox for layouts
- **Alignment**: Consistent alignment creates visual order
- **Consistency**: Similar elements aligned the same way
- **Whitespace**: Don't fear empty space

### Content Width

**Readable content:**

- **Max width**: Limit line length for readability (max-w-2xl or max-w-3xl for text)
- **Centering**: Center content when appropriate
- **Full width**: Use full width for data tables, dashboards

## Design Review Checklist

When reviewing or creating UI components, verify:

### Accessibility
- [ ] Semantic HTML elements used
- [ ] ARIA attributes when needed
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Color contrast meets WCAG AA
- [ ] Screen reader tested

### Visual Design
- [ ] Clear visual hierarchy
- [ ] Consistent spacing system
- [ ] Appropriate color usage
- [ ] Readable typography
- [ ] Responsive on all screen sizes

### Interaction
- [ ] Hover states defined
- [ ] Loading states handled
- [ ] Error states clear
- [ ] Success feedback provided
- [ ] Animations respect reduced motion

### Usability
- [ ] Clear labels and instructions
- [ ] Error messages helpful
- [ ] Primary actions obvious
- [ ] Content scannable
- [ ] Mobile-friendly

## Common Patterns

### Modal/Dialog
- Focus trap when open
- Close on Escape key
- Close button visible
- Backdrop overlay
- Restore focus on close

### Dropdown/Menu
- Keyboard navigation (arrow keys)
- Close on selection
- Close on outside click
- Proper ARIA attributes

### Toast Notifications
- Non-intrusive positioning
- Auto-dismiss with option to extend
- Accessible to screen readers
- Stack multiple toasts

### Data Tables
- Sortable columns
- Responsive (horizontal scroll on mobile)
- Accessible headers
- Row selection states

## Resources

For detailed implementation examples:
- WCAG 2.1 Guidelines: https://www.w3.org/WAI/WCAG21/quickref/
- Material Design: https://material.io/design
- Human Interface Guidelines: https://developer.apple.com/design/
