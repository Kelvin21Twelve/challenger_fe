"use client";

import { useCallback, useEffect } from "react";
import { Button, Modal, Form, Select, Input } from "antd";

import { useCommonInsertUpdate } from "@/queries";

const { TextArea } = Input;
const { Item, useForm } = Form;

export default function CreateEditVacationType({ open, onClose, data }) {
  const [form] = useForm();

  const { reset, mutate, isLoading, isSuccess } = useCommonInsertUpdate(
    "vac_type",
    "VacationType",
  );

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

  const isEdit = !!data;

  return (
    <Modal
      title={isEdit ? "Edit Vacation Type" : "Create Vacation Type"}
      onCancel={handleClose}
      open={open}
      footer={[
        <Button
          key="submit"
          type="primary"
          htmlType="button"
          loading={isLoading}
          disabled={isLoading}
          onClick={() => form.submit()}
        >
          Submit
        </Button>,
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item name="id" hidden />
        <Item
          name="name"
          label="Name"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input size="large" placeholder="Name" />
        </Item>
        <Item
          name="vac_limit"
          label="Limit"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input size="large" placeholder="Limit" type="number" />
        </Item>
        <Item
          name="is_payable"
          label="Is Payable"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Select
            showSearch
            size="large"
            placeholder="Select"
            options={[
              { label: "Yes", value: true },
              { label: "No", value: false },
            ]}
            filterOption={(input = "", { label = "" } = {}) =>
              label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Item>
        <Item name="description" label="Description">
          <TextArea rows={2} size="large" placeholder="Description(Optional)" />
        </Item>
      </Form>
    </Modal>
  );
}
