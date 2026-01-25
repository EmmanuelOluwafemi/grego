/**
 * Validates and exports environment variables with runtime checks.
 * This ensures that required environment variables are present at runtime,
 * not just at build time.
 */

function getEnvVar(name: string, defaultValue?: string): string {
  const value = process.env[name] ?? defaultValue;
  
  if (value === undefined) {
    throw new Error(
      `Missing required environment variable: ${name}. ` +
      `Please check your .env.local file.`
    );
  }
  
  return value;
}

// Client-side environment variables (must be prefixed with NEXT_PUBLIC_)
export const env = {
  NEXT_PUBLIC_CONVEX_URL: getEnvVar("NEXT_PUBLIC_CONVEX_URL"),
  NEXT_PUBLIC_CONVEX_SITE_URL: getEnvVar("NEXT_PUBLIC_CONVEX_SITE_URL"),
} as const;

// Server-side environment variables (not exposed to client)
export const serverEnv = {
  CONVEX_DEPLOY_KEY: process.env.CONVEX_DEPLOY_KEY,
  GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID,
  GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET,
  SITE_URL: process.env.SITE_URL,
} as const;
