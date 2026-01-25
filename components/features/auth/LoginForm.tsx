"use client";

import React from "react";
import type { ReactElement } from "react";
import { useLogin } from "@/lib/hooks/useLogin";
import { LoginFormView } from "./LoginFormView";

export function LoginForm(): ReactElement {
  const { isLoading, error, handleGithubLogin } = useLogin();

  return (
    <LoginFormView
      isLoading={isLoading}
      error={error}
      onGithubLogin={handleGithubLogin}
    />
  );
}
