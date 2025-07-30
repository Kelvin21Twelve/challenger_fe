"use client";

import { useCallback, useEffect } from "react";
import { Button, Input, Modal, Form } from "antd";

import { useCommonInsertUpdate } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditAgency({ open, onClose, data }) {
  const [form] = useForm();

  const { isSuccess, mutate, reset, isLoading } = useCommonInsertUpdate(
    "agency",
    "Agency",
  );

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  const handleFinish = (values) => mutate(values);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [handleClose, isSuccess]);

  const isEdit = !!data;

  return (
    <Modal
      title={isEdit ? "Edit Agency" : "Create Agency"}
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
          name="agency"
          label="Agency"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <Input size="large" placeholder="Agency" />
        </Item>
      </Form>
    </Modal>
  );
}
