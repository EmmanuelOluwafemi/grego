import { useState } from "react";
import { authClient } from "@/lib/auth-client";

interface UseLoginReturn {
  isLoading: boolean;
  error: string | null;
  handleGithubLogin: () => Promise<void>;
}

export function useLogin(): UseLoginReturn {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGithubLogin = async (): Promise<void> => {
    try {
      setIsLoading(true);
      setError(null);
      
      // signIn.social will redirect to GitHub OAuth, then back to callbackURL
      await authClient.signIn.social({
        provider: "github",
        callbackURL: "/dashboard",
      });
    } catch (err) {
      // Handle specific error types
      if (err instanceof Error) {
        const errorMessage = err.message.toLowerCase();
        
        if (errorMessage.includes("network") || errorMessage.includes("fetch")) {
          setError("Network error. Please check your connection and try again.");
        } else if (errorMessage.includes("cancelled") || errorMessage.includes("abort")) {
          setError("Sign in was cancelled. Please try again.");
        } else if (errorMessage.includes("rate limit")) {
          setError("Too many requests. Please wait a moment and try again.");
        } else {
          setError(err.message || "Failed to sign in with GitHub. Please try again.");
        }
      } else {
        setError("Failed to sign in with GitHub. Please try again.");
      }
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    error,
    handleGithubLogin,
  };
}
