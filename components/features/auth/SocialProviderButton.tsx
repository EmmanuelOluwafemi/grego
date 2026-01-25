"use client";

import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { GithubIcon } from "@hugeicons/core-free-icons";

type IconType = typeof GithubIcon;

interface SocialProviderButtonProps {
  provider: string;
  icon: IconType;
  onClick?: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
}

export function SocialProviderButton({
  provider,
  icon,
  onClick,
  isLoading = false,
  disabled = false,
  className = "",
}: SocialProviderButtonProps): ReactElement {
  return (
    <Button
      type="button"
      size="lg"
      className={`w-full max-w-[264px] mx-auto ${className}`}
      onClick={onClick}
      disabled={disabled || isLoading}
      aria-label={`Continue with ${provider}`}
    >
      {isLoading ? (
        <span 
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      ) : (
        <HugeiconsIcon icon={icon} className="size-4" aria-hidden="true" />
      )}
      <span>{isLoading ? "Connecting..." : `Continue with ${provider}`}</span>
    </Button>
  );
}
