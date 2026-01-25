---
name: redux-toolkit-best-practices
description: Follow Redux Toolkit, React-Redux, and RTK Query best practices for state management. Use when creating Redux slices, RTK Query APIs, connecting components to Redux, or when the user asks about Redux patterns, state management, or Redux Toolkit.
---

# Redux Toolkit Best Practices

## Core Principles

1. **Use Redux Toolkit (RTK) for all Redux code** - Never write plain Redux
2. **Prefer RTK Query for data fetching** - Use createApi instead of manual thunks
3. **Keep state normalized** - Avoid nested objects, use IDs and lookups
4. **Minimize Redux usage** - Only use for truly global/shared state
5. **Use TypeScript** - Leverage typed hooks and selectors

## Store Setup

### Store Configuration

```typescript
// store.ts
import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';

const rootReducer = combineReducers({
  // slices and APIs
});

export function makeStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => 
      getDefaultMiddleware().concat(
        // RTK Query APIs middleware
      ),
    preloadedState,
    devTools: process.env.NODE_ENV !== 'production',
  });
}

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks - ALWAYS use these instead of raw hooks
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

**Key points:**
- Export typed `RootState` and `AppDispatch` types
- Create typed hooks (`useAppDispatch`, `useAppSelector`) and use them everywhere
- Enable DevTools only in development
- Use `makeStore` pattern for Next.js SSR compatibility

## Creating Slices

### Basic Slice Pattern

```typescript
// slice/userSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  currentUser: User | null;
  isLoading: boolean;
}

const initialState: UserState = {
  currentUser: null,
  isLoading: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.currentUser = action.payload;
    },
    clearUser: (state) => {
      state.currentUser = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setUser, clearUser, setLoading } = userSlice.actions;
export default userSlice.reducer;
```

### Best Practices for Slices

1. **Use Immer automatically** - RTK uses Immer, so you can "mutate" state directly
2. **Keep reducers pure** - No side effects, API calls, or async logic
3. **Use PayloadAction for typed actions** - `PayloadAction<YourType>`
4. **Export actions and reducer separately** - Makes imports cleaner
5. **Define initialState with TypeScript** - Helps with type inference

### Async Operations

**❌ Don't use thunks for data fetching:**
```typescript
// BAD - Use RTK Query instead
const fetchUser = createAsyncThunk('user/fetch', async (id: string) => {
  const response = await api.getUser(id);
  return response.data;
});
```

**✅ Use RTK Query:**
```typescript
// GOOD - Use createApi
export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getUser: builder.query<User, string>({
      query: (id) => `users/${id}`,
    }),
  }),
});
```

## RTK Query Best Practices

### API Setup

```typescript
// api/userApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: '/api',
    prepareHeaders: (headers, { getState }) => {
      // Add auth token if needed
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['User', 'Post'], // For cache invalidation
  endpoints: (builder) => ({
    // endpoints here
  }),
});

export const { useGetUserQuery, useUpdateUserMutation } = userApi;
```

### Query Endpoints

```typescript
endpoints: (builder) => ({
  // GET query
  getUser: builder.query<User, string>({
    query: (id) => `users/${id}`,
    providesTags: (result, error, id) => [{ type: 'User', id }],
  }),
  
  // GET list query
  getUsers: builder.query<User[], void>({
    query: () => 'users',
    providesTags: ['User'],
  }),
  
  // POST/PUT mutation
  updateUser: builder.mutation<User, { id: string; data: Partial<User> }>({
    query: ({ id, data }) => ({
      url: `users/${id}`,
      method: 'PUT',
      body: data,
    }),
    invalidatesTags: (result, error, { id }) => [{ type: 'User', id }],
  }),
  
  // DELETE mutation
  deleteUser: builder.mutation<void, string>({
    query: (id) => ({
      url: `users/${id}`,
      method: 'DELETE',
    }),
    invalidatesTags: (result, error, id) => [{ type: 'User', id }],
  }),
}),
```

### Cache Management

- **Use `providesTags`** - Mark what data this endpoint provides
- **Use `invalidatesTags`** - Invalidate related cache when data changes
- **Use `tagTypes`** - Define cache tag types at API level
- **Use `refetchOnMountOrArgChange`** - Control refetch behavior
- **Use `keepUnusedDataFor`** - Control cache retention time

### RTK Query Hooks

```typescript
// In components
const { data, error, isLoading, refetch } = useGetUserQuery(userId);
const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();

// Conditional queries
const { data } = useGetUserQuery(userId, {
  skip: !userId, // Skip if no userId
});

// Polling
const { data } = useGetUsersQuery(undefined, {
  pollingInterval: 5000, // Refetch every 5 seconds
});
```

## Component Integration

### Using Typed Hooks

```typescript
// ✅ GOOD - Use typed hooks
import { useAppDispatch, useAppSelector } from '@/redux/store';

