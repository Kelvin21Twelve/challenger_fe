"use client";

import { useEffect } from "react";
import { Button, Modal, Form, Input } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditExpenseType({ open, onClose, data }) {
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
      title={isEdit ? "Edit Expense Type" : "Create Expense Type"}
      onCancel={handleClose}
      open={open}
      width={1000}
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Item
            name="accountNumber"
            label="Account Number"
            rules={[{ required: true, message: "Please enter account number" }]}
          >
            <Input size="large" placeholder="Account Number" />
          </Item>
          <Item
            name="accountName"
            label="Account Name"
            rules={[
              { required: true, message: "Please enter account name arabic" },
            ]}
          >
            <Input size="large" placeholder="Account Name arabic" />
          </Item>
          <Item
            name="expenseType"
            label="Expense Type"
            rules={[{ required: true, message: "Please enter expense type" }]}
          >
            <Input size="large" placeholder="Expense Type" />
          </Item>
        </div>
      </Form>
    </Modal>
  );
}
