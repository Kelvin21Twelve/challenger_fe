"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";
import CreateEditLabour from "@/modals/settings/CreateEditLabour";

const { Title } = Typography;

export default function Page() {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Labour</Title>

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
            key: "price",
            title: "Price",
            dataIndex: "price",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "service_type",
            title: "Service Type",
            dataIndex: "service_type",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "print_adoption",
            title: "Print Adoption",
            dataIndex: "print_adoption",
            sorter: (a, b) => a.age - b.age,
            render: (print_adoption) => (print_adoption ? "Yes" : "No"),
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
          service_type: "Car Care",
          print_adoption: false,
          name: "name" + index,
          price: 100,
          id: index,
        }))}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />
      <CreateEditLabour
        open={isPopupVisible}
        onClose={() => setIsPopupVisible(false)}
      />
    </div>
  );
}
