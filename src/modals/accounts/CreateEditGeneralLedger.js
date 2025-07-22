"use client";

import { useEffect } from "react";
import { Button, Select, Modal, Form, Input, Checkbox, DatePicker } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditGeneralLedger({ open, onClose, data }) {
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
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  const isEdit = !!data;

  return (
    <Modal
      title={!isEdit ? "Create General Ledger" : "Edit General Ledger"}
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
        <div className="grid grid-cols-2 gap-x-8 gap-y-0">
          <div className="flex flex-col">
            <Item
              name="make"
              label="From Account No"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Select showSearch options={[]} placeholder="Vehicle Make" />
            </Item>

            <Item
              name="make"
              label="To Account No"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Select showSearch options={[]} placeholder="Vehicle Make" />
            </Item>

            <Item
              name="make"
              label="Date"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <DatePicker className="w-full" />
            </Item>

            <Item
              name="make"
              label="Amount"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Input className="w-full" />
            </Item>
          </div>

          <div className="flex flex-col">
            <Item
              name="model"
              label="From Account Name"
              rules={[{ required: true, message: "Please enter model" }]}
            >
              <Input placeholder="Vehicle Make" disabled />
            </Item>

            <Item
              name="model"
              label="To Account Name"
              rules={[{ required: true, message: "Please enter model" }]}
            >
              <Input placeholder="Vehicle Make" disabled />
            </Item>

            <Item
              name="make"
              label="Type"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Select showSearch options={[]} placeholder="Vehicle Make" />
            </Item>

            <Item
              name="make"
              label="Description"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Input className="w-full" />
            </Item>
          </div>
        </div>
      </Form>
    </Modal>
  );
}
