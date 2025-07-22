"use client";

import { useEffect } from "react";
import { Button, Select, Modal, Form, Input, Checkbox } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateCar({ open, onClose }) {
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

  return (
    <Modal
      title={"Spare Part Payment"}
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
        <div className="flex flex-col">
          <Item
            name="make"
            label="Payment Type"
            rules={[{ required: true, message: "Please enter make" }]}
          >
            <Select showSearch options={[]} placeholder="Vehicle Make" />
          </Item>

          <Item
            name="model"
            label="Total Amount"
            rules={[{ required: true, message: "Please enter model" }]}
          >
            <Input placeholder="Vehicle Make" />
          </Item>

          <Item
            name="vehicle_year"
            label="Amount"
            rules={[{ required: true, message: "Please enter year" }]}
          >
            <Input placeholder="Vehicle Make" />
          </Item>
        </div>
      </Form>
    </Modal>
  );
}
