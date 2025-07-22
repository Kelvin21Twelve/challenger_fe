"use client";

import { useEffect } from "react";
import { Button, Select, Modal, Form, Input } from "antd";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function AddSparePartsSalesItem({ open, onClose }) {
  const [form] = useForm();
  const { isError, isPending, isSuccess, mutate } = useCreateEditMakeMutation();
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => {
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
      title="Add Spare Part Sales Item"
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
        className="grid grid-cols-2 gap-4"
      >
        <Item
          name="make"
          label="Item Code"
          rules={[{ required: true, message: "Please enter item code" }]}
        >
          <Select showSearch options={[]} placeholder="Vehicle Make" />
        </Item>

        <Item
          name="model"
          label="Item Name"
          rules={[{ required: true, message: "Please enter item name" }]}
        >
          <Input placeholder="Item Name" disabled />
        </Item>

        <Item
          name="model"
          label="Quantity"
          rules={[{ required: true, message: "Please enter quantity" }]}
        >
          <Input placeholder="Quantity" />
        </Item>

        <Item
          name="price"
          label="Price"
          rules={[{ required: true, message: "Please enter price" }]}
        >
          <Input placeholder="Price" disabled />
        </Item>

        <Item
          name="discount"
          label="Discount"
          rules={[{ required: true, message: "Please enter discount" }]}
        >
          <Input placeholder="Discount" />
        </Item>

        <Item
          name="total"
          label="Total"
          rules={[{ required: true, message: "Please enter total" }]}
        >
          <Input placeholder="Total" disabled />
        </Item>
      </Form>
    </Modal>
  );
}
