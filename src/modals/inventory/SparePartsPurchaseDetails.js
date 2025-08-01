"use client";

import { Input, Modal, Form, Button } from "antd";
import { useEffect } from "react";

const { Item, useForm } = Form;

export default function SparePartsPurchaseDetails({ data, open, onClose }) {
  const [form] = useForm();

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    form.setFieldsValue(data);
  }, [data, form]);

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      title="Spare Parts Purchase Return Search Form"
      footer={[
        <Button key="close" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} className="grid grid-cols-2 gap-x-8" layout="vertical">
        <Item label="Inv No." name="inv_no">
          <Input disabled />
        </Item>

        <Item name="item_code" label="Item Code">
          <Input disabled />
        </Item>

        <Item name="item_name" label="Item Name">
          <Input disabled />
        </Item>

        <Item name="supplier_name" label="Supplier Name">
          <Input disabled />
        </Item>

        <Item name="purchase_qty" label="Purchase Quantity">
          <Input disabled />
        </Item>

        <Item name="balance_qty" label="Balance Quantity">
          <Input disabled />
        </Item>

        <Item name="remaining_amt" label="Remaining Quantity">
          <Input disabled />
        </Item>

        <Item name="total_amt" label="Total Amount">
          <Input disabled />
        </Item>
      </Form>
    </Modal>
  );
}
