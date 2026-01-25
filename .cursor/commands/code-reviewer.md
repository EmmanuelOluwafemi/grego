# code-reviewer

Perform comprehensive code reviews focusing on architecture, best practices, performance, and maintainability.

## Usage

When you use `/code-reviewer`, I will:

1. **Analyze the target code** - Review the file(s) you're working on or specify
2. **Check architecture compliance** - Verify alignment with modular architecture principles
3. **Review best practices** - Validate patterns for React, Redux Toolkit, TypeScript, and Next.js
4. **Identify issues** - Find bugs, performance problems, security concerns, and code smells
5. **Provide actionable feedback** - Suggest specific improvements with code examples

## Examples

- `/code-reviewer` - Review the currently open file
- `/code-reviewer components/features/auth/LoginForm.tsx` - Review a specific component
- `/code-reviewer redux/api/authApi.ts` - Review Redux/RTK Query code
- `/code-reviewer app/(auth)/login/page.tsx` - Review a page component
- `/code-reviewer --directory components/features/auth` - Review all files in a directory

## Review Checklist

### Architecture & Organization
- ✅ Proper component placement (ui/ vs features/ vs layout/)
- ✅ Separation of concerns (UI, business logic, API calls)
- ✅ Feature boundaries and module structure
- ✅ File organization and naming conventions
- ✅ Import organization and dependencies

### React Best Practices
- ✅ Component composition and reusability
- ✅ Proper use of hooks (useState, useEffect, custom hooks)
- ✅ Props typing and validation
- ✅ Performance optimizations (memo, useMemo, useCallback)
- ✅ Accessibility (ARIA attributes, keyboard navigation)
- ✅ Error boundaries and error handling

### Redux Toolkit & State Management
- ✅ RTK Query usage for data fetching
- ✅ Slice structure and reducers
- ✅ Typed hooks (useAppDispatch, useAppSelector)
- ✅ State normalization
- ✅ Appropriate state placement (local vs global)

### TypeScript
- ✅ Type safety and proper typing
- ✅ Interface/type definitions
- ✅ Generic usage where appropriate
- ✅ No `any` types (unless justified)
- ✅ Type inference optimization

### Next.js Specific
- ✅ Server vs Client components
- ✅ Route organization and layout structure
- ✅ Data fetching patterns
- ✅ SEO and metadata
- ✅ Performance optimizations (Image, Link, etc.)

### Code Quality
- ✅ Code readability and maintainability
- ✅ DRY principle (Don't Repeat Yourself)
- ✅ Consistent code style
- ✅ Error handling and edge cases
- ✅ Security considerations
- ✅ Performance bottlenecks

### Testing
- ✅ Testability of code structure
- ✅ Missing test coverage areas
- ✅ Test-friendly patterns

## Review Output Format

Each review includes:

1. **Summary** - High-level overview of findings
2. **Strengths** - What's working well
3. **Issues** - Problems found with severity (Critical, High, Medium, Low)
4. **Suggestions** - Specific improvements with code examples
5. **Architecture Notes** - Alignment with project structure
6. **Best Practice Compliance** - Adherence to project standards

## Integration with Skills

The review automatically considers:
- **Frontend Architecture Cleanup** - Modular architecture principles
- **Redux Toolkit Best Practices** - State management patterns
- **React Testing Library** - Testability and testing patterns
- **UI Design Best Practices** - Accessibility and UX considerations

## Focus Areas

### Critical Issues (Must Fix)
- Security vulnerabilities
- Data leaks or privacy issues
- Breaking bugs or crashes
- Performance critical problems
- Type safety violations

### High Priority (Should Fix)
- Architecture violations
- Code duplication
- Missing error handling
- Accessibility issues
- Performance optimizations

### Medium Priority (Consider Fixing)
- Code style inconsistencies
- Missing documentation
- Test coverage gaps
- Refactoring opportunities

### Low Priority (Nice to Have)
- Minor style improvements
- Code organization suggestions
- Documentation enhancements

## Review Context

The reviewer understands:
- Next.js 16 App Router structure
- React 19 patterns and best practices
- Redux Toolkit and RTK Query
- TypeScript strict mode
- Convex backend integration
- Tailwind CSS and shadcn/ui components
- Project-specific architecture patterns
