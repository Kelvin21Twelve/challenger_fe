"use client";

import { useState } from "react";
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

const { Item, useForm } = Form;

export default function ReportOptionModal({ open, onClose, isSupplierReport }) {
  const [sendEmail, setSendEmail] = useState(false);

  const [form] = useForm();

  const handleFinish = () => mutate();

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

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
        {isSupplierReport && (
          <Item
            name="agency"
            label="Supplier"
            rules={[{ required: true, message: "Please enter agency" }]}
          >
            <Select
              showSearch
              size="large"
              options={[]}
              className="w-full"
              placeholder="Agency"
            />
          </Item>
        )}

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
          name="group"
          label="Frequencies"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <Radio.Group
            defaultValue="weekly"
            onChange={(e) => form.setFieldValue("group", e.target.value)}
            options={[
              { label: "Weekly", value: "weekly" },
              { label: "Monthly", value: "monthly" },
              { label: "Yearly", value: "yearly" },
            ]}
          />
        </Item>

        {isSupplierReport && (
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
        )}
      </Form>
    </Modal>
  );
}
