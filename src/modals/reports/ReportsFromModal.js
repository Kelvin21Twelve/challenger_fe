"use client";

import { useState } from "react";
import { Button, Input, Modal, Form, DatePicker, Checkbox } from "antd";

const { Item, useForm } = Form;

export default function ReportsFromModal({ title, open, onClose }) {
  const [sendEmail, setSendEmail] = useState(false);

  const [form] = useForm();

  const handleFinish = () => mutate();

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={title + " Report Form"}
      onCancel={handleClose}
      open={open}
      footer={[
        <Button
          key="submit"
          type="primary"
          htmlType="button"
          onClick={() => form.submit()}
        >
          Submit
        </Button>,
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        className="w-full"
      >
        <div className="grid grid-cols-2 gap-x-6">
          <Item
            name="agency"
            label="From Date"
            rules={[{ required: true, message: "Please enter agency" }]}
          >
            <DatePicker size="large" placeholder="Agency" className="w-full" />
          </Item>

          <Item
            name="agency"
            label="To Date"
            rules={[{ required: true, message: "Please enter agency" }]}
          >
            <DatePicker size="large" placeholder="Agency" className="w-full" />
          </Item>
        </div>

        <Item
          name="agency"
          label="Mail ID"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <div className="pb-1">
            <Checkbox onChange={(e) => setSendEmail(e.target.checked)}>
              Click here to send file in email
            </Checkbox>
          </div>
          <Input
            size="large"
            className="w-full"
            placeholder="Agency"
            disabled={!sendEmail}
          />
        </Item>
      </Form>
    </Modal>
  );
}
