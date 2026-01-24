"use client";
import React, { useRef } from "react";
import { makeStore, RootState } from "./store";
import { Provider } from "react-redux";

const ReduxProvider = ({
  children,
  preloadedState,
}: {
  children: React.ReactNode;
  preloadedState?: Partial<RootState>;
}) => {
  const storeRef = useRef<ReturnType<typeof makeStore> | null>(null)

  // Initialize store once - this pattern is safe for singleton stores
  // Store is created on first render and persists across re-renders
  // Note: React linter warns about ref access, but this is the intended pattern
  // The store is only created once and never recreated, preventing state loss
  if (storeRef.current == null) {
    storeRef.current = makeStore(preloadedState)
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const store = storeRef.current

  return <Provider store={store}>{children}</Provider>;
};

export { ReduxProvider };
