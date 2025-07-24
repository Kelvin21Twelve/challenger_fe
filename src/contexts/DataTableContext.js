"use client";

import { createContext, useMemo } from "react";

import { useSyncDbQuery } from "@/queries/useSyncDbQuery";

export const DataTableContext = createContext();

export default function DataTableProvider({ children }) {
  const { data: makeData, ...makeRest } = useSyncDbQuery("CarMake");
  const { data: modelData, ...modelRest } = useSyncDbQuery("CarModel");
  const { data: engineData, ...engineRest } = useSyncDbQuery("CarEngine");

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

  const engineState = useMemo(() => {
    const data = engineData?.data || [];
    const filteredData = data.map((item) => ({
      ...item,
      make_name: makeState?.data?.find((make) => make.id == item.make)?.make,
      model_name: modelState?.data?.find((model) => model.id == item.model)
        ?.model,
    }));

    return {
      ...engineRest,
      data: filteredData,
    };
  }, [engineData?.data, engineRest, makeState?.data, modelState?.data]);

  const state = useMemo(
    () => ({
      make: makeState,
      model: modelState,
      engine: engineState,
    }),
    [engineState, makeState, modelState],
  );

  return (
    <DataTableContext.Provider value={state}>
      {children}
    </DataTableContext.Provider>
  );
}
