"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import CreateNewSparePartsModal from "@/modals/inventory/CreateNewSpareParts";

const { Title } = Typography;

export default function Page() {
  const [isCreateNewSparePartsModalOpen, setIsCreateNewSparePartsModalOpen] =
    useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage New Spare Parts</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input />
          </div>

          <Button
            type="primary"
            onClick={() => setIsCreateNewSparePartsModalOpen(true)}
          >
            Create
          </Button>
          <Button type="primary">Download Sample File</Button>
        </div>
      </div>

      <Table
        bordered
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Item Name",
            dataIndex: "plate_no",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Car View",
            dataIndex: "customer",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Car Type",
            dataIndex: "car_view",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Sale Price",
            dataIndex: "car_type",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Balance",
            dataIndex: "model",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Min Limit",
            dataIndex: "car_make",
            sorter: (a, b) => a.age - b.age,
          },
          {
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
          model: "2015",
          customer: "210",
          car_make: "2015",
          plate_no: "1020",
          car_color: "Blue",
          engine_type: "V8",
          car_view: "demo car",
          car_type: "demo model",
        }))}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateNewSparePartsModal
        open={isCreateNewSparePartsModalOpen}
        onClose={() => setIsCreateNewSparePartsModalOpen(false)}
      />
    </div>
  );
}
