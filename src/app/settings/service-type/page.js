"use client";

import { redirect } from "next/navigation";
import { Button, Typography, Table } from "antd";
import { useState, useEffect, useContext } from "react";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useSyncDbQuery, useCommonDelete } from "@/queries";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { SearchBar } from "@/components/SearchBar";
import { UserContext } from "@/contexts/UserContext";

import CreateEditServiceType from "@/modals/settings/CreateEditServiceType";

const { Title } = Typography;

export default function Page() {
  const [deleteId, setDeleteId] = useState(null);
  const [labourData, setLabourData] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const { permissions } = useContext(UserContext);
  const { data, isLoading } = useSyncDbQuery("LabourServiceType");
  const { mutate, data: response } = useCommonDelete("LabourServiceType");

  const { setRecords, filteredData, isSearchLoading, setQueryValue } =
    useTableSearch(["type"]);

  useEffect(() => {
    if (deleteId !== null) mutate(deleteId);
  }, [deleteId, mutate]);

  useEffect(() => {
    if (response?.success) setDeleteId(null);
  }, [response?.success]);

  useEffect(() => {
    if (!permissions.includes("service-menu-visible"))
      redirect("/settings/supplier");
  }, [permissions]);

  useEffect(() => {
    setRecords(data?.data || []);
  }, [data, setRecords]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Service Type</Title>

        <div className="flex items-center gap-3">
          <SearchBar
            setQueryValue={setQueryValue}
            isSearchLoading={isSearchLoading}
          />

          {permissions.includes("service-menu-add") && (
            <Button type="primary" onClick={() => setIsPopupVisible(true)}>
              Create New
            </Button>
          )}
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
          permissions.includes("service-menu-edit")
            ? {
                width: 200,
                key: "edit",
                title: "Edit",
                dataIndex: "edit",
                render: (_, item) => (
                  <Button
                    size="small"
                    type="primary"
                    icon={<PencilIcon />}
                    onClick={() => {
                      setLabourData(item);
                      setIsPopupVisible(true);
                    }}
                  >
                    Edit
                  </Button>
                ),
              }
            : null,
          permissions.includes("service-menu-delete")
            ? {
                width: 200,
                key: "delete",
                title: "Delete",
                dataIndex: "delete",
                render: (_, item) => (
                  <Button
                    danger
                    size="small"
                    type="primary"
                    icon={<TrashIcon />}
                    onClick={() =>
                      showConfirmBox().then(
                        ({ isConfirmed }) =>
                          isConfirmed && setDeleteId(item.id),
                      )
                    }
                  >
                    Delete
                  </Button>
                ),
              }
            : null,
        ].filter((item) => !!item)}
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
