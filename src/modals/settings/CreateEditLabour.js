"use client";

import { useCallback, useEffect, useMemo } from "react";
import { Button, Modal, Form, Select, Input, Checkbox } from "antd";

import { handle422Errors } from "@/utils";
import { useSyncDbQuery, useCommonInsertUpdate } from "@/queries";

const { Item, useForm, useWatch } = Form;

export default function CreateEditLabour({ open, onClose, data }) {
  const [form] = useForm();
  const selectedMake = useWatch("car_view", form);

  const { data: makeData } = useSyncDbQuery("CarMake");
  const { data: modelData } = useSyncDbQuery("CarModel");
  const { data: labourServiceTypeData } = useSyncDbQuery("LabourServiceType");
  const {
    data: response,
    isPending,
    isError,
    mutate,
    reset,
  } = useCommonInsertUpdate("labours", "Labour");

  const isEdit = !!data;
  const isSuccess = !!response?.success;
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (values) => {
    const payload = {
      ...values,
      apply_for_all: values?.apply_for_all ? "yes" : "no",
      print_adoption: values?.print_adoption ? "yes" : "no",
    };

    mutate(payload);
  };

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (data) {
      form.setFieldsValue({
        ...data,
        apply_for_all: data?.apply_for_all == "yes",
        print_adoption: data?.print_adoption == "yes",
      });
    }
  }, [data, form]);

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [handleClose, isSuccess]);

  const filteredModels = useMemo(
    () => modelData?.data?.filter((item) => item.make == selectedMake) || [],
    [modelData, selectedMake],
  );

  return (
    <Modal
      title={isEdit ? "Edit Labour" : "Create Labour"}
      onCancel={handleClose}
      open={open}
      width={1000}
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
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Item name="id" hidden />
          <Item
            name="car_view"
            label="Car View"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Select
              showSearch
              size="large"
              placeholder="Car View"
              options={
                makeData?.data?.map(({ make, id }) => ({
                  label: make,
                  value: id,
                })) || []
              }
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Item>
          <Item
            name="price"
            label="Price"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input size="large" placeholder="Price" />
          </Item>
          <Item
            name="car_type"
            label="Car Model"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Select
              showSearch
              size="large"
              placeholder="Car Model"
              options={filteredModels.map(({ model, id }) => ({
                label: model,
                value: id,
              }))}
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Item>
          <Item
            name="service_type"
            label="Service Type"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Select
              showSearch
              size="large"
              placeholder="Service Type"
              options={
                labourServiceTypeData?.data?.map(({ type, id }) => ({
                  label: type,
                  value: String(id),
                })) || []
              }
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Item>
          <Item
            name="name"
            label="Labour Name"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input size="large" placeholder="Labour Name" />
          </Item>

          <div className="font-semibold">
            <Item
              className="!mb-0"
              name="apply_for_all"
              valuePropName="checked"
            >
              <Checkbox size="large">Apply For All</Checkbox>
            </Item>
            <Item name="print_adoption" valuePropName="checked">
              <Checkbox size="large">Print Approval Disclaimer</Checkbox>
            </Item>
          </div>
        </div>
      </Form>
    </Modal>
  );
}
