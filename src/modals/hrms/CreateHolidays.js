"use client";

import dayjs from "dayjs";
import { useCallback, useEffect } from "react";
import { Button, Input, Modal, Form, DatePicker } from "antd";

import { handle422Errors } from "@/utils";
import { useCommonInsertUpdate } from "@/queries";

const { TextArea } = Input;
const { Item, useForm } = Form;

export default function CreateEditHolidays({ open, onClose, data }) {
  const [form] = useForm();

  const {
    data: response,
    isSuccess,
    isLoading,
    mutate,
    reset,
  } = useCommonInsertUpdate("holyday", "Holyday");

  const isEdit = !!data;

  const handleFinish = (values) => {
    const payload = {
      ...values,
      end_date: dayjs(values?.end_date).format("YYYY-MM-DD"),
      start_date: dayjs(values?.start_date).format("YYYY-MM-DD"),
      resume_date: dayjs(values?.resume_date).format("YYYY-MM-DD"),
    };

    mutate(payload);
  };

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (data)
      form.setFieldsValue({
        ...data,
        end_date: dayjs(data?.end_date),
        start_date: dayjs(data?.start_date),
        resume_date: dayjs(data?.resume_date),
      });
  }, [data, form]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [handleClose, isSuccess]);

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  return (
    <Modal
      title={isEdit ? "Edit Holiday" : "Create Holiday"}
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
          name="start_date"
          label="Start Date"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <DatePicker placeholder="Start Date" className="w-full" />
        </Item>

        <Item
          name="end_date"
          label="End Date"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <DatePicker placeholder="End Date" className="w-full" />
        </Item>

        <Item
          name="resume_date"
          label="Resume Date"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <DatePicker placeholder="Resume Date" className="w-full" />
        </Item>

        <Item
          name="description"
          label="Description"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <TextArea placeholder="Description" className="w-full" />
        </Item>
      </Form>
    </Modal>
  );
}
