"use client";

import { useCallback, useEffect } from "react";
import { Button, Input, Modal, Form } from "antd";

import { useCommonInsertUpdate, useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditNationality({ open, onClose, data }) {
  const [form] = useForm();

  const { isError, isPending, isSuccess, mutate } = useCommonInsertUpdate(
    "nationality",
    "Nationality",
  );

  const isLoading = isPending && !isSuccess && !isError;
  const isEdit = !!data;

  const handleFinish = () => {
    if (isEdit) {
      const payload = {
        id: data.id,
        ...form.getFieldsValue(),
      };
      mutate(payload);
    } else {
      mutate(form.getFieldsValue());
    }
  };

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
  }, [form, onClose]);

  useEffect(() => {
    if (isSuccess) {
      form.resetFields();
      handleClose();
    }
  }, [form, handleClose, isSuccess]);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  return (
    <Modal
      title={isEdit ? "Edit Nationality" : "Create Nationality"}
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
          name="nationality"
          label="Nationality"
          rules={[{ required: true, message: "Please enter nationality" }]}
        >
          <Input size="large" placeholder="Nationality" />
        </Item>
      </Form>
    </Modal>
  );
}
