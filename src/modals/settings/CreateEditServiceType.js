"use client";

import { useCallback, useEffect } from "react";
import { Button, Input, Modal, Form } from "antd";

import { handle422Errors } from "@/utils";
import { useCommonInsertUpdate, useSyncDbQuery } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditServiceType({ open, onClose, data }) {
  const [form] = useForm();

  const { data: serviceType } = useSyncDbQuery("LabourServiceType");
  const {
    mutate,
    isLoading,
    data: response,
  } = useCommonInsertUpdate("labourservicetype", "LabourServiceType");

  const isEdit = !!data;
  const isSuccess = !!response?.success;

  const handleFinish = (values) => mutate(values);

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
  }, [form, onClose]);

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
      title={isEdit ? "Edit Service Type" : "Create Service Type"}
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
          name="type"
          label="Type"
          rules={[
            { required: true, message: "This field is required" },
            {
              message: "Service Type is already exist",
              validator: (_, value) => {
                const fieldValue = String(value).trim().toLowerCase();
                const isExist = serviceType?.data?.some(
                  (item) =>
                    String(item?.type)
                      .toLowerCase()
                      .localeCompare?.(fieldValue) === 0,
                );

                let flag = true;
                if (isEdit && data?.type) {
                  const condition =
                    String(data?.type)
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
          <Input size="large" placeholder="Service Type" />
        </Item>
      </Form>
    </Modal>
  );
}
