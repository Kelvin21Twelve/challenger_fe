"use client";

import { useEffect } from "react";
import { Button, Modal, Form, Select, Input, Checkbox } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditLabour({ open, onClose, data }) {
  const [form] = useForm();

  const { isError, isPending, isSuccess, mutate } = useCreateEditMakeMutation();

  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => {
    // TODO: check if make is already present or not in the data. if not then only submit otherwise generate field error.
    mutate();
  };

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  const isEdit = !!data;

  return (
    <Modal
      title={isEdit ? "Edit Labour" : "Create Labour"}
      onCancel={handleClose}
      open={open}
      width={1000}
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
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Item
            name="carView"
            label="Car View"
            rules={[{ required: true, message: "Please select is car view" }]}
          >
            <Select
              showSearch
              size="large"
              placeholder="-- Select Car Make --"
            />
          </Item>
          <Item
            name="price"
            label="Price"
            rules={[{ required: true, message: "Please enter price" }]}
          >
            <Input size="large" placeholder="Price" />
          </Item>
          <Item
            name="carModel"
            label="Car Model"
            rules={[{ required: true, message: "Please select car model" }]}
          >
            <Select
              showSearch
              size="large"
              placeholder="-- Select Car Type --"
            />
          </Item>
          <Item
            name="serviceType"
            label="Service Type"
            rules={[{ required: true, message: "Please select service type" }]}
          >
            <Select
              showSearch
              size="large"
              placeholder="-- Select Service Type --"
            />
          </Item>
          <Item
            name="labourName"
            label="Labour Name"
            rules={[{ required: true, message: "Please enter labour name" }]}
          >
            <Input size="large" placeholder="Name" />
          </Item>
          <div className="font-semibold">
            <Item name="applyForAll" className="!mb-0">
              <Checkbox size="large">Apply For All</Checkbox>
            </Item>
            <Item name="printDisclaimer">
              <Checkbox size="large"> Print Approval Disclaimer</Checkbox>
            </Item>
          </div>
        </div>
      </Form>
    </Modal>
  );
}
