"use client";

import { useEffect } from "react";
import { Button, Input, Modal, Form, Table, DatePicker } from "antd";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function SparePartsSalesSearchFormModal({ open, onClose }) {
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
      title="Spare Parts Sales Search Form"
      onCancel={handleClose}
      width={{ lg: "70%" }}
      footer={null}
      open={open}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-0">
          <Item
            name="from_date"
            label="From Date"
            rules={[{ required: true, message: "Please enter from date" }]}
          >
            <DatePicker
              size="large"
              placeholder="From Date"
              className="w-full"
            />
          </Item>

          <Item
            name="to_date"
            label="To Date"
            rules={[{ required: true, message: "Please enter to date" }]}
          >
            <DatePicker size="large" placeholder="To Date" className="w-full" />
          </Item>

          <Item
            name="job_id"
            label="Job ID"
            rules={[{ required: true, message: "Please enter job id" }]}
          >
            <Input size="large" placeholder="Job Id" className="w-full" />
          </Item>
        </div>

        <hr />

        <div className="flex justify-end gap-2">
          <Button type="primary">Submit</Button>
          <Button type="primary" danger>
            Close
          </Button>
        </div>

        <div className="flex justify-end mt-8">
          <div className="inline-flex justify-end gap-2 items-center">
            <div className="font-semibold">Search:</div>
            <Input />
          </div>
        </div>

        <Table
          bordered
          className="border-[#dfe0e1] mt-3"
          columns={[
            {
              key: "note",
              title: "Job Id",
              dataIndex: "note",
              sorter: (a, b) => a.age - b.age,
            },
            {
              key: "date",
              dataIndex: "date",
              title: "Name",
              sorter: (a, b) => a.age - b.age,
            },
            {
              key: "username",
              title: "Date",
              dataIndex: "username",
              sorter: (a, b) => a.age - b.age,
            },
            {
              key: "username",
              title: "Job Card",
              dataIndex: "username",
              sorter: (a, b) => a.age - b.age,
            },
            {
              key: "username",
              title: "Total",
              dataIndex: "username",
              sorter: (a, b) => a.age - b.age,
            },
            {
              width: 100,
              key: "edit",
              title: "Add",
              dataIndex: "edit",
              render: () => (
                <Button type="primary">
                  <div>Add</div>
                </Button>
              ),
            },
          ]}
          dataSource={Array.from({ length: 5 }).map((item, index) => ({
            id: index,
            username: "Admin",
            date: "2025-02-17",
            note: "asfasfasfasfasf",
          }))}
          pagination={{
            pageSize: 10,
            hideOnSinglePage: true,
            pageSizeOptions: [10, 25, 50, 100],
            showTotal: (total, range) =>
              `Showing ${range[0]}-${range[1]} of ${total} data`,
          }}
        />
      </Form>
    </Modal>
  );
}
