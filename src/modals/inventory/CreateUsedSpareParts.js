"use client";

import { useEffect } from "react";
import { Button, Input, Modal, Form, Select } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateUsedSparePartsModal({ open, onClose, data }) {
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

  const isEdit = !!data;

  return (
    <Modal
      title={!isEdit ? "Create Used Spare Parts" : "Edit Used Spare Parts"}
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
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        className="grid grid-cols-2 gap-x-6 gap-y-0"
      >
        <Item
          name="name"
          label="Item Name"
          rules={[{ required: true, message: "Please enter item name" }]}
        >
          <Input size="large" placeholder="Item name" />
        </Item>

        <Item
          name="sales_price"
          label="Sales Price"
          rules={[{ required: true, message: "Please enter sales price" }]}
        >
          <Input size="large" placeholder="Sales price" />
        </Item>

        <Item
          name="car_view"
          label="Car View"
          rules={[{ required: true, message: "Please enter car view" }]}
        >
          <Select placeholder="Car View" showSearch options={[]} />
        </Item>

        <Item
          name="balance"
          label="Balance"
          rules={[{ required: true, message: "Please enter balance" }]}
        >
          <Input size="large" placeholder="Balance" />
        </Item>

        <Item
          name="car_type"
          label="Car Type"
          rules={[{ required: true, message: "Please enter car type" }]}
        >
          <Select placeholder="Car Type" showSearch options={[]} />
        </Item>

        <Item
          name="min_limit"
          label="Min Limit"
          rules={[{ required: true, message: "Please enter min limit" }]}
        >
          <Input size="large" placeholder="Min Limit" />
        </Item>
      </Form>
    </Modal>
  );
}
