"use client";

import { useEffect, useCallback } from "react";
import { Button, Input, Modal, Form } from "antd";

import { useCommonInsertUpdate } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditExpenseType({ open, onClose, data }) {
  const [form] = useForm();

  const isEdit = !!data;
  const { isLoading, isSuccess, mutate, reset } = useCommonInsertUpdate(
    "expense_type",
    "ExpenseType",
  );

  const handleFinish = (values) => mutate(values);

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [handleClose, isSuccess]);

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
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Item name="id" hidden />
          <Item
            name="account_number"
            label="Account Number"
            rules={[{ required: true, message: "Please enter account number" }]}
          >
            <Input size="large" placeholder="Account Number" />
          </Item>
          <Item
            name="account_name"
            label="Account Name"
            rules={[
              { required: true, message: "Please enter account name arabic" },
            ]}
          >
            <Input size="large" placeholder="Account Name arabic" />
          </Item>
          <Item
            name="type"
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
