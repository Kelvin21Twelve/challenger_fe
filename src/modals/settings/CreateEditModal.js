"use client";

import { useEffect } from "react";
import { Button, Modal, Form, Select, Input } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditModal({ open, onClose, data }) {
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
      title={isEdit ? "Edit Modal" : "Create Modal"}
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
          name="make"
          label="Make"
          rules={[{ required: true, message: "Please enter make" }]}
        >
          <Select showSearch size="large" placeholder="-- Select Car Make --" />
        </Item>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Item name="fromYear" label="From Year">
            <Input size="large" placeholder="From Year" />
          </Item>
          <Item name="toYear" label="To  Year">
            <Input size="large" placeholder="To Year" />
          </Item>
        </div>
        <Item
          name="model"
          label="Model"
          rules={[{ required: true, message: "Please enter model" }]}
        >
          <Input showSearch size="large" placeholder="Please enter model" />
        </Item>
      </Form>
    </Modal>
  );
}
