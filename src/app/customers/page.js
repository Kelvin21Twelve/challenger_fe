"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import CreateCustomerModal from "@/modals/customers/CreateCustomer";

const { Title } = Typography;

export default function Page() {
  const [isCreateCustomerModalOpen, setIsCreateCustomerModalOpen] =
    useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Customers</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input />
          </div>

          <Button
            type="primary"
            onClick={() => setIsCreateCustomerModalOpen(true)}
          >
            Create Customer
          </Button>
        </div>
      </div>

      <Table
        bordered
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            key: "customer_name",
            title: "Customer Name",
            dataIndex: "customer_name",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "civil_id",
            title: "Civil Id",
            dataIndex: "civil_id",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "mobile",
            title: "Mobile",
            dataIndex: "mobile",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "is_company",
            title: "Is Company",
            dataIndex: "is_company",
            render: (is_company) => (is_company ? "Yes" : "No"),
            sorter: (a, b) => a.age - b.age,
          },
          {
            width: 200,
            key: "edit",
            title: "Edit",
            dataIndex: "edit",
            render: () => (
              <Button type="primary">
                <PencilIcon />
                <div>Edit</div>
              </Button>
            ),
          },
          {
            width: 200,
            key: "delete",
            title: "Delete",
            dataIndex: "delete",
            render: () => (
              <Button type="primary" danger>
                <TrashIcon />
                <div>Delete</div>
              </Button>
            ),
          },
        ]}
        dataSource={Array.from({ length: 100 }).map((item, index) => ({
          customer_name: "customer_name" + index,
          civil_id: "civil_id" + index,
          mobile: "mobile" + index,
          is_company: false,
          id: index,
        }))}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateCustomerModal
        open={isCreateCustomerModalOpen}
        onClose={() => setIsCreateCustomerModalOpen(false)}
      />
    </div>
  );
}
