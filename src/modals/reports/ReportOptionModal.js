"use client";

import { useCallback, useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import dayjs from "dayjs";
import {
  Button,
  Input,
  Modal,
  Form,
  Radio,
  Select,
  Checkbox,
  DatePicker,
} from "antd";
import { useSyncDbQuery } from "@/queries";

const { Item, useForm } = Form;

export default function ReportOptionModal({
  open,
  onClose,
  isSupplierReport,

  viewModule,
  sendModule,
  viewEndpoint,
}) {
  const [form] = useForm();
  const [sendEmail, setSendEmail] = useState(false);

  const { data } = useSyncDbQuery("Supplier");
  const { isSuccess, isPending, isError, reset, mutate } = useMutation({
    mutationKey: ["print-expense-supplier-report"],
    mutationFn: async (payload) => {
      const form = new FormData();
      form.set("data[supplier]", payload.supplier);
      form.set("module", viewModule);
      form.set(
        "data[supplier_wise_report]",
        payload.supplier_wise_report || "1",
      );
      form.set("data[to_date]", dayjs(payload.to_date).format("YYYY-MM-DD"));
      form.set("data[supplier]", payload.supplier);
      form.set("data[modulemail]", sendModule);
      form.set("data[module]", viewModule);
      form.set(
        "data[from_date]",
        dayjs(payload.from_date).format("YYYY-MM-DD"),
      );

      const p1 = axios
        .post(viewEndpoint, form, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((response) => {
          const { view } = response?.data || {};
          if (view) window.open(view);
        });

      await Promise.all([p1]);
    },
  });

  const isLoading = isSuccess && !isPending && !isError;

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
    reset();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [handleClose, isSuccess]);

  return (
    <Modal
      title={
        isSupplierReport ? "Spare Parts Supplier Report" : "Expense Report"
      }
      onCancel={handleClose}
      open={open}
      footer={[
        <Button
          key="submit"
          type="primary"
          htmlType="button"
          loading={isLoading}
          disabled={isLoading}
          onClick={() => form.submit()}
        >
          Submit
        </Button>,
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={mutate}
        className="w-full"
        initialValues={{
          supplier_wise_report: "1",
        }}
      >
        {isSupplierReport && (
          <Item
            name="supplier"
            label="Supplier"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Select
              showSearch
              size="large"
              options={
                data?.data?.map(({ name }) => ({
                  label: name,
                  value: name,
                })) || []
              }
              className="w-full"
              placeholder="Supplier"
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Item>
        )}

        <div className="grid grid-cols-2 gap-x-6">
          <Item
            name="from_date"
            label="From Date"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <DatePicker
              size="large"
              placeholder="From Date"
              className="w-full"
            />
          </Item>

          <Item
            name="to_date"
            label="To Date"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <DatePicker size="large" placeholder="To Date" className="w-full" />
          </Item>
        </div>

        <Item
          label="Frequencies"
          name="supplier_wise_report"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Radio.Group
            defaultValue="1"
            options={[
              { label: "Weekly", value: "1" },
              { label: "Monthly", value: "2" },
              { label: "Yearly", value: "3" },
            ]}
          />
        </Item>

        {isSupplierReport && (
          <div>
            <hr />
            <div className="pb-3">
              <Checkbox onClick={() => setSendEmail((prev) => !prev)}>
                Click here to send file in email
              </Checkbox>
            </div>
            <Item
              name="send_to"
              label="Mail ID"
              rules={[{ required: true, message: "This field is required" }]}
            >
              <Input
                size="large"
                className="w-full"
                placeholder="Mail ID"
                disabled={!sendEmail}
              />
            </Item>
          </div>
        )}
      </Form>
    </Modal>
  );
}
