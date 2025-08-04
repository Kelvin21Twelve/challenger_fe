"use client";

import Swal from "sweetalert2";
import { useCallback, useEffect } from "react";
import { Button, Input, Modal, Form } from "antd";

import { handle422Errors } from "@/utils";
import { useChangePassword } from "@/queries";

const { Item, useForm } = Form;

export default function ChangePassword({ open, onClose }) {
  const [form] = useForm();

  const {
    reset,
    mutate,
    isError,
    isPending,
    isSuccess,
    data: response,
  } = useChangePassword();

  const isLoading = isPending && !isSuccess && !isError;

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  const handleSubmit = useCallback(() => {
    reset();
    mutate(form.getFieldsValue());
  }, [form, mutate, reset]);

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  useEffect(() => {
    const { success, msg } = response || {};
    if (success) {
      Swal.fire({ text: msg });
      handleClose();
    }
  }, [handleClose, response]);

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
          Submit
        </Button>,
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Item
          name="user_old_password"
          label="Old Password"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input size="large" type="password" placeholder="Old Password" />
        </Item>
        <Item
          name="user_new_password"
          label="New Password"
          rules={[
            { required: true, message: "This field is required" },
            {
              message: "New password must be at least six characters long",
              validator: (_, value) =>
                String(value).length < 6
                  ? Promise.reject(new Error(""))
                  : Promise.resolve(),
            },
          ]}
        >
          <Input size="large" type="password" placeholder="New Password" />
        </Item>
        <Item
          name="user_confirm_password"
          label="Confirm New Password"
          rules={[
            { required: true, message: "This field is required" },
            {
              message: "Confirm password does not match",
              validator: (_, value) => {
                const newPass = form.getFieldValue("user_new_password");
                if (String(newPass).localeCompare(String(value)) === 0)
                  return Promise.resolve();
                return Promise.reject(new Error(""));
              },
            },
          ]}
        >
          <Input
            size="large"
            type="password"
            placeholder="Confirm New Password"
          />
        </Item>
      </Form>
    </Modal>
  );
}
