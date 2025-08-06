"use client";

import Swal from "sweetalert2";
import { useCallback, useEffect } from "react";
import { Button, Input, Modal, Form, Select } from "antd";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { SearchIcon } from "@/assets/icons";

import {
  useGetCab,
  useSyncDbQuery,
  useCreateJobCard,
  useSearchCabMutation,
} from "@/queries";

const { Item, useForm, useWatch } = Form;

function SearchForm({ searchCabMutate }) {
  const [form] = useForm();
  const customerSearchValue = useWatch("customer_search", form);

  const { data, isLoading: customerLoading } = useSyncDbQuery("Customer");
  const customers = data?.data || [];

  useEffect(() => {
    if (customerSearchValue) {
      searchCabMutate({ customer_search: customerSearchValue });
    }
  }, [customerSearchValue, searchCabMutate]);

  const handleFinish = (values) => {
    const { customer_search, phone_search, plate_no_search } = values || {};
    const condition = customer_search || phone_search || plate_no_search;

    if (condition) {
      searchCabMutate(values);
      return;
    }

    Swal.fire({ text: "Please fill in at least one field" });
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish}>
      <div className="flex items-start gap-x-8">
        <div className="flex items-start gap-2.5">
          <div className="grow">
            <Item name="customer_search" label="Customer" className="w-72">
              <Select
                showSearch
                size="large"
                placeholder="Customer"
                loading={customerLoading}
                options={customers.map(({ cust_name, id }) => ({
                  label: cust_name,
                  value: id,
                }))}
                filterOption={(input = "", { label = "" } = {}) =>
                  label.toLowerCase().includes(input.toLowerCase())
                }
              />
            </Item>
          </div>

          <Button type="primary" size="small" className="mt-8 w-9">
            <FontAwesomeIcon icon={faPlus} />
          </Button>
        </div>

        <Item name="phone_search" label="Phone">
          <Input placeholder="Phone" size="large" />
        </Item>

        <Item name="plate_no_search" label="Plate No">
          <Input placeholder="Plate No" size="large" />
        </Item>

        <div className="pt-8">
          <Button type="primary" size="small" htmlType="submit">
            <SearchIcon />
          </Button>
        </div>
      </div>
    </Form>
  );
}

function CreateForm({ form, handleFinish, data }) {
  const vehicleId = useWatch("vehicle", form);

  const { data: availableCabList, isLoading: cabsLoading } = useGetCab("");

  useEffect(() => {
    if (data) {
      const { customer } = data || {};
      const { cust_name, phone, mobile, id } = customer || {};

      form.setFieldValue("customer_id", id);
      form.setFieldValue("customer", cust_name);
      form.setFieldValue("phone", mobile || phone);

      form.setFieldValue("vehicle");
      form.setFieldValue("view", "");
      form.setFieldValue("color", "");
      form.setFieldValue("model", "");
      form.setFieldValue("engine", "");
      form.setFieldValue("agency", "");
      form.setFieldValue("plate_no", "");
      form.setFieldValue("model_year", "");
    }
  }, [data, form]);

  useEffect(() => {
    if (vehicleId) {
      const { vehicle } = data || {};
      const item = vehicle?.find((item) => item.id == vehicleId);
      const { agency, color, type, model, plate_no, view, engine } = item || {};

      form.setFieldValue("view", view?.make);
      form.setFieldValue("model_year", model);
      form.setFieldValue("model", type?.model);
      form.setFieldValue("plate_no", plate_no);
      form.setFieldValue("color", color?.color);
      form.setFieldValue("agency", agency?.agency);
      form.setFieldValue("engine", engine?.engine_type);
    }
  }, [data, form, vehicleId]);

  useEffect(() => {
    if (Array.isArray(availableCabList) && availableCabList.length > 0) {
      const { cab_no } = availableCabList[0] || {};
      form.setFieldValue("cab_no", cab_no);
    }
  }, [availableCabList, form]);

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish}>
      <div className="grid grid-cols-2 gap-y-0 gap-x-8">
        <Item name="customer_id" hidden />
        <Item name="view" hidden />
        <Item name="engine" hidden />

        <Item
          name="cab_no"
          label="Cab No"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Select
            size="large"
            placeholder="Cab No"
            loading={cabsLoading}
            options={
              availableCabList?.map(({ cab_no }) => ({
                label: cab_no,
                value: cab_no,
              })) || []
            }
            filterOption={(input = "", { label = "" } = {}) =>
              label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Item>

        <Item name="model" label="Modal">
          <Input placeholder="Modal" size="large" disabled />
        </Item>

        <Item name="customer" label="Customer">
          <Input placeholder="Customer" size="large" disabled />
        </Item>

        <Item name="model_year" label="Model Year">
          <Input placeholder="Model Year" size="large" disabled />
        </Item>

        <Item name="phone" label="Phone">
          <Input placeholder="Phone" size="large" disabled />
        </Item>

        <Item name="color" label="Color">
          <Input placeholder="Color" size="large" disabled />
        </Item>

        <div className="flex items-start gap-4">
          <Item
            name="vehicle"
            label="Vehicle"
            className="grow"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Select
              placeholder="Vehicle"
              size="large"
              options={
                data?.vehicle?.map(({ id, view, type, engine }) => ({
                  label: `${view.make} - ${type.model} - ${engine.engine_type}`,
                  value: id,
                })) || []
              }
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Item>
          <Button type="primary" className="mt-8" disabled={!data?.customer}>
            <FontAwesomeIcon icon={faPlus} />
          </Button>
        </div>

        <Item name="plate_no" label="Plate No">
          <Input placeholder="Plate No" size="large" disabled />
        </Item>

        <Item name="agency" label="Agency">
          <Input placeholder="Agency" size="large" disabled />
        </Item>

        <Item
          label="Odometer"
          name="kilo_meters"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input placeholder="Odometer" size="large" />
        </Item>
      </div>
    </Form>
  );
}

export default function CreateJobCard({ open, onClose, onRefetch }) {
  const [form] = useForm();

  const { data: searchResponse, mutate: searchCabMutate } =
    useSearchCabMutation();

  const {
    mutate,
    isError,
    isPending,
    isSuccess,
    data: response,
  } = useCreateJobCard();

  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => {
    const { model, engine, model_year } = form.getFieldsValue() || {};

    mutate({
      ...form.getFieldsValue(),
      type: model,
      model: model_year,
      car_engine: engine,
      status: "under_test",
    });
  };

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
  }, [form, onClose]);

  useEffect(() => {
    if (response) {
      const { success, msg } = response || {};

      if (success) {
        onRefetch();
        handleClose();
      } else {
        Swal.fire({ text: msg });
      }
    }
  }, [handleClose, onRefetch, response]);

  return (
    <Modal
      title="Create Job Card"
      onCancel={handleClose}
      open={open}
      width={1024}
      footer={[
        <Button
          key="submit"
          type="primary"
          htmlType="button"
          disabled={isLoading}
          onClick={() => form.submit()}
        >
          {isLoading ? "Submitting" : "Submit"}
        </Button>,
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <SearchForm searchCabMutate={searchCabMutate} />
      <hr />
      <CreateForm
        form={form}
        handleFinish={handleFinish}
        data={!!searchResponse?.success ? searchResponse : null}
      />
    </Modal>
  );
}
