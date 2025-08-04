"use client";

import { useEffect, useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { useCommonDelete, useSyncDbQuery } from "@/queries";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import CreateEditAgency from "@/modals/settings/CreateEditAgency";
import { showConfirmBox } from "@/utils";

const { Title } = Typography;

export default function Page() {
  const [deleteId, setDeleteId] = useState(null);
  const [agencyData, setAgencyData] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const { data, isLoading } = useSyncDbQuery("Agency");
  const { mutate, data: response } = useCommonDelete("Agency");

  useEffect(() => {
    if (deleteId) mutate(deleteId);
  }, [deleteId, mutate]);

  useEffect(() => {
    if (response?.success) setDeleteId(null);
  }, [response]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Agency</Title>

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
            key: "agency",
            title: "Agency",
            dataIndex: "agency",
            sorter: (a, b) => String(a.agency).localeCompare(b.agency),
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
                  setAgencyData(item);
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

      <CreateEditAgency
        open={isPopupVisible}
        data={agencyData}
        onClose={() => {
          setAgencyData(null);
          setIsPopupVisible(false);
        }}
      />
    </div>
  );
}
