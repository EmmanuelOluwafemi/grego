"use client";
import React, { useMemo } from "react";
import { makeStore, RootState } from "./store";
import { Provider } from "react-redux";

const ReduxProvider = ({
  children,
  preloadedState,
}: {
  children: React.ReactNode;
  preloadedState?: Partial<RootState>;
}) => {
  //   const storeRef = useRef<ReturnType<typeof makeStore> | null>(null)

  //   // Initialize store once - this pattern is safe for singleton stores
  //   // The React compiler warns about ref access during render, but this is intentional
  //   // for creating a stable store instance that persists across re-renders
  //   let store = storeRef.current
  //   if (store == null) {
  //     store = makeStore(preloadedState)
  //     storeRef.current = store
  //   }

  const store = useMemo(() => makeStore(preloadedState), [preloadedState]);

  return <Provider store={store}>{children}</Provider>;
};

export { ReduxProvider };
