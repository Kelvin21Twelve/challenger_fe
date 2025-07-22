"use client";

import { useEffect } from "react";
import { Button, Modal, Form, Input } from "antd";

import { useCreateEditMakeMutation } from "@/queries";
import TextArea from "antd/es/input/TextArea";

const { Item, useForm } = Form;

export default function CreateEditSupplier({ open, onClose, data }) {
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
      title={isEdit ? "Edit Supplier" : "Create Supplier"}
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
          name="name"
          label="Name"
          rules={[{ required: true, message: "Please enter name" }]}
        >
          <Input size="large" placeholder="Name" />
        </Item>
        <Item
          name="phone"
          label="Phone"
          rules={[{ required: true, message: "Please enter phone" }]}
        >
          <Input size="large" placeholder="Phone" />
        </Item>
        <Item
          name="profitPerc"
          label="Profit Perc"
          rules={[{ required: true, message: "Please enter profit perc" }]}
        >
          <Input size="large" placeholder="Profit Perc" />
        </Item>
        <Item
          name="fax"
          label="Fax"
          rules={[{ required: true, message: "Please enter fax" }]}
        >
          <Input size="large" placeholder="Fax" />
        </Item>
        <Item
          name="accountNo"
          label="Account No."
          rules={[{ required: true, message: "Please enter account no" }]}
        >
          <Input size="large" placeholder="Account No" />
        </Item>
        <Item name="address" label="Address">
          <TextArea rows={2} size="large" placeholder="Address(Optional)" />
        </Item>
      </Form>
    </Modal>
  );
}
