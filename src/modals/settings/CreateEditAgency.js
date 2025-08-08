"use client";

import { useCallback, useEffect } from "react";
import { Button, Input, Modal, Form } from "antd";

import { handle422Errors } from "@/utils";
import { useCommonInsertUpdate, useSyncDbQuery } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditAgency({ open, onClose, data, setResponse }) {
  const [form] = useForm();

  const { data: agency } = useSyncDbQuery("Agency");
  const {
    mutate,
    reset,
    isLoading,
    isSuccess,
    data: response,
  } = useCommonInsertUpdate("agency", "Agency");

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  const handleFinish = (values) => mutate(values);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  useEffect(() => {
    if (isSuccess) {
      setResponse?.(response?.data);
      handleClose();
    }
  }, [handleClose, isSuccess, response?.data, setResponse]);

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  const isEdit = !!data;

  return (
    <Modal
      title={isEdit ? "Edit Agency" : "Create Agency"}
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
          name="agency"
          label="Agency"
          rules={[
            { required: true, message: "This field is required" },
            {
              message: "Agency is already exist",
              validator: (_, value) => {
                const fieldValue = String(value).trim().toLowerCase();
                const isExist = agency?.data?.some(
                  (item) =>
                    String(item?.agency)
                      .toLowerCase()
                      .localeCompare?.(fieldValue) === 0,
                );

                let flag = true;
                if (isEdit && data?.agency) {
                  const condition =
                    String(data?.agency)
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
          <Input size="large" placeholder="Agency" />
        </Item>
      </Form>
    </Modal>
  );
}
