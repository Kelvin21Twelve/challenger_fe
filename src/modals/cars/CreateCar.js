"use client";

import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { Button, Select, Modal, Form, Input, Spin } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useCallback, useEffect, useMemo, useState } from "react";

import { useCommonInsertUpdate, useSyncDbQuery } from "@/queries";

const { TextArea } = Input;
const { Item, useForm, useWatch } = Form;

export default function CreateCar({
  open,
  dataId,
  onClose,
  refetchCars,
  isReadOnly = false,
}) {
  const [form] = useForm();
  const selectedYear = useWatch("model", form);
  const selectedMake = useWatch("car_view", form);
  const selectedModel = useWatch("car_type", form);

  const isEdit = !!dataId;

  const { data: agencies, isLoading: agencyLoading } = useSyncDbQuery("Agency");
  const { data: vehicles, isLoading: vehicleLoading } =
    useSyncDbQuery("Vehicle");
  const { data: carMakes, isLoading: makeLoading } = useSyncDbQuery("CarMake");
  const { data: carModels, isLoading: modelsLoading } =
    useSyncDbQuery("CarModel");
  const { data: customers, isLoading: customerLoading } =
    useSyncDbQuery("Customer");
  const { data: carColors, isLoading: colorsLoading } =
    useSyncDbQuery("CarColor");
  const { data: carEngines, isLoading: engineLoading } =
    useSyncDbQuery("CarEngine");

  const isCommonLoading =
    agencyLoading ||
    vehicleLoading ||
    makeLoading ||
    modelsLoading ||
    customerLoading ||
    colorsLoading ||
    engineLoading;

  const {
    mutate,
    isError,
    isPending,
    isSuccess,
    data: insertUpdateResponse,
  } = useCommonInsertUpdate("car", "Vehicle");
  const isLoading = isPending && !isSuccess && !isError;

  const [years, setYears] = useState([]);

  const handleFinish = (values) => {
    const payload = {
      ...values,
      car_model_year: values.model,
    };

    mutate(payload);
  };

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
  }, [form, onClose]);

  const getTitle = () => {
    if (isEdit) return isReadOnly ? "View Car" : "Edit Car";
    return "Create Car";
  };

  const filteredCarModels = useMemo(
    () => carModels?.data?.filter((item) => item.make === selectedMake) || [],
    [carModels, selectedMake],
  );

  const filteredCarEngine = useMemo(
    () =>
      carEngines?.data?.filter(
        (item) => item.model === selectedModel && item.make === selectedMake,
      ) || [],
    [carEngines, selectedMake, selectedModel],
  );

  useEffect(() => {
    if (dataId) {
      const item = vehicles?.data?.find((item) => item.id == dataId);
      if (item) form.setFieldsValue(item);
    }
  }, [carModels?.data, dataId, form, vehicles]);

  useEffect(() => {
    if (selectedModel) {
      const item =
        filteredCarModels?.find((item) => item.id == selectedModel) || [];

      const years = [];
      if (item) {
        const { from_model_year, to_model_year } = item || {};
        const from_year = Number(from_model_year);
        const to_year = Number(to_model_year);

        if (from_year && to_year) {
          const minValue = Math.min(from_year, to_year);
          const maxValue = Math.max(from_year, to_year);
          for (let i = minValue; i <= maxValue; i++) years.push(i);
        } else {
          if (to_year) years.push(to_year);
          if (from_year) years.push(from_year);
        }
      }

      const finalYearsArray = Array.from(new Set(years));
      setYears(finalYearsArray);

      const hasSelectedYearInDropdown = !!finalYearsArray.find(
        (item) => item == selectedYear,
      );

      if (!hasSelectedYearInDropdown) form.setFieldValue("model");
    }
  }, [filteredCarModels, form, selectedModel, selectedYear]);

  useEffect(() => {
    if (selectedMake) {
      const item = filteredCarModels.find((item) => item.id == selectedModel);
      if (!item) form.setFieldValue("car_type");
    }
  }, [filteredCarModels, form, selectedMake, selectedModel]);

  useEffect(() => {
    const item = filteredCarEngine.find(
      (item) => item.make == selectedModel && item.model == selectedModel,
    );
    if (!item) form.setFieldValue("car_engine");
  }, [filteredCarEngine, form, selectedModel, selectedMake]);

  useEffect(() => {
    if (insertUpdateResponse?.success) {
      refetchCars?.();
      handleClose();
    }
  }, [handleClose, insertUpdateResponse, refetchCars]);

  return (
    <Modal
      onCancel={handleClose}
      width={{ xl: "80%" }}
      title={getTitle()}
      open={open}
      footer={[
        !isReadOnly ? (
          <Button
            key="submit"
            type="primary"
            htmlType="button"
            disabled={isLoading}
            onClick={() => form.submit()}
          >
            {isLoading ? "Submitting" : "Submit"}
          </Button>
        ) : null,
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <div className="relative">
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Item name="id" hidden />
          <div className="grid grid-cols-3 gap-x-8 gap-y-0">
            <div className="flex flex-col">
              <div className="flex items-start gap-3">
                <Item
                  name="car_view"
                  className="grow"
                  label="Vehicle Make"
                  rules={[
                    { required: true, message: "This field is required" },
                  ]}
                >
                  <Select
                    showSearch
                    options={
                      carMakes?.data?.map(({ id, make }) => ({
                        label: make,
                        value: String(id),
                      })) || []
                    }
                    filterOption={(input = "", { label = "" } = {}) =>
                      label.toLowerCase().includes(input.toLowerCase())
                    }
                    disabled={isReadOnly}
                    placeholder="Vehicle Make"
                  />
                </Item>
                <Button
                  size="small"
                  type="primary"
                  className="mt-7 w-10"
                  disabled={isReadOnly}
                >
                  <FontAwesomeIcon icon={faPlus} />
                </Button>
              </div>

              <div className="flex items-start gap-3">
                <Item
                  name="car_type"
                  className="grow"
                  label="Vehicle Model"
                  rules={[
                    { required: true, message: "This field is required" },
                  ]}
                >
                  <Select
                    showSearch
                    className="grow"
                    disabled={isReadOnly}
                    placeholder="Vehicle Model"
                    options={
                      filteredCarModels.map(({ id, model }) => ({
                        label: model,
                        value: String(id),
                      })) || []
                    }
                    filterOption={(input = "", { label = "" } = {}) =>
                      label.toLowerCase().includes(input.toLowerCase())
                    }
                  />
                </Item>
                <Button
                  size="small"
                  type="primary"
                  className="mt-7 w-10"
                  disabled={isReadOnly}
                >
                  <FontAwesomeIcon icon={faPlus} />
                </Button>
              </div>

              <Item
                name="model"
                label="Vehicle Year"
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Select
                  showSearch
                  options={years.map((item) => ({
                    label: item,
                    value: item,
                  }))}
                  disabled={isReadOnly}
                  placeholder="Vehicle Year"
                  filterOption={(input = "", { label = "" } = {}) =>
                    label.toLowerCase().includes(input.toLowerCase())
                  }
                />
              </Item>

              <div className="flex items-start gap-3">
                <Item
                  className="grow"
                  name="car_engine"
                  label="Vehicle Engine Type"
                  rules={[
                    { required: true, message: "This field is required" },
                  ]}
                >
                  <Select
                    showSearch
                    options={
                      filteredCarEngine.map(({ id, engine_type }) => ({
                        label: engine_type,
                        value: String(id),
                      })) || []
                    }
                    className="grow"
                    disabled={isReadOnly}
                    placeholder="Vehicle Engine Type"
                    filterOption={(input = "", { label = "" } = {}) =>
                      label.toLowerCase().includes(input.toLowerCase())
                    }
                  />
                </Item>
                <Button
                  size="small"
                  type="primary"
                  className="mt-7 w-10"
                  disabled={isReadOnly}
                >
                  <FontAwesomeIcon icon={faPlus} />
                </Button>
              </div>

              <div className="flex items-start gap-3">
                <Item
                  name="car_make"
                  className="grow"
                  label="Vehicle Agency"
                  rules={[
                    { required: true, message: "This field is required" },
                  ]}
                >
                  <Select
                    showSearch
                    options={
                      agencies?.data?.map(({ id, agency }) => ({
                        label: agency,
                        value: String(id),
                      })) || []
                    }
                    className="grow"
                    disabled={isReadOnly}
                    placeholder="Vehicle Agency"
                    filterOption={(input = "", { label = "" } = {}) =>
                      label.toLowerCase().includes(input.toLowerCase())
                    }
                  />
                </Item>
                <Button
                  size="small"
                  type="primary"
                  className="mt-7 w-10"
                  disabled={isReadOnly}
                >
                  <FontAwesomeIcon icon={faPlus} />
                </Button>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-start gap-3">
                <Item
                  name="car_color"
                  className="grow"
                  label="Vehicle Color"
                  rules={[
                    { required: true, message: "This field is required" },
                  ]}
                >
                  <Select
                    showSearch
                    options={
                      carColors?.data?.map(({ id, color }) => ({
                        label: color,
                        value: String(id),
                      })) || []
                    }
                    placeholder="Color"
                    disabled={isReadOnly}
                    filterOption={(input = "", { label = "" } = {}) =>
                      label.toLowerCase().includes(input.toLowerCase())
                    }
                  />
                </Item>
                <Button
                  size="small"
                  type="primary"
                  className="mt-7 w-10"
                  disabled={isReadOnly}
                >
                  <FontAwesomeIcon icon={faPlus} />
                </Button>
              </div>

              <Item
                name="plate_no"
                label="Plate No"
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Input disabled={isReadOnly || isEdit} placeholder="Plate No" />
              </Item>

              <Item
                name="customer"
                label="Customer"
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Select
                  showSearch
                  options={
                    customers?.data?.map(({ id, cust_name }) => ({
                      label: cust_name,
                      value: String(id),
                    })) || []
                  }
                  disabled={isReadOnly}
                  placeholder="Vehicle Make"
                  filterOption={(input = "", { label = "" } = {}) =>
                    label.toLowerCase().includes(input.toLowerCase())
                  }
                />
              </Item>

              <Item
                name="chasis_no"
                label="Chasis No"
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Input disabled={isReadOnly} placeholder="Chasis No" />
              </Item>

              <Item
                name="driver_name"
                label="Driver Name"
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Input disabled={isReadOnly} placeholder="Driver Name" />
              </Item>
            </div>

            <div className="flex flex-col">
              <Item name="driver_mobile" label="Driver Mobile">
                <Input disabled={isReadOnly} placeholder="Driver Mobile" />
              </Item>

              <Item name="note" label="Note">
                <TextArea rows={4} disabled={isReadOnly} placeholder="Note" />
              </Item>
            </div>
          </div>
        </Form>

        {isCommonLoading && (
          <div className="absolute top-0 left-0 right-0 bottom-0 bg-white/50 flex items-center justify-center">
            <Spin size="large" />
          </div>
        )}
      </div>
    </Modal>
  );
}
