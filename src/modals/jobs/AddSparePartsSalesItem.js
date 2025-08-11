"use client";

import { useEffect } from "react";
import { v4 as uuid } from "uuid";
import { Button, Select, Modal, Form, Input } from "antd";

import { useGetItemCode } from "@/queries";

const { Item, useForm, useWatch } = Form;

export default function AddSparePartsSalesItem({ open, onClose, onAddNew }) {
  const [form] = useForm();
  const item_code_id = useWatch("id", form);
  const item_quantity = useWatch("quantity", form);
  const item_discount = useWatch("discount", form);

  const { data } = useGetItemCode();

  const itemsOptions = data?.data?.map((item) => ({
    label: item.item_code,
    value: item.id,
  }));

  const handleFinish = () => {
    onAddNew({
      uid: uuid(),
      ...form.getFieldsValue(),
    });

    handleClose();
  };

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    if (item_code_id) {
      const list = data?.data || [];
      const item = list.find((item) => item.id == item_code_id);

      form.setFieldsValue(item);
      form.setFieldValue("quantity", 1);
      form.setFieldValue("discount", 0);
      form.setFieldValue("total", item.sale_price);
    }
  }, [data?.data, form, item_code_id]);

  useEffect(() => {
    if (item_code_id) {
      const list = data?.data || [];
      const item = list.find((item) => item.id == item_code_id);
      if (item) {
        const { sale_price } = item;
        const total = Number(item_quantity) * Number(sale_price);
        const discountedAmount = (total * Number(item_discount)) / 100;
        const discountedTotal = total - discountedAmount;
        form.setFieldValue("total", discountedTotal);
      }
    }
  }, [item_quantity, item_discount, item_code_id, data?.data, form]);

  return (
    <Modal
      title="Add Spare Part Sales Item"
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
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        className="grid grid-cols-2 gap-4"
      >
        <Item name="item_code" hidden />
        <Item
          name="id"
          label="Item Code"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Select
            showSearch
            allowClear
            options={itemsOptions}
            placeholder="Item Code"
            filterOption={(input = "", { label = "" } = {}) =>
              label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Item>

        <Item
          name="item_name"
          label="Item Name"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input placeholder="Item Name" disabled />
        </Item>

        <Item
          name="quantity"
          label="Quantity"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input placeholder="Quantity" type="number" step={0.01} />
        </Item>

        <Item
          name="sale_price"
          label="Price"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input placeholder="Price" type="number" step={0.01} disabled />
        </Item>

        <Item
          name="discount"
          label="Discount"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input placeholder="Discount" type="number" step={0.01} />
        </Item>

        <Item
          name="total"
          label="Total"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input placeholder="Total" disabled type="number" step={0.01} />
        </Item>
      </Form>
    </Modal>
  );
}
