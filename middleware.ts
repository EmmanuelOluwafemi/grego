import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { isBypassRoutes, isProtectedRoutes, isPublicRoutes } from './lib/permissions';

// Helper function to check if a path matches any route pattern
function matchesRoute(pathname: string, patterns: string[]): boolean {
    return patterns.some(pattern => {
        // Convert pattern to regex (simple pattern matching)
        const regexPattern = pattern
            .replace(/\*/g, '.*')
            .replace(/\(\.\*\)/g, '.*');
        const regex = new RegExp(`^${regexPattern}$`);
        return regex.test(pathname);
    });
}

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // If the request matches a bypass route, skip middleware logic
    if (matchesRoute(pathname, isBypassRoutes)) {
        return NextResponse.next();
    }

    // Check if the user is authenticated
    // Better-auth stores session in cookies - default name is "better-auth.session_token"
    // Also check for "session_token" in case prefix is customized
    const sessionCookie = request.cookies.get('better-auth.session_token') || 
                          request.cookies.get('session_token');
    const authed = !!sessionCookie;

    // If the user is authenticated and tries to access a public route (like login),
    // redirect them to the dashboard
    if (matchesRoute(pathname, isPublicRoutes) && authed) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // If the user is NOT authenticated and tries to access a protected route,
    // redirect them to the login page
    if (matchesRoute(pathname, isProtectedRoutes) && !authed) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // Allow the request to proceed if no redirection is needed
    return NextResponse.next();
}

export const config = {
    // The following matcher runs middleware on all routes
    // except static assets.
    matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
}
