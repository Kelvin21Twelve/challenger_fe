"use client";

import { useCallback, useEffect } from "react";
import { Button, Modal, Form, Input } from "antd";

import { useCommonInsertUpdate } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditVisaType({ open, onClose, data }) {
  const [form] = useForm();

  const { isError, isPending, isSuccess, mutate } = useCommonInsertUpdate(
    "visa_type",
    "VisaType",
  );

  const isLoading = isPending && !isSuccess && !isError;

  const isEdit = !!data;
  const handleFinish = (value) => {
    if (isEdit) {
      const payload = {
        id: data.id,
        ...value,
      };
      mutate(payload);
    } else {
      mutate(value);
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
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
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
