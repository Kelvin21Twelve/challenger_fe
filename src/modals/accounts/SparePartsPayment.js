"use client";

import { useCallback, useEffect } from "react";
import { Button, Select, Modal, Form, Input } from "antd";

import { useCreateSupplierPayments } from "@/queries";

const { Item, useForm, useWatch } = Form;

export default function CreateCar({ open, data, onClose, onRefetch }) {
  const [form] = useForm();
  const paymentType = useWatch("payment_mode", form);

  const {
    data: response,
    isPending,
    isError,
    mutate,
    reset,
  } = useCreateSupplierPayments();
  const isSuccess = !!response?.success;
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (values) => {
    const payload = {
      ...values,
      payment_id: data?.id,
      invoice_no: data?.inv_no,
      payment_supplier: data?.supplier_name,
      user_id: localStorage.getItem("user_id"),
    };

    const formData = new FormData();
    Object.keys(payload).forEach((key) => formData.append(key, payload[key]));
    mutate(formData);
  };

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (data) {
      form.setFieldsValue({
        ...data,
        total_amount:
          data.remaining_amt == 0 ? data.total_amt : data.remaining_amt,
      });
    }
  }, [data, form]);

  useEffect(() => {
    if (isSuccess) {
      handleClose();
      onRefetch();
    }
  }, [handleClose, isSuccess, onRefetch]);

  return (
    <Modal
      title="Spare Part Payment"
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
        <div className="flex flex-col">
          <Item
            name="payment_mode"
            label="Payment Type"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Select
              showSearch
              options={[
                {
                  label: "Cash",
                  value: "Cash",
                },
                {
                  label: "Visa",
                  value: "Visa",
                },
                {
                  label: "Cheque",
                  value: "Cheque",
                },
              ]}
              size="large"
              placeholder="Payment Type"
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Item>

          <Item
            name="check_no"
            label="Cheque No."
            rules={
              paymentType === "Cheque"
                ? [{ required: true, message: "This field is required" }]
                : []
            }
            hidden={paymentType !== "Cheque"}
          >
            <Input placeholder="Cheque No" size="large" />
          </Item>

          <Item
            name="total_amount"
            label="Total Amount"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input placeholder="Total Amount" size="large" disabled />
          </Item>

          <Item
            name="amount"
            label="Amount"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input placeholder="Amount" size="large" />
          </Item>
        </div>
      </Form>
    </Modal>
  );
}
