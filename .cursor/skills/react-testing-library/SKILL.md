---
name: react-testing-library
description: Write unit tests for React components using React Testing Library. Follows best practices for testing user interactions, accessibility, and component behavior. Use when writing tests for React components, testing user interactions, or when the user asks about React Testing Library, unit testing React, or component testing.
---

# React Testing Library Testing

## Core Principles

Test components from the user's perspective:
- **Query by role, label, or text** (what users see), not implementation details
- **Test behavior, not implementation** (what happens, not how)
- **Accessibility-first** (queries that work for screen readers work for tests)

## Setup

For Next.js projects, install:

```bash
pnpm add -D @testing-library/react @testing-library/jest-dom @testing-library/user-event jest jest-environment-jsdom @types/jest
```

Create `jest.config.js`:

```javascript
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
}

module.exports = createJestConfig(customJestConfig)
```

Create `jest.setup.js`:

```javascript
import '@testing-library/jest-dom'
```

Add to `package.json`:

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch"
  }
}
```

## Query Priority

Use queries in this order (most preferred to least):

1. **getByRole** - Most accessible, matches ARIA roles
2. **getByLabelText** - For form inputs
3. **getByPlaceholderText** - When no label exists
4. **getByText** - For visible text content
5. **getByDisplayValue** - For form values
6. **getByAltText** - For images
7. **getByTitle** - For title attributes
8. **getByTestId** - Last resort, only when nothing else works

**Avoid**: `container.querySelector` - breaks the user-centric approach

## Basic Component Testing

### Simple Component

```tsx
import { render, screen } from '@testing-library/react';
import { Button } from '@/components/ui/button';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
});
```

### Testing User Interactions

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components/ui/button';

test('calls onClick when clicked', async () => {
  const handleClick = jest.fn();
  const user = userEvent.setup();
  
  render(<Button onClick={handleClick}>Click me</Button>);
  await user.click(screen.getByRole('button'));
  
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

## Testing Forms

### Form Input Testing

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '@/components/ui/input';

test('updates input value on change', async () => {
  const user = userEvent.setup();
  render(<Input placeholder="Enter name" />);
  
  const input = screen.getByPlaceholderText('Enter name');
  await user.type(input, 'John Doe');
  
  expect(input).toHaveValue('John Doe');
});
```

### Form Submission

```tsx
test('submits form with correct values', async () => {
  const handleSubmit = jest.fn();
  const user = userEvent.setup();
  
  render(<LoginForm onSubmit={handleSubmit} />);
  
  await user.type(screen.getByLabelText(/email/i), 'test@example.com');
  await user.type(screen.getByLabelText(/password/i), 'password123');
  await user.click(screen.getByRole('button', { name: /login/i }));
  
  expect(handleSubmit).toHaveBeenCalledWith({
    email: 'test@example.com',
    password: 'password123',
  });
});
```

## Testing with Providers

### Redux Provider

```tsx
import { render } from '@testing-library/react';
import { ReduxProvider } from '@/redux/provider';
import { makeStore } from '@/redux/store';

function renderWithRedux(ui, { preloadedState } = {}) {
  const store = makeStore(preloadedState);
  return {
    ...render(<ReduxProvider preloadedState={preloadedState}>{ui}</ReduxProvider>),
    store,
  };
}

test('renders with Redux state', () => {
  const { getByText } = renderWithRedux(
    <UserProfile />,
    { preloadedState: { user: { name: 'John' } } }
  );
  expect(getByText('John')).toBeInTheDocument();
});
```

### Multiple Providers

```tsx
import { render } from '@testing-library/react';
import { ReduxProvider } from '@/redux/provider';
import { ThemeProvider } from '@/providers/theme-provider';

function renderWithProviders(ui, { preloadedState } = {}) {
  return render(
    <ThemeProvider>
      <ReduxProvider preloadedState={preloadedState}>
        {ui}
      </ReduxProvider>
    </ThemeProvider>
  );
}

test('renders with all providers', () => {
  renderWithProviders(<MyComponent />);
  // test assertions
});
```

## Testing Async Behavior

### Waiting for Content

```tsx
import { render, screen, waitFor } from '@testing-library/react';

test('displays data after loading', async () => {
  render(<DataComponent />);
  
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
  
  await waitFor(() => {
    expect(screen.getByText(/data loaded/i)).toBeInTheDocument();
  });
  
  expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
});
```

