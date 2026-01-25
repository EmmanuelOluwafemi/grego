# write-test

Generate unit tests for React components using React Testing Library best practices.

## Usage

When you use `/write-test`, I will:

1. **Analyze the target component** - Read the component file you're working on or specify
2. **Identify test scenarios** - Determine what should be tested (rendering, interactions, edge cases)
3. **Generate test file** - Create a comprehensive test file following React Testing Library patterns
4. **Follow best practices** - Use role-based queries, test user behavior, ensure accessibility

## Examples

- `/write-test` - Test the currently open component
- `/write-test app/(auth)/login/page.tsx` - Test a specific component
- `/write-test components/ui/button.tsx` - Test a UI component

## What Gets Tested

- ✅ Component rendering and visibility
- ✅ User interactions (clicks, typing, form submissions)
- ✅ Conditional rendering and state changes
- ✅ Props and prop variations
- ✅ Accessibility (ARIA attributes, keyboard navigation)
- ✅ Error states and edge cases
- ✅ Integration with providers (Redux, Theme, etc.)

## Test File Location

Tests are created alongside the component:
- `Component.tsx` → `Component.test.tsx`
- `page.tsx` → `page.test.tsx`

The generated tests follow the React Testing Library skill guidelines and use:
- Role-based queries (getByRole, getByLabelText)
- userEvent for interactions
- Proper async handling (waitFor, findBy*)
- Accessibility-first approach
