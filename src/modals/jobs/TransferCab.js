"use client";

import { useEffect } from "react";
import { Button, Select, Modal, Form } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditMake({ open, onClose }) {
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
    form.setFieldsValue();
  }, [form]);

  return (
    <Modal
      title="Transfer Cab"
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
          {isLoading ? "Transferring" : "Transfer"}
        </Button>,
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item
          name="from_cab"
          label="From Cab"
          rules={[{ required: true, message: "Please enter from cab" }]}
        >
          <Select
            showSearch
            size="large"
            options={[]}
            placeholder="Select Cab No."
          />
        </Item>

        <Item
          name="to_cab"
          label="To Cab"
          rules={[{ required: true, message: "Please enter to cab" }]}
        >
          <Select
            showSearch
            size="large"
            options={[]}
            placeholder="Select Cab No."
          />
        </Item>
      </Form>
    </Modal>
  );
}
