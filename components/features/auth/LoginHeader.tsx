import React from "react";

interface LoginHeaderProps {
  title?: string;
  description?: string;
}

export function LoginHeader({
  title = "Welcome Back",
  description = "Login using one of the following providers:",
}: LoginHeaderProps) {
  return (
    <div className="text-center">
      <h3 className="text-3xl font-bold text-white">{title}</h3>
      <p className="text-sm text-muted-foreground mt-2">{description}</p>
    </div>
  );
}