### Finding Elements That Appear

```tsx
import { render, screen, findByText } from '@testing-library/react';

test('shows success message', async () => {
  render(<FormComponent />);
  
  // findBy* queries wait automatically
  const message = await screen.findByText(/success/i);
  expect(message).toBeInTheDocument();
});
```

## Testing Accessibility

### ARIA Attributes

```tsx
test('has proper ARIA attributes', () => {
  render(<Button aria-label="Close dialog">×</Button>);
  
  const button = screen.getByRole('button', { name: /close dialog/i });
  expect(button).toHaveAttribute('aria-label', 'Close dialog');
});
```

### Keyboard Navigation

```tsx
import userEvent from '@testing-library/user-event';

test('handles keyboard events', async () => {
  const user = userEvent.setup();
  render(<Input />);
  
  const input = screen.getByRole('textbox');
  await user.type(input, 'test');
  await user.keyboard('{Enter}');
  
  // Assert expected behavior
});
```

## Testing Custom Hooks

### Using renderHook

```tsx
import { renderHook, act } from '@testing-library/react';
import { useCounter } from '@/hooks/useCounter';

test('increments counter', () => {
  const { result } = renderHook(() => useCounter());
  
  act(() => {
    result.current.increment();
  });
  
  expect(result.current.count).toBe(1);
});
```

## Common Patterns

### Testing Conditional Rendering

```tsx
test('shows content when condition is true', () => {
  const { rerender } = render(<Component isVisible={false} />);
  expect(screen.queryByText(/content/i)).not.toBeInTheDocument();
  
  rerender(<Component isVisible={true} />);
  expect(screen.getByText(/content/i)).toBeInTheDocument();
});
```

### Testing Error States

```tsx
test('displays error message', () => {
  render(<Form error="Invalid input" />);
  expect(screen.getByRole('alert')).toHaveTextContent('Invalid input');
});
```

### Testing Lists

```tsx
test('renders list of items', () => {
  const items = ['Item 1', 'Item 2', 'Item 3'];
  render(<ItemList items={items} />);
  
  items.forEach(item => {
    expect(screen.getByText(item)).toBeInTheDocument();
  });
  
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
});
```

## Mocking

### Mock Functions

```tsx
test('calls API on mount', async () => {
  const mockFetch = jest.fn().mockResolvedValue({ data: 'test' });
  jest.spyOn(global, 'fetch').mockImplementation(mockFetch);
  
  render(<DataComponent />);
  
  await waitFor(() => {
    expect(mockFetch).toHaveBeenCalled();
  });
});
```

### Mock Modules

```tsx
jest.mock('@/lib/api', () => ({
  fetchUser: jest.fn().mockResolvedValue({ name: 'John' }),
}));
```

## Best Practices

### DO

- ✅ Query by what the user sees (role, label, text)
- ✅ Test user interactions, not implementation
- ✅ Use `userEvent` over `fireEvent` (more realistic)
- ✅ Wait for async operations with `waitFor` or `findBy*`
- ✅ Clean up after tests (automatic with React Testing Library)
- ✅ Test accessibility as you test functionality

### DON'T

- ❌ Query by test IDs unless necessary
- ❌ Test implementation details (state variables, internal methods)
- ❌ Use `container.querySelector`
- ❌ Forget to handle async operations
- ❌ Test multiple things in one test (one assertion per behavior)

## Test Structure Template

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ComponentName } from './ComponentName';

describe('ComponentName', () => {
  it('should [expected behavior]', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<ComponentName />);
    
    // Act
    await user.click(screen.getByRole('button'));
    
    // Assert
    expect(screen.getByText(/expected result/i)).toBeInTheDocument();
  });
});
```

## Common Assertions

```tsx
// Presence
expect(element).toBeInTheDocument();
expect(element).not.toBeInTheDocument();

// Text content
expect(element).toHaveTextContent('text');
expect(element).toHaveTextContent(/regex/i);

// Attributes
expect(element).toHaveAttribute('aria-label', 'value');
expect(element).toHaveClass('className');

// Form values
expect(input).toHaveValue('value');
expect(input).toBeRequired();
expect(input).toBeDisabled();

// Visibility
expect(element).toBeVisible();
expect(element).not.toBeVisible();
```
