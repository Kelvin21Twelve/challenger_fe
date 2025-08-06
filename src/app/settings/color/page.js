"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import CreateEditColor from "@/modals/settings/CreateEditColor";

import { SearchBar } from "@/components/SearchBar";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useCommonDelete, useSyncDbQuery } from "@/queries";

const { Title } = Typography;

export default function Page() {
  const { mutate } = useCommonDelete("CarColor");
  const { data, isLoading } = useSyncDbQuery("CarColor");
  const { filteredData, isSearchLoading, setQueryValue } = useTableSearch(
    data?.data || [],
    ["color"],
  );

  const [colorData, setColorData] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Color</Title>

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
            key: "color",
            title: "Color",
            dataIndex: "color",
            sorter: (a, b) => String(a.color).localeCompare(b.color),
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
                  setIsPopupVisible(true);
                  setColorData(item);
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
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditColor
        data={colorData}
        open={isPopupVisible}
        onClose={() => {
          setColorData(null);
          setIsPopupVisible(false);
        }}
      />
    </div>
  );
}
