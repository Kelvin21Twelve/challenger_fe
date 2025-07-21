"use client";

import { useEffect } from "react";
import TextArea from "antd/es/input/TextArea";
import { Button, Modal, Form, Select, Input, Checkbox, Radio } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateEditUsers({ open, onClose, data }) {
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
      title={isEdit ? "Edit Users" : "Create Users"}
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
            name="name"
            label="Name"
            rules={[{ required: true, message: "Please enter name" }]}
          >
            <Input size="large" placeholder="Name" />
          </Item>
          <Item
            name="labourDisc"
            label="Labour Disc"
            rules={[{ required: true, message: "Please enter labour disc" }]}
          >
            <TextArea rows={2} size="large" placeholder="Labour Disc" />
          </Item>
          <Item
            name="Email"
            label="Email"
            rules={[{ required: true, message: "Please enter email" }]}
          >
            <Input size="large" placeholder="Email" />
          </Item>
          <Item
            name="Department"
            label="Department"
            rules={[{ required: true, message: "Please select department" }]}
          >
            <Select showSearch size="large" placeholder="-- Select Role --" />
          </Item>
          <Item
            name="password"
            label="Password"
            rules={[{ required: true, message: "Please enter password" }]}
          >
            <Input size="large" placeholder="Password" />
          </Item>
          <Item name="accCode" label="Acc. Code">
            <Input size="large" placeholder="Acc Code" />
          </Item>
          <Item
            name="confirmPassword"
            label="Confirm Password"
            rules={[
              { required: true, message: "Please enter confirm password" },
            ]}
          >
            <Input
              size="large"
              placeholder="Confirm Password"
              rules={[{ required: true, message: "Please select" }]}
            />
          </Item>
          <Item name="active" label="Active" layout="horizontal">
            <Radio.Group>
              <Radio value={1}>Yes</Radio>
              <Radio value={0}>No</Radio>
            </Radio.Group>
          </Item>
          <Item
            name="maxDisc"
            label="Max Disc"
            rules={[{ required: true, message: "Please enter max disc" }]}
          >
            <Input size="large" placeholder="Max Disc" />
          </Item>
        </div>
      </Form>
    </Modal>
  );
}
