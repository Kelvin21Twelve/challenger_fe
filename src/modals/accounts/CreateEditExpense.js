"use client";

import dayjs from "dayjs";
import { useCallback, useEffect } from "react";
import { Button, Select, Modal, Form, Input, DatePicker } from "antd";

import { useCommonInsertUpdate, useSyncDbQuery } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditExpenseModal({ open, onClose, data }) {
  const [form] = useForm();

  const { data: expenseType } = useSyncDbQuery("ExpenseType");
  const { isLoading, isSuccess, mutate, reset } = useCommonInsertUpdate(
    "expense",
    "Expense",
  );
  const isEdit = !!data;

  const handleFinish = (values) => {
    const payload = {
      ...values,
      exp_date: dayjs(values.date).format("YYYY-MM-DD"),
    };

    mutate(payload);
  };

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
    form.setFieldValue("exp_date", dayjs());
  }, [data, form]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [handleClose, isSuccess]);

  return (
    <Modal
      title={!isEdit ? "Create Expense" : "Edit Expense"}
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
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        className="grid grid-cols-2 gap-5"
      >
        <Item name="id" hidden />
        <Item
          label="Date"
          name="exp_date"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <DatePicker placeholder="Date" className="w-full" disabled />
        </Item>

        <Item
          name="amount"
          label="Amount"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input placeholder="Amount" />
        </Item>

        <Item
          name="user_account"
          label="Account Name"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input placeholder="Account Name" />
        </Item>

        <Item
          name="vendor"
          label="Account Number"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input placeholder="Account Number" />
        </Item>

        <Item
          name="expense_type"
          label="Expense Type"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Select
            showSearch
            options={
              expenseType?.data
                ?.map(({ type, id }) => ({
                  label: type,
                  value: String(id),
                }))
                ?.filter((item) => !!item.label) || []
            }
            placeholder="Expense Type"
            filterOption={(input = "", { label = "" } = {}) =>
              label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Item>

        <Item
          name="note"
          label="Notes"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input.TextArea placeholder="Notes" />
        </Item>
      </Form>
    </Modal>
  );
}
