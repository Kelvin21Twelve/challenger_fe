"use client";

import { useState, useEffect } from "react";
import {
  Row,
  Col,
  Form,
  Modal,
  Input,
  Table,
  Select,
  Button,
  DatePicker,
} from "antd";

import { PlusIcon, TrashIcon } from "@/assets/icons/actions";

import { useCreateEditMakeMutation } from "@/queries";

import AddSparePartsSalesItemModal from "./AddSparePartsSalesItem";

const { Item, useForm } = Form;

export default function SparePartsSalesFormModal({ open, onClose }) {
  const [form] = useForm();
  const [addItemFormOpen, setAddItemFormOpen] = useState(false);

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
      title="Spare Parts Sales Form"
      onCancel={handleClose}
      open={open}
      width={{
        lg: "70%",
      }}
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
        <Row gutter={[24, 8]}>
          <Col span={6}>
            <Item
              name="date"
              label="Date"
              rules={[{ required: true, message: "Please select date" }]}
            >
              <DatePicker className="w-full" />
            </Item>

            <Item
              name="cab_no"
              label="Cab No"
              rules={[{ required: true, message: "Please enter cab no" }]}
            >
              <Select placeholder="Car Model" showSearch options={[]} />
            </Item>

            <Item
              name="car_view"
              label="Car View"
              rules={[{ required: true, message: "Please enter car view" }]}
            >
              <Input placeholder="Car View" disabled />
            </Item>
          </Col>
          <Col span={6}>
            <Item
              name="car_type"
              label="Car Type"
              rules={[{ required: true, message: "Please enter car type" }]}
            >
              <Input placeholder="Car Type" disabled />
            </Item>

            <Item
              name="customer"
              label="Customer"
              rules={[{ required: true, message: "Please enter customer" }]}
            >
              <Input placeholder="Customer" disabled />
            </Item>

            <Item
              name="car_color"
              label="Car Color"
              rules={[{ required: true, message: "Please enter car color" }]}
            >
              <Input placeholder="Car Color" disabled />
            </Item>
          </Col>
          <Col span={6}>
            <Item
              name="car_model"
              label="Car Model"
              rules={[{ required: true, message: "Please enter car model" }]}
            >
              <Input placeholder="Car Model" disabled />
            </Item>

            <Item
              name="plate_no"
              label="Plate No"
              rules={[{ required: true, message: "Please enter plate no" }]}
            >
              <Input placeholder="Plate No" disabled />
            </Item>

            <Item
              name="type"
              label="Type"
              rules={[{ required: true, message: "Please enter type" }]}
            >
              <Input placeholder="Type" disabled />
            </Item>
          </Col>
          <Col span={6}>
            <Item name="note" label="Note">
              <Input.TextArea placeholder="Note" />
            </Item>

            <Item name="requested_parts" label="Requested Parts">
              <Input.TextArea placeholder="Requested Parts" disabled />
            </Item>
          </Col>
        </Row>
      </Form>

      <hr />

      <div className="flex justify-end">
        <Button
          size="small"
          type="primary"
          className="!bg-[#28a745]"
          onClick={() => setAddItemFormOpen(true)}
        >
          <PlusIcon />
          <span>Add New Item</span>
        </Button>
      </div>

      <Table
        bordered
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Item Code",
            dataIndex: "plate_no",
          },
          {
            title: "Item",
            dataIndex: "customer",
          },
          {
            title: "Quantity",
            dataIndex: "car_view",
          },
          {
            title: "Price",
            dataIndex: "car_type",
          },
          {
            title: "Discount",
            dataIndex: "model",
          },
          {
            title: "Total",
            dataIndex: "car_make",
            render: function (value) {
              console.debug(arguments);

              return value;
            },
          },
          {
            title: "Action",
            dataIndex: "engine_type",
            width: 100,
            render: () => (
              <Button
                type="primary"
                size="small"
                className="!bg-[#dc3545] !w-10"
              >
                <TrashIcon />
              </Button>
            ),
          },
        ]}
        dataSource={Array.from({ length: 5 }).map((_, index) => ({
          id: index,
          model: "2015",
          customer: "210",
          car_make: "2015",
          plate_no: "1020",
          car_color: "Blue",
          engine_type: "V8",
          car_view: "demo car",
          car_type: "demo model",
        }))}
        pagination={{ hideOnSinglePage: true }}
      />

      <div className="flex justify-end pt-4">
        <div className="inline-flex items-center gap-2">
          <div className="font-bold">Total:</div>
          <Input size="large" disabled />
        </div>
      </div>

      <AddSparePartsSalesItemModal
        open={addItemFormOpen}
        onClose={() => setAddItemFormOpen(false)}
      />
    </Modal>
  );
}
