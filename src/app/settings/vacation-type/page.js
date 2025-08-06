"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import CreateEditVacationType from "@/modals/settings/CreateEditVacationType";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useCommonDelete, useSyncDbQuery } from "@/queries";

import { SearchBar } from "@/components/SearchBar";

const { Title } = Typography;

export default function Page() {
  const { mutate } = useCommonDelete("VacationType");
  const { data, isLoading } = useSyncDbQuery("VacType");

  const { filteredData, isSearchLoading, setQueryValue } = useTableSearch(
    data?.data || [],
    ["name", "vac_limit", "is_payable"],
  );

  const [vacationData, setVacationData] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Vacation Type</Title>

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
            key: "name",
            title: "Name",
            dataIndex: "name",
            sorter: (a, b) => String(a.name).localeCompare(b.name),
          },
          {
            key: "vacation",
            dataIndex: "vac_limit",
            title: "Vacation Limit",
            sorter: (a, b) => Number(a.vac_limit) - Number(b.vac_limit),
          },
          {
            key: "is_payable",
            dataIndex: "is_payable",
            title: "Is Payable",
            sorter: (a, b) => String(a.is_payable).localeCompare(b.is_payable),
            render: (is_payable) => (is_payable ? "Yes" : "No"),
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
                  setVacationData(item);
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

      <CreateEditVacationType
        data={vacationData}
        open={isPopupVisible}
        onClose={() => {
          setVacationData(null);
          setIsPopupVisible(false);
        }}
      />
    </div>
  );
}
