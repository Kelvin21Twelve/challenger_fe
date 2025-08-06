"use client";

import { useState, useEffect } from "react";
import { Button, Typography, Table, Input } from "antd";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useSyncDbQuery, useCommonDelete } from "@/queries";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { SearchBar } from "@/components/SearchBar";

import CreateEditServiceType from "@/modals/settings/CreateEditServiceType";

const { Title } = Typography;

export default function Page() {
  const [deleteId, setDeleteId] = useState(null);
  const [labourData, setLabourData] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const { data, isLoading } = useSyncDbQuery("LabourServiceType");
  const { mutate, data: response } = useCommonDelete("LabourServiceType");

  const { filteredData, isSearchLoading, setQueryValue } = useTableSearch(
    data?.data || [],
    ["type"],
  );

  useEffect(() => {
    if (deleteId !== null) mutate(deleteId);
  }, [deleteId, mutate]);

  useEffect(() => {
    if (response?.success) setDeleteId(null);
  }, [response?.success]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Service Type</Title>

        <div className="flex items-center gap-3">
          <SearchBar
            setQueryValue={setQueryValue}
            isSearchLoading={isSearchLoading}
          />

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
            key: "type",
            title: "Type",
            dataIndex: "type",
            sorter: (a, b) => String(a.type).localeCompare(b.type),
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
                  setLabourData(item);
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
        dataSource={filteredData}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditServiceType
        data={labourData}
        open={isPopupVisible}
        onClose={() => {
          setLabourData(null);
          setIsPopupVisible(false);
        }}
      />
    </div>
  );
}
