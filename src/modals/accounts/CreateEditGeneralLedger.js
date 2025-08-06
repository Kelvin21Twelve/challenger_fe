"use client";

import dayjs from "dayjs";
import { useCallback, useEffect, useMemo } from "react";
import { Button, Select, Modal, Form, Input, DatePicker } from "antd";

import { handle422Errors } from "@/utils";
import {
  useSyncDbQuery,
  useGetGeneralLedgerById,
  useCreateEditGeneralLedger,
} from "@/queries";

const { Item, useForm, useWatch } = Form;

export default function CreateEditGeneralLedger({
  open,
  data,
  onClose,
  onRefetch,
}) {
  const [form] = useForm();
  const toAccountNo = useWatch("to_acc_no", form);
  const fromAccountNo = useWatch("from_acc_no", form);

  const { data: accounts } = useSyncDbQuery("Account");
  const { data: ledgerData } = useGetGeneralLedgerById(data?.transaction_id);
  const {
    reset,
    mutate,
    isError,
    isPending,
    isSuccess,
    data: response,
  } = useCreateEditGeneralLedger();

  const isEdit = !!data?.transaction_id;
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (values) => {
    mutate({
      ...values,
      date: dayjs(values?.date).format("YYYY-MM-DD"),
    });
  };

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (ledgerData && open)
      form.setFieldsValue({
        ...ledgerData,
        date: dayjs(ledgerData?.date),
      });
  }, [ledgerData, form, open]);

  const accountOptions = useMemo(
    () =>
      accounts?.data?.map(({ account_code, account_name_en, id }) => ({
        id,
        label: account_code,
        value: account_code,
        name: account_name_en,
      })) || [],
    [accounts],
  );

  useEffect(() => {
    if (fromAccountNo) {
      form.setFieldValue(
        "from_acc_name",
        accountOptions.find((item) => item.value === fromAccountNo)?.name,
      );
    }
  }, [accountOptions, form, fromAccountNo]);

  useEffect(() => {
    if (toAccountNo) {
      form.setFieldValue(
        "to_acc_name",
        accountOptions.find((item) => item.value === toAccountNo)?.name,
      );
    }
  }, [accountOptions, form, toAccountNo]);

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  useEffect(() => {
    if (isSuccess) {
      onRefetch();
      handleClose();
    }
  }, [handleClose, isSuccess, onRefetch]);

  return (
    <Modal
      title={!isEdit ? "Create General Ledger" : "Edit General Ledger"}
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
              name="from_acc_no"
              label="From Account No"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Select
                showSearch
                options={accountOptions}
                placeholder="From Account No"
                filterOption={(input = "", { label = "" } = {}) =>
                  label.toLowerCase().includes(input.toLowerCase())
                }
              />
            </Item>

            <Item
              name="to_acc_no"
              label="To Account No"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Select
                showSearch
                options={accountOptions}
                placeholder="To Account No"
                filterOption={(input = "", { label = "" } = {}) =>
                  label.toLowerCase().includes(input.toLowerCase())
                }
              />
            </Item>

            <Item
              name="date"
              label="Date"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <DatePicker className="w-full" placeholder="Date" />
            </Item>

            <Item
              name="amount"
              label="Amount"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Input className="w-full" placeholder="Amount" />
            </Item>
          </div>

          <div className="flex flex-col">
            <Item name="from_acc_name" label="From Account Name">
              <Input placeholder="From Account Name" disabled />
            </Item>

            <Item name="to_acc_name" label="To Account Name">
              <Input placeholder="To Account Name" disabled />
            </Item>

            <Item
              name="type"
              label="Type"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Select
                showSearch
                options={[
                  {
                    label: "Type 1",
                    value: "1",
                  },
                  {
                    label: "Type 2",
                    value: "2",
                  },
                ]}
                placeholder="Type"
                filterOption={(input = "", { label = "" } = {}) =>
                  label.toLowerCase().includes(input.toLowerCase())
                }
              />
            </Item>

            <Item
              name="description"
              label="Description"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Input className="w-full" placeholder="Description" />
            </Item>
          </div>
        </div>
      </Form>
    </Modal>
  );
}
