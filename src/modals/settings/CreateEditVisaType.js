"use client";

import { Button, Modal, Form, Input } from "antd";
import { useCallback, useEffect } from "react";

import { handle422Errors } from "@/utils";
import { useCommonInsertUpdate } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditVisaType({ open, onClose, data }) {
  const [form] = useForm();

  const {
    reset,
    mutate,
    isError,
    isPending,
    data: response,
  } = useCommonInsertUpdate("visa_type", "VisaType");

  const isEdit = !!data;
  const isSuccess = !!response?.success;
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (value) => mutate(value);

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (response?.success) handleClose();
  }, [handleClose, response]);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  return (
    <Modal
      title={isEdit ? "Edit Visa Type" : "Create Visa Type"}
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
          name="visa_type"
          label="Visa Type"
          rules={[{ required: true, message: "Please enter Visa Type" }]}
        >
          <Input placeholder="Visa Type" />
        </Item>
      </Form>
    </Modal>
  );
}
