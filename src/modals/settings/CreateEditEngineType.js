"use client";

import { useEffect, useCallback } from "react";
import { Button, Modal, Form, Select, Input } from "antd";

import { handle422Errors } from "@/utils";
import { useCommonInsertUpdate, useSyncDbQuery } from "@/queries";

const { Item, useForm, useWatch } = Form;

export default function CreateEditEngineType({ open, onClose, data }) {
  const isEdit = !!data;

  const [form] = useForm();
  const selectedMakeId = useWatch("make", form);

  const { data: make } = useSyncDbQuery("CarMake");
  const { data: model } = useSyncDbQuery("CarModel");

  const {
    reset,
    mutate,
    isError,
    isPending,
    data: response,
  } = useCommonInsertUpdate("engine", "CarEngine", "_rec");

  const isSuccess = !!response?.success;
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (value) => mutate(value);

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [form, handleClose, isSuccess]);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  const modelData =
    model?.data?.filter((item) => item.make == selectedMakeId) || [];

  return (
    <Modal
      title={isEdit ? "Edit Engine Type" : "Create Engine Type"}
      onCancel={handleClose}
      open={open}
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
        <Item name="id" hidden />
        <Item
          name="make"
          label="Make"
          rules={[{ required: true, message: "Please enter make" }]}
        >
          <Select
            size="large"
            showSearch
            disabled={isEdit}
            placeholder="Make"
            loading={make?.isLoading}
            options={make?.data?.map((item) => ({
              label: item.make,
              value: String(item.id),
            }))}
            filterOption={(input = "", { label = "" } = {}) =>
              label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Item>
        <Item
          name="model"
          label="Model"
          rules={[{ required: true, message: "Please enter model" }]}
        >
          <Select
            showSearch
            size="large"
            disabled={isEdit}
            placeholder="Model"
            loading={model?.isLoading}
            options={modelData.map((item) => ({
              label: item.model,
              value: String(item.id),
            }))}
            filterOption={(input = "", { label = "" } = {}) =>
              label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Item>

        <Item
          name="engine_type"
          label="Engine Type"
          rules={[{ required: true, message: "Please enter engine type" }]}
        >
          <Input size="large" placeholder="Engine Type" />
        </Item>
        <Item name="liter" label="Liter">
          <Input showSearch size="large" placeholder="Please enter liter" />
        </Item>
      </Form>
    </Modal>
  );
}
