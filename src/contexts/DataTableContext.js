"use client";

import { createContext, useMemo } from "react";

import { useSyncDbQuery } from "@/queries/useSyncDbQuery";

export const DataTableContext = createContext();

export default function DataTableProvider({ children }) {
  const { data: makeData, ...makeRest } = useSyncDbQuery("CarMake");
  const { data: modelData, ...modelRest } = useSyncDbQuery("CarModel");

  const makeState = useMemo(
    () => ({
      ...makeRest,
      data: makeData?.data || [],
    }),
    [makeData, makeRest],
  );

  const modelState = useMemo(() => {
    const data = modelData?.data || [];
    const filteredData = data.map((item) => ({
      ...item,
      make_name: makeState?.data?.find((make) => make.id == item.make)?.make,
    }));

    return {
      ...modelRest,
      data: filteredData,
    };
  }, [makeState?.data, modelData?.data, modelRest]);

  const state = useMemo(
    () => ({
      make: makeState,
      model: modelState,
    }),
    [makeState, modelState],
  );

  return (
    <DataTableContext.Provider value={state}>
      {children}
    </DataTableContext.Provider>
  );
}
