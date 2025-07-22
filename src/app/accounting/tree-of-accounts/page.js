"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import CreateEditAccountModal from "@/modals/accounts/CreateEditAccount";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

const { Title } = Typography;

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Accounts</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input />
          </div>

          <Button onClick={() => setIsOpen(true)} type="primary">
            Create
          </Button>
        </div>
      </div>

      <div className="flex justify-end"></div>

      <Table
        bordered
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            key: "note",
            dataIndex: "note",
            title: "Account Name",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "date",
            dataIndex: "date",
            title: "Account Name Arabic",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "username",
            title: "Account Code",
            dataIndex: "username",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "username",
            title: "Super Account",
            dataIndex: "username",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "username",
            title: "Opening Balance",
            dataIndex: "username",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "username",
            title: "Balance",
            dataIndex: "username",
            sorter: (a, b) => a.age - b.age,
          },
          {
            width: 100,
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
            width: 100,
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
          id: index,
          username: "Admin",
          date: "2025-02-17",
          note: "asfasfasfasfasf",
        }))}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditAccountModal open={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
