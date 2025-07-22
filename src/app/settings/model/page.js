"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";
import CreateEditModal from "@/modals/settings/CreateEditModal";

const { Title } = Typography;

export default function Page() {
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Model</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input />
          </div>

          <Button type="primary" onClick={() => setIsPopupVisible(true)}>
            Create New
          </Button>
        </div>
      </div>

      <div className="flex justify-end"></div>

      <Table
        bordered
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            key: "make",
            title: "Make",
            dataIndex: "make",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "model",
            title: "Model",
            dataIndex: "model",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "from",
            title: "From",
            dataIndex: "from",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "to",
            title: "To",
            dataIndex: "to",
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
          to: "to" + index,
          from: "from" + index,
          model: "model" + index,
          make: "make" + index,
          id: index,
        }))}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />
      <CreateEditModal
        open={isPopupVisible}
        onClose={() => setIsPopupVisible(false)}
      />
    </div>
  );
}
