"use client";

import { useEffect } from "react";
import { Button, Input, Modal, Form, DatePicker } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditMemo({ open, onClose, data }) {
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
      title={isEdit ? "Edit Memo" : "Create Memo"}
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
          name="note"
          label="Note"
          rules={[{ required: true, message: "Please enter note" }]}
        >
          <Input.TextArea size="large" placeholder="Note" />
        </Item>

        <Item
          name="date"
          label="Date"
          rules={[{ required: true, message: "Please enter Date" }]}
        >
          <DatePicker size="large" placeholder="Date" className="w-full" />
        </Item>
      </Form>
    </Modal>
  );
}
