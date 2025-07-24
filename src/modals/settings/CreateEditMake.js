"use client";

import { Button, Input, Modal, Form } from "antd";
import { useEffect, useContext, useCallback } from "react";

import { DataTableContext } from "@/contexts/DataTableContext";

import { useCommonInsertUpdate } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditMake({ open, onClose, data }) {
  const [form] = useForm();

  const { make } = useContext(DataTableContext);
  const {
    reset,
    mutate,
    isLoading,
    data: response,
  } = useCommonInsertUpdate("make", "CarMake");

  const handleFinish = (payload) => {
    mutate({
      ...data,
      ...payload,
    });
  };

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (response?.success) handleClose();
  }, [handleClose, response]);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  const isEdit = !!data;

  return (
    <Modal
      title={isEdit ? "Edit Make" : "Create Make"}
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
        <Item
          name="make"
          label="Make"
          rules={[
            {
              required: true,
              message: "Please enter make",
            },
            {
              message: "Make already exists",
              validator(_, value) {
                const fieldValue = String(value).trim();
                const hasData = !!make.data.find(
                  (item) => item.make.localeCompare?.(fieldValue) === 0,
                );

                return !hasData
                  ? Promise.resolve()
                  : Promise.reject(new Error());
              },
            },
          ]}
        >
          <Input size="large" placeholder="Make" />
        </Item>
      </Form>
    </Modal>
  );
}
