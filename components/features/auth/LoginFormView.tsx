import React from "react";
import type { ReactElement } from "react";
import { LoginHeader } from "./LoginHeader";
import { SocialProviderButton } from "./SocialProviderButton";
import { GithubIcon } from "@hugeicons/core-free-icons";

interface LoginFormViewProps {
  isLoading: boolean;
  error: string | null;
  onGithubLogin: () => void;
}

export function LoginFormView({
  isLoading,
  error,
  onGithubLogin,
}: LoginFormViewProps): ReactElement {
  return (
    <div className="w-full px-6">
      <LoginHeader />
      
      <div className="mt-6 w-full flex flex-col items-center justify-center gap-4">
        <SocialProviderButton
          provider="GitHub"
          icon={GithubIcon}
          onClick={onGithubLogin}
          isLoading={isLoading}
        />
        
        {error && (
          <div
            className="w-full max-w-[264px] rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
            role="alert"
            aria-live="polite"
          >
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
