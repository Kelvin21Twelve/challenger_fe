"use client";

import { useEffect } from "react";
import { Button, Input, Modal, Form, DatePicker } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditHolidays({ open, onClose, data }) {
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
      title={isEdit ? "Edit Holiday" : "Create Holiday"}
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
          name="agency"
          label="Start Date"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <DatePicker placeholder="Agency" className="w-full" />
        </Item>

        <Item
          name="agency"
          label="End Date"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <DatePicker placeholder="Agency" className="w-full" />
        </Item>

        <Item
          name="agency"
          label="Resume Date"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <DatePicker placeholder="Agency" className="w-full" />
        </Item>

        <Item
          name="agency"
          label="Description"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <Input.TextArea placeholder="Agency" className="w-full" />
        </Item>
      </Form>
    </Modal>
  );
}
