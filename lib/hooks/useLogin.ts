import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGithubLogin = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // signIn.social will redirect to GitHub OAuth, then back to callbackURL
      await authClient.signIn.social({
        provider: "github",
        callbackURL: "/",
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to sign in with GitHub. Please try again."
      );
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    error,
    handleGithubLogin,
  };
}
