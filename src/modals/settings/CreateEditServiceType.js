"use client";

import { useCallback, useEffect } from "react";
import { Button, Input, Modal, Form } from "antd";

import { useCommonInsertUpdate } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditServiceType({ open, onClose, data }) {
  const [form] = useForm();

  const {
    mutate,
    isLoading,
    data: response,
  } = useCommonInsertUpdate("labourservicetype", "LabourServiceType");

  console.debug(">> ", response);

  const isEdit = !!data;
  const isSuccess = !!response?.success;

  const handleFinish = (values) => mutate(values);

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
  }, [form, onClose]);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [handleClose, isSuccess]);

  return (
    <Modal
      title={isEdit ? "Edit Service Type" : "Create Service Type"}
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
        <Item name="id" hidden />
        <Item
          name="type"
          label="Type"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input size="large" placeholder="Service Type" />
        </Item>
      </Form>
    </Modal>
  );
}
