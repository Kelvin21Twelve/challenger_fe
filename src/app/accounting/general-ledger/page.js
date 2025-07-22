"use client";

import { useState } from "react";
import { Button, Typography, Table, Form, DatePicker } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";
import { SearchIcon } from "@/assets/icons";

import CreateEditGeneralLedgerModal from "@/modals/accounts/CreateEditGeneralLedger";

const { Title } = Typography;

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage General Ledger</Title>

        <div className="flex items-center gap-3">
          <Button onClick={() => setIsModalOpen(true)} type="primary">
            Create
          </Button>
        </div>
      </div>

      <div className="pt-3">
        <Form layout="vertical">
          <div className="flex items-start gap-3">
            <Form.Item label="From Date">
              <DatePicker />
            </Form.Item>

            <Form.Item label="To Date">
              <DatePicker />
            </Form.Item>

            <div className="pt-7">
              <Button type="primary">
                <SearchIcon />
              </Button>
            </div>
          </div>
        </Form>
      </div>

      <Table
        bordered
        className="border-[#dfe0e1]"
        columns={[
          {
            key: "note",
            dataIndex: "note",
            title: "GLID",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "date",
            dataIndex: "date",
            title: "Account",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "username",
            title: "GL Date",
            dataIndex: "username",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "username",
            title: "Credit",
            dataIndex: "username",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "username",
            title: "Debit",
            dataIndex: "username",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "username",
            title: "Description",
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

      <CreateEditGeneralLedgerModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
