"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect } from "react";
import { Button, Modal, Form, Input } from "antd";
import { useQueryClient } from "@tanstack/react-query";

import { useJobCardUsedPartsInsert } from "@/queries";

import { updateCommonJobCardCalculation } from "./common";

const { Item, useForm } = Form;

export default function UpdateLabourModal({ data, open, onClose }) {
  const queryClient = useQueryClient();
  const t = useTranslations("modals");
  const [form] = useForm();

  const {
    mutate,
    isError,
    isPending,
    isSuccess,
    data: response,
  } = useJobCardUsedPartsInsert(data?.id || "");

  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (data) => {
    const { price, quantity } = data || {};
    mutate({ price, quantity });
  };

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
  }, [form, onClose]);

  useEffect(() => {
    form.setFieldsValue(data);
  }, [data, form]);

  useEffect(() => {
    if (response?.success) handleClose();
  }, [handleClose, response]);

  useEffect(() => {
    const { success, used_part_calc } = response || {};
    if (success && used_part_calc) {
      updateCommonJobCardCalculation(queryClient, used_part_calc);
    }
  }, [queryClient, response]);

  return (
    <Modal
      open={open}
      title={t("Update Used Spare Parts")}
      onCancel={handleClose}
      footer={[
        <Button
          key="submit"
          type="primary"
          htmlType="button"
          disabled={isLoading}
          onClick={() => form.submit()}
        >
          {t("Submit")}
        </Button>,
        <Button
          danger
          key="close"
          type="primary"
          htmlType="button"
          onClick={handleClose}
        >
          {t("Close")}
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item name="id" hidden />
        <Item name="job_id" hidden />
        <Item name="item_id" hidden />
        <Item name="item_name" label={t("Item Name")}>
          <Input size="large" placeholder={t("Item Name")} disabled />
        </Item>
        <Item
          name="quantity"
          label={t("Quantity")}
          rules={[{ required: true, message: t("This field is required") }]}
        >
          <Input size="large" placeholder={t("Quantity")} type="number" />
        </Item>
        <Item
          name="price"
          label={t("Price")}
          rules={[{ required: true, message: t("This field is required") }]}
        >
          <Input size="large" placeholder={t("Price")} />
        </Item>
      </Form>
    </Modal>
  );
}
