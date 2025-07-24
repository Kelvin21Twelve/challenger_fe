"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import CreateNewSparePartsModal from "@/modals/inventory/CreateNewSpareParts";
import { useSyncDbQuery } from "@/queries/useSyncDbQuery";

const { Title } = Typography;

export default function Page() {
  const { data, isLoading } = useSyncDbQuery("NewSpareParts");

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
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Item Code",
            dataIndex: "item_code",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Item Name",
            dataIndex: "item_name",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Item Unit",
            dataIndex: "item_unit",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Brand",
            dataIndex: "brand",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Supplier Price",
            dataIndex: "agent_price",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Sale Price",
            dataIndex: "sale_price",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Balance",
            dataIndex: "balance",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Avg Cost",
            dataIndex: "avg_cost",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Min Limit",
            dataIndex: "min_limit",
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
        dataSource={data?.data || []}
        pagination={{
          pageSize: 10,
          hideOnSinglePage: true,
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
