"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { useSyncDbQuery } from "@/queries/useSyncDbQuery";

import CreateEditMemoModal from "@/modals/memo/CreateEditMemo";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

const { Title } = Typography;

export default function Page() {
  const { data, isLoading } = useSyncDbQuery("Memo");

  const [isCreateMemoModalOpen, setIsCreateMemoModalOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Memo</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input />
          </div>

          <Button onClick={() => setIsCreateMemoModalOpen(true)} type="primary">
            Create Memo
          </Button>
        </div>
      </div>

      <div className="flex justify-end"></div>

      <Table
        bordered
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            key: "note",
            title: "Note",
            dataIndex: "note",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "date",
            title: "Date",
            dataIndex: "date",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "username",
            title: "Username",
            dataIndex: "username",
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
        dataSource={data?.data || []}
        pagination={{
          pageSize: 10,
          hideOnSinglePage: true,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditMemoModal
        open={isCreateMemoModalOpen}
        onClose={() => setIsCreateMemoModalOpen(false)}
      />
    </div>
  );
}
