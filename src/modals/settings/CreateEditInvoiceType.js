"use client";

import { useEffect, useCallback } from "react";
import { Button, Input, Modal, Form } from "antd";

import { useCommonInsertUpdate } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditInvoiceType({ open, onClose, data }) {
  const [form] = useForm();

  const isEdit = !!data;
  const { isLoading, isSuccess, mutate, reset } = useCommonInsertUpdate(
    "invoicetype",
    "InvoiceType",
  );

  const handleFinish = (values) => mutate(values);

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [handleClose, isSuccess]);

  return (
    <Modal
      title={isEdit ? "Edit Invoice Type" : "Create Invoice Type"}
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
          name="type"
          label="Type"
          rules={[{ required: true, message: "Please enter invoice type" }]}
        >
          <Input size="large" placeholder="Invoice Type" />
        </Item>
      </Form>
    </Modal>
  );
}
