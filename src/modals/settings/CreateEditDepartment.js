"use client";

import { useCallback, useEffect } from "react";
import { Button, Modal, Form, Input } from "antd";

import { useCreateEditRole } from "@/queries";

const { TextArea } = Input;
const { Item, useForm } = Form;

export default function CreateEditDepartment({
  open,
  data,
  onClose,
  onRefetch,
}) {
  const [form] = useForm();

  const isEdit = !!data;
  const { isSuccess, isLoading, mutate, reset } = useCreateEditRole();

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
    if (isSuccess) {
      onRefetch();
      handleClose();
    }
  }, [handleClose, isSuccess, onRefetch]);

  return (
    <Modal
      title={isEdit ? "Edit Roles" : "Create Roles"}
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
        <Item
          name="name"
          label="Role Name"
          rules={[{ required: true, message: "Please enter role name" }]}
        >
          <Input size="large" placeholder="Role Name" />
        </Item>
        <Item
          name="description"
          label="Role Description"
          rules={[{ required: true, message: "Please enter role description" }]}
        >
          <TextArea rows={2} size="large" placeholder="Role Description" />
        </Item>
      </Form>
    </Modal>
  );
}
