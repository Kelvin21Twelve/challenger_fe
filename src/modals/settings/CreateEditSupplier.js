"use client";

import { useCallback, useEffect } from "react";
import { Button, Modal, Form, Input } from "antd";

import { handle422Errors } from "@/utils";
import { useCommonInsertUpdate } from "@/queries";

const { Item, useForm } = Form;
const { TextArea } = Input;

export default function CreateEditSupplier({ open, onClose, data }) {
  const [form] = useForm();

  const isEdit = !!data;
  const {
    data: response,
    isLoading,
    isSuccess,
    mutate,
    reset,
  } = useCommonInsertUpdate("supplier", "Supplier");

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

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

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
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item name="id" hidden />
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
          name="profit_perc"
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
          name="account_no"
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
