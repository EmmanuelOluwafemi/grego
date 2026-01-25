import React from "react";
import type { ReactElement } from "react";

export function LoginHeader(): ReactElement {
  return (
    <div className="text-center">
      <h3 className="text-3xl font-bold text-white">Welcome Back</h3>
      <p className="text-sm text-muted-foreground mt-2">
        Login using one of the following providers:
      </p>
    </div>
  );
}
