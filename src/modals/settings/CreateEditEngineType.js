"use client";

import { useEffect, useContext } from "react";
import { Button, Modal, Form, Select, Input } from "antd";

import { DataTableContext } from "@/contexts/DataTableContext";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditEngineType({ open, onClose, data }) {
  const [form] = useForm();
  const { make, model } = useContext(DataTableContext) || {};

  const { isError, isPending, isSuccess, mutate } = useCreateEditMakeMutation();

  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => mutate();

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  const isEdit = !!data;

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
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item
          name="make"
          label="Make"
          rules={[{ required: true, message: "Please enter make" }]}
        >
          <Select
            disabled
            showSearch
            size="large"
            loading={make?.isLoading}
            placeholder="-- Select Make --"
            options={make.data.map((item) => ({
              label: item.make,
              value: String(item.id),
            }))}
          />
        </Item>
        <Item
          name="model"
          label="Model"
          rules={[{ required: true, message: "Please enter model" }]}
        >
          <Select
            disabled
            showSearch
            size="large"
            loading={model?.isLoading}
            placeholder="-- Select Model --"
            options={model.data.map((item) => ({
              label: item.model,
              value: String(item.id),
            }))}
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
