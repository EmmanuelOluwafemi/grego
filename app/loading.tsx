import type { ReactElement } from "react";

export default function Loading(): ReactElement {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div
          className="size-8 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-label="Loading"
        />
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}
