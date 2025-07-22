"use client";

import { useEffect, useState } from "react";
import { Button, Input, Modal, Form, Select } from "antd";

import { PlusIcon } from "@/assets/icons/actions";

import { useCreateEditMakeMutation } from "@/queries";

import CreateNewSparePartsModal from "@/modals/inventory/CreateNewSpareParts";

const { Item, useForm } = Form;

export default function CreateAddSparePartsItemModal({ open, onClose }) {
  const [form] = useForm();
  const [addNewSpareParts, setAddNewSpareParts] = useState(false);

  const { isError, isPending, isSuccess, mutate } = useCreateEditMakeMutation();
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => mutate();

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    form.setFieldsValue();
  }, [form]);

  return (
    <Modal
      title="Add Item"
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
          <div className="flex items-start gap-2">
            <Select
              showSearch
              options={[]}
              size="large"
              placeholder="Vehicle Make"
            />
            <Button
              size="small"
              type="primary"
              onClick={() => setAddNewSpareParts(true)}
            >
              <PlusIcon />
            </Button>
          </div>
        </Item>

        <Item
          name="sales_price"
          label="Item Name"
          rules={[{ required: true, message: "Please enter sales price" }]}
        >
          <Input size="large" placeholder="Sales Price" disabled />
        </Item>

        <Item
          name="name"
          label="Quantity"
          rules={[{ required: true, message: "Please enter item name" }]}
        >
          <Input size="large" placeholder="Item name" />
        </Item>

        <Item
          name="balance"
          label="Supplier Price"
          rules={[{ required: true, message: "Please enter balance" }]}
        >
          <Input size="large" placeholder="Balance" />
        </Item>

        <Item
          name="item_unit"
          label="Total Amount"
          rules={[{ required: true, message: "Please enter item unit" }]}
        >
          <Input size="large" placeholder="Balance" disabled />
        </Item>

        <Item
          name="avg_cost"
          label="Balance"
          rules={[{ required: true, message: "Please enter average cost" }]}
        >
          <Input size="large" placeholder="Average Cost" disabled />
        </Item>
      </Form>

      <CreateNewSparePartsModal
        open={addNewSpareParts}
        onClose={() => setAddNewSpareParts(false)}
      />
    </Modal>
  );
}
