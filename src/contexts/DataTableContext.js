"use client";

import { createContext, useMemo } from "react";

import { useSyncDbQuery } from "@/queries/useSyncDbQuery";

export const DataTableContext = createContext();

export default function DataTableProvider({ children }) {
  const { data: makeData, ...makeRest } = useSyncDbQuery("CarMake");

  const makeState = useMemo(
    () => ({
      ...makeRest,
      data: makeData?.data || [],
    }),
    [makeData, makeRest],
  );

  const state = useMemo(
    () => ({
      make: makeState,
    }),
    [makeState],
  );

  return (
    <DataTableContext.Provider value={state}>
      {children}
    </DataTableContext.Provider>
  );
}
