"use client";

import { useCallback, useEffect } from "react";
import { Button, Input, Modal, Form } from "antd";

import { useCommonInsertUpdate } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditJobTitle({ open, onClose, data }) {
  const [form] = useForm();

  const isEdit = !!data;
  const { isLoading, isSuccess, mutate, reset } = useCommonInsertUpdate(
    "job_title",
    "JobTitle",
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
      title={isEdit ? "Edit Job Title" : "Create Job Title"}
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
          name="job_title"
          label="Job Title"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input size="large" placeholder="Job Title" />
        </Item>
      </Form>
    </Modal>
  );
}
