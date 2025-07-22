"use client";

import { useEffect } from "react";
import { Button, Input, Modal, Form, Select } from "antd";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateNewSparePartsModal({ open, onClose, data }) {
  const [form] = useForm();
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
      title={!isEdit ? "Create New Spare Parts" : "Edit New Spare Parts"}
      onCancel={handleClose}
      open={open}
      width={{ lg: "70%" }}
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
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        className="grid grid-cols-2 gap-x-6 gap-y-0"
      >
        <Item
          name="item_code"
          label="Item Code"
          rules={[{ required: true, message: "Please enter item code" }]}
        >
          <Input size="large" placeholder="Item code" />
        </Item>

        <Item
          name="sales_price"
          label="Sales Price"
          rules={[{ required: true, message: "Please enter sales price" }]}
        >
          <Input size="large" placeholder="Sales Price" />
        </Item>

        <Item
          name="name"
          label="Item Name"
          rules={[{ required: true, message: "Please enter item name" }]}
        >
          <Input size="large" placeholder="Item name" />
        </Item>

        <Item
          name="balance"
          label="Balance"
          rules={[{ required: true, message: "Please enter balance" }]}
        >
          <Input size="large" placeholder="Balance" />
        </Item>

        <Item
          name="item_unit"
          label="Item Unit"
          rules={[{ required: true, message: "Please enter item unit" }]}
        >
          <Select
            size="large"
            showSearch
            options={[]}
            placeholder="Item Unit"
          />
        </Item>

        <Item
          name="avg_cost"
          label="Average Cost"
          rules={[{ required: true, message: "Please enter average cost" }]}
        >
          <Input size="large" placeholder="Average Cost" />
        </Item>

        <Item
          name="brand"
          label="Brand"
          rules={[{ required: true, message: "Please enter brand" }]}
        >
          <div className="flex items-start gap-2">
            <Select
              size="large"
              showSearch
              options={[]}
              placeholder="Select Brand"
            />
            <Button type="primary">
              <FontAwesomeIcon icon={faPlus} />
            </Button>
          </div>
        </Item>

        <Item
          name="min_limit"
          label="Min Limit"
          rules={[{ required: true, message: "Please enter min limit" }]}
        >
          <Input size="large" placeholder="Min Limit" />
        </Item>

        <Item
          name="price"
          label="Supplier Price"
          rules={[{ required: true, message: "Please enter supplier price" }]}
        >
          <Input size="large" placeholder="Supplier Price" />
        </Item>

        <Item
          name="supplier"
          label="Supplier"
          rules={[{ required: true, message: "Please enter supplier" }]}
        >
          <div className="flex items-start gap-2">
            <Select
              size="large"
              showSearch
              options={[]}
              placeholder="Select Supplier"
            />
            <Button type="primary">
              <FontAwesomeIcon icon={faPlus} />
            </Button>
          </div>
        </Item>
      </Form>
    </Modal>
  );
}
