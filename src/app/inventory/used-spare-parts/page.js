"use client";

import { useState, useEffect } from "react";
import { Button, Typography, Table, Input } from "antd";

import { useGetUsedSpareParts, useCommonDelete } from "@/queries";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import CreateUsedSparePartsModal from "@/modals/inventory/CreateUsedSpareParts";
import { showConfirmBox } from "@/utils";

const { Title } = Typography;

export default function Page() {
  const { data, refetch, isLoading } = useGetUsedSpareParts();
  const { mutate, data: response } = useCommonDelete("UsedSpareParts");

  const [modelData, setModelData] = useState(null);
  const [isModelOpen, setIsModelOpen] = useState(false);

  useEffect(() => {
    if (response?.success) refetch();
  }, [response, refetch]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Used Spare Parts</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input />
          </div>

          <Button type="primary" onClick={() => setIsModelOpen(true)}>
            Create
          </Button>
        </div>
      </div>

      <Table
        bordered
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Item Name",
            dataIndex: "item_name",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Car View",
            dataIndex: "car_view",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Car Type",
            dataIndex: "car_type",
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
            title: "Min Limit",
            dataIndex: "min_limit",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "edit",
            title: "Edit",
            dataIndex: "edit",
            render: (_, item) => (
              <Button
                type="primary"
                onClick={() => {
                  setModelData(item);
                  setIsModelOpen(true);
                }}
              >
                <PencilIcon />
                <div>Edit</div>
              </Button>
            ),
          },
          {
            key: "delete",
            title: "Delete",
            dataIndex: "delete",
            render: (_, item) => (
              <Button
                type="primary"
                danger
                onClick={() =>
                  showConfirmBox().then(
                    ({ isConfirmed }) => isConfirmed && mutate(item.id),
                  )
                }
              >
                <TrashIcon />
                <div>Delete</div>
              </Button>
            ),
          },
        ]}
        dataSource={data || []}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateUsedSparePartsModal
        dataId={modelData?.id}
        onRefetch={refetch}
        open={isModelOpen}
        onClose={() => {
          setModelData(null);
          setIsModelOpen(false);
        }}
      />
    </div>
  );
}
