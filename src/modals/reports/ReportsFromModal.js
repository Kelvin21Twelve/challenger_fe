"use client";

import dayjs from "dayjs";
import axios from "axios";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button, Input, Modal, Form, DatePicker, Checkbox } from "antd";

const { Item, useForm } = Form;

export default function ReportsFromModal(props) {
  const { open, onClose, data } = props || {};
  const { label, options, selected, defaultOption } = data || {};
  const selectedOption = options?.find(
    (item) => item.value == (selected || defaultOption),
  );

  const [form] = useForm();
  const [sendEmail, setSendEmail] = useState(false);

  const { mutate, isError, isPending, isSuccess, reset } = useMutation({
    mutationKey: ["reports-from-modal"],
    mutationFn: async (payload) => {
      const {
        viewModule,
        sendEmailModule,
        viewEmailEndpoint,
        sendEmailEndpoint,
      } = selectedOption || {};

      const formData = new FormData();
      formData.set("module", viewModule);
      formData.set("data[module]", viewModule);
      formData.set("data[send_to]", payload.send_to);
      formData.set("data[to_date]", payload.to_date);
      formData.set("data[modulemail]", sendEmailModule);
      formData.set("data[from_date]", payload.from_date);

      const p1 = axios
        .post(viewEmailEndpoint, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((response) => {
          const { view } = response?.data || {};
          if (view) window.open(view);
        });

      formData.set("module", sendEmailModule);

      const p2 = axios
        .post(sendEmailEndpoint, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((response) => {
          const { view } = response?.data || {};
          if (view) window.open(view);
        });

      await Promise.all([p1, p2]);
    },
  });

  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (values) => {
    const payload = {
      ...values,
      from_date: dayjs(values?.from_date).format("YYYY-MM-DD"),
      to_date: dayjs(values?.to_date).format("YYYY-MM-DD"),
    };

    mutate(payload);
  };

  const handleClose = () => {
    form.resetFields();
    reset();
    onClose();
  };

  return (
    <Modal
      title={label + " Report Form"}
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
        className="w-full"
        onFinish={handleFinish}
      >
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

        <hr />

        <Checkbox onChange={(e) => setSendEmail(e.target.checked)}>
          Click here to send file in email
        </Checkbox>

        <div className="py-1" />

        <Item
          label="Mail ID"
          name="send_to"
          rules={
            sendEmail
              ? [{ required: true, message: "This field is required" }]
              : []
          }
        >
          <Input
            size="large"
            className="w-full"
            placeholder="Mail ID"
            disabled={!sendEmail}
          />
        </Item>
      </Form>
    </Modal>
  );
}
