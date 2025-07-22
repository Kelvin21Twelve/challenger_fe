"use client";

import { useEffect, useState } from "react";
import { Button, Input, Modal, Form, Select, DatePicker, Table } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function ReturnPurchaseFormModal({ open, onClose }) {
  const [form] = useForm();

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
      title="Spare Parts Purchase Return Search Form"
      onCancel={handleClose}
      open={open}
      width={{ lg: "70%" }}
      footer={null}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        className="grid grid-cols-2 gap-x-6 gap-y-0"
      >
        <Item
          name="supplier"
          label="Supplier"
          rules={[{ required: true, message: "Please select supplier" }]}
        >
          <Select
            showSearch
            options={[]}
            size="large"
            placeholder="Vehicle Make"
          />
        </Item>

        <Item
          name="inv_no"
          label="Invoice No"
          rules={[{ required: true, message: "Please select supplier" }]}
        >
          <Input size="large" placeholder="Vehicle Make" />
        </Item>

        <Item
          name="from_date"
          label="From Date"
          rules={[{ required: true, message: "Please select supplier" }]}
        >
          <DatePicker
            size="large"
            className="w-full"
            placeholder="Vehicle Make"
          />
        </Item>

        <Item
          name="to_date"
          label="To Date"
          rules={[{ required: true, message: "Please select supplier" }]}
        >
          <DatePicker
            size="large"
            className="w-full"
            placeholder="Vehicle Make"
          />
        </Item>
      </Form>

      <div className="flex justify-end gap-2">
        <Button type="primary">Submit</Button>
        <Button type="primary" danger>
          Close
        </Button>
      </div>

      <hr />

      <div className="flex justify-end">
        <div className="inline-flex gap-2 items-center">
          <div className="font-semibold">Search: </div>
          <Input />
        </div>
      </div>

      <Table
        bordered
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            key: "inv_no",
            title: "Invoice No",
            dataIndex: "agency",
          },
          {
            key: "inv_no",
            title: "Name",
            dataIndex: "agency",
          },
          {
            key: "inv_no",
            title: "Item Code",
            dataIndex: "agency",
          },
          {
            key: "inv_no",
            title: "Date",
            dataIndex: "agency",
          },
          {
            key: "inv_no",
            title: "Total",
            dataIndex: "agency",
          },
          {
            key: "inv_no",
            title: "View",
            dataIndex: "agency",
            render: () => <Button type="primary">View</Button>,
          },
          {
            key: "inv_no",
            title: "Add",
            dataIndex: "agency",
            render: () => <Button type="primary">Add</Button>,
          },
        ]}
        dataSource={Array.from({ length: 5 }).map((item, index) => ({
          agency: "Agency" + index,
          id: index,
        }))}
        pagination={{
          pageSize: 10,
          hideOnSinglePage: true,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />
    </Modal>
  );
}
