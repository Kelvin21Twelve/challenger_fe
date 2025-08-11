"use client";

import { useCallback, useEffect } from "react";
import { Button, Modal, Form, Input } from "antd";

import { useUpdateJobCardLabour } from "@/queries";

const { Item, useForm } = Form;

// TODO: API giving error
export default function UpdateLabourModal({ data, open, onClose }) {
  const [form] = useForm();

  const {
    mutate,
    isError,
    isPending,
    isSuccess,
    data: response,
  } = useUpdateJobCardLabour(data?.id || "");

  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (values) => mutate(values);

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
  }, [form, onClose]);

  useEffect(() => {
    form.setFieldsValue(data);
  }, [data, form]);

  useEffect(() => {
    if (response?.success) handleClose();
  }, [handleClose, response]);

  return (
    <Modal
      open={open}
      title="Update Labour"
      onCancel={handleClose}
      footer={[
        <Button
          key="submit"
          type="primary"
          htmlType="button"
          disabled={isLoading}
          onClick={() => form.submit()}
        >
          Submit
        </Button>,
        <Button
          danger
          key="close"
          type="primary"
          htmlType="button"
          onClick={handleClose}
        >
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item name="id" hidden />
        <Item name="job_id" hidden />
        <Item name="labour_name" label="Name">
          <Input size="large" placeholder="Name" disabled />
        </Item>
        <Item
          name="quantity"
          label="Quantity"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input size="large" placeholder="Quantity" type="number" />
        </Item>
        <Item
          name="price"
          label="Price"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input size="large" placeholder="Price" />
        </Item>
      </Form>
    </Modal>
  );
}
