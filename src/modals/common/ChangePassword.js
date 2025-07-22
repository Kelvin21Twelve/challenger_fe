"use client";

import { useEffect } from "react";
import { Button, Input, Modal, Form } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function ChangePassword({ open, onClose, data }) {
  const [form] = useForm();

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

  return (
    <Modal
      title="Change Password"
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
          name="oldPassword"
          label="Old Password"
          rules={[{ required: true, message: "Please enter old password" }]}
        >
          <Input size="large" placeholder="Old Password" />
        </Item>
        <Item
          name="newPassword"
          label="New Password"
          rules={[{ required: true, message: "Please enter new password" }]}
        >
          <Input size="large" placeholder="New Password" />
        </Item>
        <Item
          name="confirmNewPassword"
          label="Confirm New Password"
          rules={[
            { required: true, message: "Please enter confirm new password" },
          ]}
        >
          <Input size="large" placeholder="Confirm New Password" />
        </Item>
      </Form>
    </Modal>
  );
}
