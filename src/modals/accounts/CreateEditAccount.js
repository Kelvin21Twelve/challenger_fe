"use client";

import { useCallback, useEffect } from "react";
import { Button, Select, Modal, Form, Input, Checkbox } from "antd";

import { useCommonInsertUpdate } from "@/queries";

const { Item, useForm } = Form;

export default function CreateCar({ open, onClose, data }) {
  const [form] = useForm();

  const { isError, isPending, isSuccess, mutate, reset } =
    useCommonInsertUpdate("account", "Account");

  const isEdit = !!data;
  const isLoading = isPending && !isSuccess && !isError;

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  const handleFinish = (values) => {
    const payload = {
      ...values,
      printable: values?.printable ? "1" : "0",
      is_bank_account: values?.is_bank_account ? "1" : "0",
      is_cash_account: values?.is_cash_account ? "1" : "0",
    };

    mutate(payload);
  };

  useEffect(() => {
    if (data) {
      form.setFieldsValue({
        ...data,
        printable: data?.printable == 1,
        is_bank_account: data?.is_bank_account == 1,
        is_cash_account: data?.is_cash_account == 1,
      });
    }
  }, [data, form]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [handleClose, isSuccess]);

  return (
    <Modal
      title={!isEdit ? "Create Account" : "Edit Account"}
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
        <div className="grid grid-cols-2 gap-x-8 gap-y-0">
          <div className="flex flex-col">
            <Item name="id" hidden />
            <Item
              label="Account Name"
              name="account_name_en"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Input placeholder="Account Name" />
            </Item>

            <Item
              name="account_name_ar"
              label="Account Name Arabic"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Input placeholder="Account Name Arabic" />
            </Item>

            <Item
              name="account_code"
              label="Account Code"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Input placeholder="Account Code" />
            </Item>

            <Item
              name="super_account"
              label="Super Account"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Select
                showSearch
                options={[
                  {
                    label: "Supper Account 1",
                    value: "1",
                  },
                  {
                    label: "Supper Account 2",
                    value: "2",
                  },
                ]}
                className="grow"
                placeholder="Super Account"
                filterOption={(input = "", { label = "" } = {}) =>
                  label.toLowerCase().includes(input.toLowerCase())
                }
              />
            </Item>
          </div>

          <div className="flex flex-col">
            <Item
              name="opening_balance"
              label="Opening Balance"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Input placeholder="Opening Balance" type="number" step={0.01} />
            </Item>

            <Item
              name="balance"
              label="Balance"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Input placeholder="Balance" type="number" step={0.01} />
            </Item>

            <div className="flex flex-col gap-2">
              <Item name="printable" noStyle valuePropName="checked">
                <Checkbox className="font-semibold">
                  Print in sheet balance reports
                </Checkbox>
              </Item>

              <Item name="is_cash_account" noStyle valuePropName="checked">
                <Checkbox className="font-semibold">Cash Account</Checkbox>
              </Item>

              <Item name="is_bank_account" noStyle valuePropName="checked">
                <Checkbox className="font-semibold">Bank Account</Checkbox>
              </Item>
            </div>
          </div>
        </div>
      </Form>
    </Modal>
  );
}
