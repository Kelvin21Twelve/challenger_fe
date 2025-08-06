"use client";

import { useState, useEffect } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import CreateEditMakeModal from "@/modals/settings/CreateEditMake";

import { SearchBar } from "@/components/SearchBar";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useCommonDelete, useSyncDbQuery } from "@/queries";

const { Title } = Typography;

export default function Page() {
  const { mutate } = useCommonDelete("CarMake");
  const { data, isLoading } = useSyncDbQuery("CarMake");

  const { filteredData, isSearchLoading, setQueryValue } = useTableSearch(
    data?.data || [],
    ["make"],
  );

  const [modalData, setModalData] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  useEffect(() => {
    if (!isPopupVisible) setModalData(null);
  }, [isPopupVisible]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Make</Title>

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
            key: "make",
            title: "Make",
            dataIndex: "make",
            sorter: (a, b) => String(a.make).localeCompare(b.make),
          },
          {
            key: "edit",
            title: "Edit",
            dataIndex: "edit",
            render: (_, item) => {
              return (
                <Button
                  type="primary"
                  onClick={() => {
                    setModalData(item);
                    setIsPopupVisible(true);
                  }}
                >
                  <PencilIcon />
                  <div>Edit</div>
                </Button>
              );
            },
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
                  showConfirmBox().then(({ isConfirmed }) =>
                    isConfirmed ? mutate(item.id) : null,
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
          hideOnSinglePage: true,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditMakeModal
        data={modalData}
        open={isPopupVisible}
        onClose={() => {
          setModalData(null);
          setIsPopupVisible(false);
        }}
      />
    </div>
  );
}
