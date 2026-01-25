---
name: frontend-architecture-cleanup
description: Clean up and refactor frontend code to follow modular architecture principles. Identifies architectural issues, enforces separation of concerns, organizes components and state management, and ensures proper file structure. Use when refactoring frontend code, reviewing architecture, organizing components, or when the user asks about modular architecture, code organization, or frontend cleanup.
---

# Frontend Architecture Cleanup

## Core Principles

Modular architecture means:
- **Separation of concerns**: Each module has a single responsibility
- **Loose coupling**: Modules depend on interfaces, not implementations
- **High cohesion**: Related functionality lives together
- **Clear boundaries**: Well-defined module interfaces and dependencies

## Architecture Assessment

Before cleanup, identify issues:

### 1. Component Organization Issues

**Signs of problems:**
- Components in wrong directories (e.g., feature components in `components/ui/`)
- Mixed concerns (UI + business logic + API calls in one component)
- Deep nesting without clear purpose
- Duplicate or similar components across different locations

**Target structure:**
```
components/
├── ui/              # Reusable UI primitives (buttons, inputs, etc.)
├── features/        # Feature-specific components
│   ├── auth/
│   ├── dashboard/
│   └── profile/
└── layout/          # Layout components (headers, sidebars, etc.)
```

### 2. State Management Issues

**Signs of problems:**
- Business logic in components
- API calls directly in components
- Global state for local concerns
- Tight coupling between components and state shape

**Target structure:**
```
redux/
├── api/             # RTK Query APIs (grouped by domain)
├── slice/           # Feature slices
│   ├── auth/
│   ├── user/
│   └── ...
└── store.ts         # Store configuration
```

### 3. File Organization Issues

**Signs of problems:**
- Utility functions scattered across components
- Business logic in page components
- Missing index files for clean imports
- Inconsistent naming conventions

**Target structure:**
```
app/
├── (auth)/
│   └── login/
│       └── page.tsx
├── (dashboard)/
│   └── ...
lib/
├── utils/            # Pure utility functions
├── hooks/            # Custom React hooks
└── types/            # TypeScript types
```

## Cleanup Workflow

### Step 1: Analyze Current Structure

1. Map component dependencies
2. Identify feature boundaries
3. List state management patterns
4. Document current file organization

### Step 2: Identify Refactoring Targets

**Priority order:**
1. **Critical**: Mixed concerns (business logic in UI components)
2. **High**: Wrong directory placement
3. **Medium**: Missing abstractions (reusable hooks, utilities)
4. **Low**: Naming inconsistencies

### Step 3: Refactor Components

**Extract business logic:**
```tsx
// Before: Mixed concerns
function UserProfile() {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    fetch('/api/user').then(r => r.json()).then(setUser);
  }, []);
  
  return <div>{user?.name}</div>;
}

// After: Separated concerns
// hooks/useUser.ts
export function useUser() {
  return useQuery({ queryKey: ['user'], queryFn: fetchUser });
}

// components/features/profile/UserProfile.tsx
function UserProfile() {
  const { data: user } = useUser();
  return <div>{user?.name}</div>;
}
```

**Organize by feature:**
- Move feature-specific components to `components/features/[feature-name]/`
- Keep only reusable primitives in `components/ui/`
- Create feature-specific hooks in `lib/hooks/[feature-name]/`

### Step 4: Refactor State Management

**Group by domain:**
```typescript
// redux/api/auth.ts
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginRequest>({...}),
  }),
});

// redux/slice/auth.ts
export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {...},
});
```

**Rules:**
- One API per domain (auth, user, etc.)
- Slices for local UI state, not server state
- Use RTK Query for server state
- Keep selectors co-located with slices

### Step 5: Organize Utilities and Types

**Create clear boundaries:**
```
lib/
├── utils/
│   ├── format.ts      # Formatting utilities
│   └── validation.ts  # Validation utilities
├── hooks/
│   ├── useAuth.ts
│   └── useTheme.ts
└── types/
    ├── api.ts         # API response types
    └── domain.ts      # Domain types
```

**Rules:**
- Pure functions in `utils/`
- React-specific code in `hooks/`
- Shared types in `types/`
- Feature-specific types with their feature

### Step 6: Update Imports

**Use index files for clean imports:**
```typescript
// components/ui/index.ts
export { Button } from './button';
export { Input } from './input';

// Usage
import { Button, Input } from '@/components/ui';
```

**Enforce import rules:**
- No relative imports beyond one level (`../` is okay, `../../` is not)
- Use `@/` aliases consistently
- Group imports: external → internal → relative

## Refactoring Checklist

When refactoring a component or feature:

- [ ] Business logic extracted to hooks or utilities
- [ ] API calls moved to RTK Query or service layer
- [ ] Component placed in correct directory (ui/ vs features/)
- [ ] Types defined in appropriate location
- [ ] Imports use aliases and index files
- [ ] No circular dependencies
- [ ] Component has single responsibility
- [ ] Props interface is well-defined
- [ ] Error handling is appropriate for the layer

## Common Patterns

### Feature Module Structure

```
features/auth/
├── components/
│   ├── LoginForm.tsx
│   └── RegisterForm.tsx
├── hooks/
│   └── useAuth.ts
├── api/
│   └── authApi.ts
├── types.ts
└── index.ts
```

### Page Component Pattern

```tsx
// app/(auth)/login/page.tsx
import { LoginForm } from '@/components/features/auth';

export default function LoginPage() {
  return (
    <div>
      <LoginForm />
    </div>
  );
}
```

**Rules:**
- Pages are thin wrappers
- No business logic in pages
- Composition over configuration

## Validation

After refactoring, verify:

1. **No circular dependencies**: Check import graph
2. **Clear module boundaries**: Each module has single purpose
3. **Consistent patterns**: Similar features follow same structure
4. **Type safety**: All components properly typed
5. **Testability**: Logic can be tested independently

## Anti-Patterns to Fix

- ❌ **God components**: Large components doing everything
- ❌ **Prop drilling**: Passing props through many layers
- ❌ **Business logic in UI**: API calls or calculations in components
- ❌ **Global state abuse**: Using Redux for local component state
- ❌ **Tight coupling**: Components knowing about implementation details
- ❌ **Scattered utilities**: Same utility function in multiple places

## Quick Reference

**Component placement:**
- `components/ui/` → Reusable, style-only components
- `components/features/[name]/` → Feature-specific components
- `components/layout/` → Layout components

**State management:**
- RTK Query → Server state, API calls
- Redux slices → Global UI state, cross-feature state
- React state → Local component state

**File organization:**
- One component per file (except related small components)
- Co-locate related files (component + types + hooks)
- Use index files for public APIs
