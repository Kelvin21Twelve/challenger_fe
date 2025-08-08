"use client";

import { useCallback, useEffect } from "react";
import { Button, Input, Modal, Form } from "antd";

import { handle422Errors } from "@/utils";
import { useCommonInsertUpdate, useSyncDbQuery } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditNationality({ open, onClose, data }) {
  const [form] = useForm();

  const { data: nationality } = useSyncDbQuery("Nationality");
  const {
    data: response,
    isPending,
    isError,
    mutate,
    reset,
  } = useCommonInsertUpdate("nationality", "Nationality");

  const isEdit = !!data;
  const isSuccess = !!response?.success;
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => mutate(form.getFieldsValue());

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

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  return (
    <Modal
      title={isEdit ? "Edit Nationality" : "Create Nationality"}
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
          name="nationality"
          label="Nationality"
          rules={[
            { required: true, message: "This field is required" },
            {
              message: "Nationality is already exist",
              validator: (_, value) => {
                const fieldValue = String(value).trim().toLowerCase();
                const isExist = nationality?.data?.some(
                  (item) =>
                    String(item?.nationality)
                      .toLowerCase()
                      .localeCompare?.(fieldValue) === 0,
                );

                let flag = true;
                if (isEdit && data?.nationality) {
                  const condition =
                    String(data?.nationality)
                      .toLowerCase()
                      .localeCompare(fieldValue) === 0;

                  if (condition) flag = false;
                }

                return isExist && flag
                  ? Promise.reject(new Error())
                  : Promise.resolve();
              },
            },
          ]}
        >
          <Input size="large" placeholder="Nationality" />
        </Item>
      </Form>
    </Modal>
  );
}
