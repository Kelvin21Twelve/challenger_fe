"use client";

import { useEffect } from "react";
import { Button, Select, Modal, Form, Input } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

import { SearchIcon } from "@/assets/icons";

const { Item, useForm } = Form;

export default function CreateEditMake({ open, onClose }) {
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
    form.setFieldsValue();
  }, [form]);

  return (
    <Modal
      title="Cab Search"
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
          <span className="[&_svg]:w-4.5">
            <SearchIcon />
          </span>
          <span>Search</span>
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item name="customer" label="Customer">
          <Select showSearch size="large" options={[]} placeholder="Customer" />
        </Item>

        <Item name="customer" label="Phone">
          <Input size="large" placeholder="Phone" />
        </Item>

        <Item name="plate_no" label="Plate No">
          <Input size="large" placeholder="Plate No" />
        </Item>
      </Form>
    </Modal>
  );
}
