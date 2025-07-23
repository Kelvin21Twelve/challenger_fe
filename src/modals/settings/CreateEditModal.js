"use client";

import { useEffect, useContext } from "react";
import { Button, Modal, Form, Select, Input } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

import { DataTableContext } from "@/contexts/DataTableContext";

const { Item, useForm } = Form;

export default function CreateEditModal({ open, onClose, data }) {
  const [form] = useForm();
  const { data: makeData } = useContext(DataTableContext)?.make || {};

  const { isError, isPending, isSuccess, mutate } = useCreateEditMakeMutation();

  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => mutate();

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
      title={isEdit ? "Edit Modal" : "Create Modal"}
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
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item
          name="make"
          label="Make"
          rules={[{ required: true, message: "Please enter make" }]}
        >
          <Select
            showSearch
            size="large"
            placeholder="-- Select Car Make --"
            options={
              makeData?.map((item) => ({
                label: item.make,
                value: String(item.id),
              })) || []
            }
          />
        </Item>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Item name="from_model_year" label="From Year">
            <Input size="large" placeholder="From Year" />
          </Item>
          <Item name="to_model_year" label="To  Year">
            <Input size="large" placeholder="To Year" />
          </Item>
        </div>
        <Item
          name="model"
          label="Model"
          rules={[{ required: true, message: "Please enter model" }]}
        >
          <Input showSearch size="large" placeholder="Please enter model" />
        </Item>
      </Form>
    </Modal>
  );
}