function UserProfile() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.currentUser);
  
  // ...
}

// ❌ BAD - Don't use raw hooks
import { useDispatch, useSelector } from 'react-redux';
```

### Selectors

**Simple selectors (inline):**
```typescript
const user = useAppSelector((state) => state.user.currentUser);
const isLoading = useAppSelector((state) => state.user.isLoading);
```

**Complex selectors (use `createSelector`):**
```typescript
// selectors/userSelectors.ts
import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '@/redux/store';

const selectUserState = (state: RootState) => state.user;

export const selectActiveUsers = createSelector(
  [selectUserState],
  (userState) => userState.users.filter(u => u.isActive)
);
```

**Memoized selectors prevent unnecessary re-renders:**
```typescript
// In component
const activeUsers = useAppSelector(selectActiveUsers);
```

## Next.js Integration

### Provider Setup

```typescript
// provider.tsx
"use client";
import { useRef } from "react";
import { makeStore, RootState } from "./store";
import { Provider } from "react-redux";

const ReduxProvider = ({
  children,
  preloadedState,
}: {
  children: React.ReactNode;
  preloadedState?: Partial<RootState>;
}) => {
  const storeRef = useRef<ReturnType<typeof makeStore> | null>(null);
  
  if (storeRef.current == null) {
    storeRef.current = makeStore(preloadedState);
  }
  
  return <Provider store={storeRef.current}>{children}</Provider>;
};

export { ReduxProvider };
```

**Key points:**
- Use `useRef` to create store once (Next.js App Router pattern)
- Accept `preloadedState` for SSR hydration
- Mark component as `"use client"`

## Common Patterns

### Normalized State

```typescript
// ❌ BAD - Nested state
interface State {
  posts: Array<{
    id: string;
    author: { id: string; name: string };
    comments: Array<{ id: string; text: string }>;
  }>;
}

// ✅ GOOD - Normalized
interface State {
  posts: Record<string, Post>;
  users: Record<string, User>;
  comments: Record<string, Comment>;
  postIds: string[];
}
```

### Action Creators

```typescript
// ✅ GOOD - RTK automatically creates action creators
const { setUser, clearUser } = userSlice.actions;
dispatch(setUser(userData));

// ❌ BAD - Don't manually create action creators
const SET_USER = 'SET_USER';
const setUser = (user: User) => ({ type: SET_USER, payload: user });
```

### Error Handling

```typescript
// RTK Query error handling
const { data, error, isLoading } = useGetUserQuery(userId);

if (error) {
  if ('status' in error) {
    // RTK Query error
    const errMsg = 'error' in error ? error.error : JSON.stringify(error.data);
    return <div>Error: {errMsg}</div>;
  } else {
    // Network error
    return <div>Error: {error.message}</div>;
  }
}
```

## Anti-Patterns to Avoid

1. **❌ Don't put everything in Redux** - Use local state for component-specific data
2. **❌ Don't use thunks for data fetching** - Use RTK Query instead
3. **❌ Don't mutate state in reducers** - RTK uses Immer, but don't return new objects manually
4. **❌ Don't use raw `useDispatch`/`useSelector`** - Always use typed hooks
5. **❌ Don't create action constants** - RTK generates them automatically
6. **❌ Don't nest state deeply** - Normalize your state structure
7. **❌ Don't put derived state in Redux** - Use selectors instead
8. **❌ Don't make API calls in reducers** - Use RTK Query or thunks

## When to Use Redux vs Local State

**Use Redux for:**
- User authentication state
- Global UI state (modals, notifications)
- Shared data across many components
- Server state (use RTK Query)
- Complex state that needs time-travel debugging

**Use Local State for:**
- Form inputs
- Component-specific UI state (open/closed)
- Temporary values
- Derived/computed values
- Data that doesn't need to be shared

## TypeScript Tips

1. **Always type your state interfaces**
2. **Use `PayloadAction<T>` for action types**
3. **Export and use typed hooks (`useAppDispatch`, `useAppSelector`)**
4. **Type RTK Query endpoints with generics**
5. **Use `ReturnType<typeof store.getState>` for RootState**

## Performance Optimization

1. **Use `createSelector` for expensive computations**
2. **Use RTK Query's built-in caching** - Don't refetch unnecessarily
3. **Use `skip` option for conditional queries**
4. **Split large slices** - Keep slices focused and small
5. **Use `shallowEqual` for object comparisons if needed**

```typescript
import { shallowEqual } from 'react-redux';

const users = useAppSelector(
  (state) => state.user.users,
  shallowEqual // Only re-render if array reference changes
);
```
