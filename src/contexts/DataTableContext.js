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
  const { data: customerData, ...customerRest } = useSyncDbQuery("Customer");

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
  }, [makeState, modelData, modelRest]);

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
  }, [engineData, engineRest, makeState, modelState]);

  const colorState = useMemo(
    () => ({
      ...colorRest,
      data: colorData?.data || [],
    }),
    [colorData, colorRest],
  );

  const nationalityState = useMemo(
    () => ({
      ...nationalityRest,
      data: nationalityData?.data || [],
    }),
    [nationalityData, nationalityRest],
  );

  const visaState = useMemo(
    () => ({
      ...visaRest,
      data: visaData?.data || [],
    }),
    [visaData, visaRest],
  );

  const vacationState = useMemo(
    () => ({
      ...vacationRest,
      data: vacationData?.data || [],
    }),
    [vacationData, vacationRest],
  );

  const labourServiceTypeState = useMemo(
    () => ({
      ...labourServiceTypeRest,
      data: labourServiceTypeData?.data || [],
    }),
    [labourServiceTypeData, labourServiceTypeRest],
  );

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
  }, [labourData, labourRest, labourServiceTypeState]);

  const supplierState = useMemo(
    () => ({
      ...supplierRest,
      data: supplierData?.data || [],
    }),
    [supplierData, supplierRest],
  );

  const agencyState = useMemo(
    () => ({
      ...agencyRest,
      data: agencyData?.data || [],
    }),
    [agencyData, agencyRest],
  );

  const jobTitleState = useMemo(
    () => ({
      ...jobTitleRest,
      data: jobTitleData?.data || [],
    }),
    [jobTitleData, jobTitleRest],
  );

  const brandState = useMemo(
    () => ({
      ...brandRest,
      data: brandData?.data || [],
    }),
    [brandData, brandRest],
  );

  const invoiceTypeState = useMemo(
    () => ({
      ...invoiceTypeRest,
      data: invoiceTypeData?.data || [],
    }),
    [invoiceTypeData, invoiceTypeRest],
  );

  const expenseTypeState = useMemo(
    () => ({
      ...expenseTypeRest,
      data: expenseTypeData?.data || [],
    }),
    [expenseTypeData, expenseTypeRest],
  );

  const userState = useMemo(
    () => ({
      ...userRest,
      data: userData?.data || [],
    }),
    [userData, userRest],
  );

  const roleState = useMemo(
    () => ({
      ...roleRest,
      data: roleData?.data || [],
    }),
    [roleData, roleRest],
  );

  const customerState = useMemo(
    () => ({
      ...customerRest,
      data: customerData?.data || [],
    }),
    [customerData, customerRest],
  );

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
      customer: customerState,
      expenseType: expenseTypeState,
      invoiceType: invoiceTypeState,
      nationality: nationalityState,
      labourServiceType: labourServiceTypeState,
    }),
    [
      visaState,
      userState,
      makeState,
      brandState,
      modelState,
      colorState,
      agencyState,
      labourState,
      engineState,
      roleState,
      vacationState,
      supplierState,
      jobTitleState,
      customerState,
      expenseTypeState,
      invoiceTypeState,
      nationalityState,
      labourServiceTypeState,
    ],
  );

  return (
    <DataTableContext.Provider value={state}>
      {children}
    </DataTableContext.Provider>
  );
}
