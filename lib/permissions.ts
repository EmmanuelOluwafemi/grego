export const isBypassRoutes = [
    // "/api/polar/webhook",
    // "/api/inngest(.*)",
    "/api/auth(.*)",
    "/convex(.*)",
]

export const isPublicRoutes = [
    "/login(.*)",
    '/'
]

export const isProtectedRoutes = [
    "/dashboard(.*)"
]