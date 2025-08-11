"use client";

import dayjs from "dayjs";
import { useCallback, useEffect } from "react";
import { Button, Input, Modal, Form, DatePicker } from "antd";

import { useCommonInsertUpdate } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditMemo({ open, data, onClose }) {
  const [form] = useForm();

  const { isError, isPending, isSuccess, mutate, reset } =
    useCommonInsertUpdate("memo", "Memo");

  const isEdit = !!data;
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (values) => {
    const payload = {
      ...values,
      date: dayjs(values.date).format("YYYY-MM-DD"),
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
  }, [data, form]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [handleClose, isSuccess]);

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
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item name="id" hidden />
        <Item
          name="note"
          label="Note"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input.TextArea size="large" placeholder="Note" />
        </Item>

        <Item
          name="date"
          label="Date"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <DatePicker size="large" placeholder="Date" className="w-full" />
        </Item>
      </Form>
    </Modal>
  );
}
