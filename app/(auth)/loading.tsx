import type { ReactElement } from "react";

export default function AuthLoading(): ReactElement {
  return (
    <div className="w-full lg:w-[612px] h-full md:min-h-screen bg-card flex flex-col items-center justify-center">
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
