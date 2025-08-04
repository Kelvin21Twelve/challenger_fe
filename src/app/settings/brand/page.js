"use client";

import { useState, useEffect } from "react";
import { Button, Typography, Table, Input } from "antd";

import { showConfirmBox } from "@/utils";
import { useSyncDbQuery, useCommonDelete } from "@/queries";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import CreateEditBrand from "@/modals/settings/CreateEditBrand";

const { Title } = Typography;

export default function Page() {
  const [deleteId, setDeleteId] = useState(null);
  const [brandData, setBrandData] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const { data, isLoading } = useSyncDbQuery("Brand");
  const { mutate, data: response } = useCommonDelete("Brand");

  useEffect(() => {
    if (deleteId) mutate(deleteId);
  }, [deleteId, mutate]);

  useEffect(() => {
    if (response?.success) setDeleteId(null);
  }, [response]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Brand</Title>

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

      <Table
        bordered
        rowId="id"
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            key: "brand",
            title: "Brand",
            dataIndex: "brand_name",
            sorter: (a, b) => String(a.brand_name).localeCompare(b.brand_name),
          },
          {
            width: 200,
            key: "edit",
            title: "Edit",
            dataIndex: "edit",
            render: (_, item) => (
              <Button
                type="primary"
                onClick={() => {
                  setBrandData(item);
                  setIsPopupVisible(true);
                }}
              >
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
            render: (_, item) => (
              <Button
                type="primary"
                danger
                onClick={() =>
                  showConfirmBox().then(
                    ({ isConfirmed }) => isConfirmed && setDeleteId(item.id),
                  )
                }
              >
                <TrashIcon />
                <div>Delete</div>
              </Button>
            ),
          },
        ]}
        dataSource={data?.data || []}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditBrand
        open={isPopupVisible}
        data={brandData}
        onClose={() => {
          setBrandData(null);
          setIsPopupVisible(false);
        }}
      />
    </div>
  );
}
