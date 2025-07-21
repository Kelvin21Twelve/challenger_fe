"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";
import CreateEditUsers from "@/modals/settings/CreateEditUsers";

const { Title } = Typography;

export default function Page() {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Users</Title>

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
            key: "name",
            title: "Name",
            dataIndex: "name",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "email",
            title: "Email",
            dataIndex: "email",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "max_disc",
            title: "Max Disc",
            dataIndex: "max_disc",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "labour_disc",
            title: "Labour Disc",
            dataIndex: "labour_disc",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "department",
            title: "Department",
            dataIndex: "department",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "active",
            title: "Active",
            dataIndex: "active",
            sorter: (a, b) => a.age - b.age,
            render: (active) => (active ? "Yes" : "No"),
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
          name: "name" + index,
          email: "email" + index,
          max_disc: 0,
          labour_disc: "test",
          department: "Spare parts",
          active: false,
          id: index,
        }))}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />
      <CreateEditUsers
        open={isPopupVisible}
        onClose={() => setIsPopupVisible(false)}
      />
    </div>
  );
}
