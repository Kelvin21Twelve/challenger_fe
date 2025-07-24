"use client";

import { createContext, useMemo } from "react";

import { useSyncDbQuery } from "@/queries/useSyncDbQuery";

export const DataTableContext = createContext();

export default function DataTableProvider({ children }) {
  const { data: userData, ...userRest } = useSyncDbQuery("User");
  const { data: roleData, ...roleRest } = useSyncDbQuery("Role");
  const { data: brandData, ...brandRest } = useSyncDbQuery("Brand");
  const { data: makeData, ...makeRest } = useSyncDbQuery("CarMake");
  const { data: visaData, ...visaRest } = useSyncDbQuery("VisaType");
  const { data: labourData, ...labourRest } = useSyncDbQuery("Labour");
  const { data: agencyData, ...agencyRest } = useSyncDbQuery("Agency");
  const { data: modelData, ...modelRest } = useSyncDbQuery("CarModel");
  const { data: colorData, ...colorRest } = useSyncDbQuery("CarColor");
  const { data: engineData, ...engineRest } = useSyncDbQuery("CarEngine");
  const { data: vacationData, ...vacationRest } = useSyncDbQuery("VacType");
  const { data: jobTitleData, ...jobTitleRest } = useSyncDbQuery("JobTitle");
  const { data: supplierData, ...supplierRest } = useSyncDbQuery("Supplier");
  const { data: expenseTypeData, ...expenseTypeRest } =
    useSyncDbQuery("ExpenseType");
  const { data: invoiceTypeData, ...invoiceTypeRest } =
    useSyncDbQuery("InvoiceType");
  const { data: nationalityData, ...nationalityRest } =
    useSyncDbQuery("Nationality");
  const { data: labourServiceTypeData, ...labourServiceTypeRest } =
    useSyncDbQuery("LabourServiceType");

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

  const colorState = useMemo(() => {
    const data = colorData?.data || [];

    return { data };
  }, [colorData?.data, colorRest]);

  const nationalityState = useMemo(() => {
    const data = nationalityData?.data || [];

    return { data };
  }, [nationalityData?.data, nationalityRest]);

  const visaState = useMemo(() => {
    const data = visaData?.data || [];

    return { data };
  }, [visaData?.data, visaRest]);

  const vacationState = useMemo(() => {
    const data = vacationData?.data || [];

    return { data };
  }, [vacationData?.data, vacationRest]);

  const labourServiceTypeState = useMemo(() => {
    const data = labourServiceTypeData?.data || [];

    return { data };
  }, [labourServiceTypeData?.data, labourServiceTypeRest]);

  const labourState = useMemo(() => {
    const data = labourData?.data || [];
    const filteredData = data.map((item) => ({
      ...item,
      labour_service: labourServiceTypeState?.data?.find(
        (service) => service.id == item.service_type,
      )?.type,
    }));

    return {
      ...labourRest,
      data: filteredData,
    };
  }, [labourData?.data, labourRest, labourServiceTypeState?.data]);

  const supplierState = useMemo(() => {
    const data = supplierData?.data || [];

    return { data };
  }, [supplierData?.data, supplierRest]);

  const agencyState = useMemo(() => {
    const data = agencyData?.data || [];

    return { data };
  }, [agencyData?.data, agencyRest]);

  const jobTitleState = useMemo(() => {
    const data = jobTitleData?.data || [];

    return { data };
  }, [jobTitleData?.data, jobTitleRest]);

  const brandState = useMemo(() => {
    const data = brandData?.data || [];

    return { data };
  }, [brandData?.data, brandRest]);

  const invoiceTypeState = useMemo(() => {
    const data = invoiceTypeData?.data || [];

    return { data };
  }, [invoiceTypeData?.data, invoiceTypeRest]);

  const expenseTypeState = useMemo(() => {
    const data = expenseTypeData?.data || [];

    return { data };
  }, [expenseTypeData?.data, expenseTypeRest]);

  const userState = useMemo(() => {
    const data = userData?.data || [];

    return { data };
  }, [userData?.data, userRest]);

  const roleState = useMemo(() => {
    const data = roleData?.data || [];

    return { data };
  }, [roleData?.data, roleRest]);

  const state = useMemo(
    () => ({
      visa: visaState,
      user: userState,
      make: makeState,
      brand: brandState,
      model: modelState,
      color: colorState,
      agency: agencyState,
      labour: labourState,
      engine: engineState,
      department: roleState,
      vacation: vacationState,
      supplier: supplierState,
      jobTitle: jobTitleState,
      expenseType: expenseTypeState,
      invoiceType: invoiceTypeState,
      nationality: nationalityState,
      labourServiceType: labourServiceTypeState,
    }),
    [
      visaData,
      userState,
      makeState,
      colorData,
      roleState,
      modelState,
      labourState,
      engineState,
      agencyState,
      supplierState,
      vacationState,
      nationalityData,
      expenseTypeState,
      labourServiceTypeState,
    ],
  );

  return (
    <DataTableContext.Provider value={state}>
      {children}
    </DataTableContext.Provider>
  );
}
