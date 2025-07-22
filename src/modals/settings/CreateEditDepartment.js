"use client";

import { useEffect } from "react";
import { Button, Modal, Form, Select, Input } from "antd";

import { useCreateEditMakeMutation } from "@/queries";
import TextArea from "antd/es/input/TextArea";

const { Item, useForm } = Form;

export default function CreateEditDepartment({ open, onClose, data }) {
  const [form] = useForm();

  const { isError, isPending, isSuccess, mutate } = useCreateEditMakeMutation();

  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => {
    // TODO: check if make is already present or not in the data. if not then only submit otherwise generate field error.
    mutate();
  };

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
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item
          name="roleName"
          label="Role Name"
          rules={[{ required: true, message: "Please enter role name" }]}
        >
          <Input size="large" placeholder="Role Name" />
        </Item>
        <Item
          name="roleDescription"
          label="Role Description"
          rules={[{ required: true, message: "Please enter role description" }]}
        >
          <TextArea rows={2} size="large" placeholder="Role Description" />
        </Item>
      </Form>
    </Modal>
  );
}
