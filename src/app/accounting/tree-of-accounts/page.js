"use client";

import { useState } from "react";
import { Button, Typography, Table, Input, Spin } from "antd";

import CreateEditAccountModal from "@/modals/accounts/CreateEditAccount";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useSyncDbQuery, useCommonDelete } from "@/queries";

const { Title } = Typography;

export default function Page() {
  const { mutate } = useCommonDelete("Account");
  const { data, isLoading } = useSyncDbQuery("Account");

  const { setQueryValue, filteredData, isSearchLoading } = useTableSearch(
    data?.data || [],
    [
      "account_name_en",
      "account_name_ar",
      "opening_balance",
      "super_account",
      "account_code",
      "balance",
    ],
  );

  const [modelData, setModelData] = useState(null);
  const [isModelOpen, setIsModelOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Accounts</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input
              onChange={(e) => setQueryValue(e.target.value)}
              placeholder="Search"
              suffix={
                <div className="w-6 flex items-center justify-end">
                  {isSearchLoading && <Spin size="small" />}
                </div>
              }
            />
          </div>

          <Button onClick={() => setIsModelOpen(true)} type="primary">
            Create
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
            title: "Account Name",
            key: "account_name_en",
            dataIndex: "account_name_en",
            sorter: (a, b) =>
              String(a.account_name_en).localeCompare(b.account_name_en),
          },
          {
            key: "account_name_ar",
            dataIndex: "account_name_ar",
            title: "Account Name Arabic",
            sorter: (a, b) =>
              String(a.account_name_ar).localeCompare(b.account_name_ar),
          },
          {
            key: "account_code",
            title: "Account Code",
            dataIndex: "account_code",
            sorter: (a, b) =>
              String(a.account_code).localeCompare(b.account_code),
          },
          {
            key: "super_account",
            title: "Super Account",
            dataIndex: "super_account",
            sorter: (a, b) =>
              String(a.super_account).localeCompare(b.super_account),
          },
          {
            key: "opening_balance",
            title: "Opening Balance",
            dataIndex: "opening_balance",
            sorter: (a, b) =>
              Number(a.opening_balance) - Number(b.opening_balance),
          },
          {
            key: "balance",
            title: "Balance",
            dataIndex: "balance",
            sorter: (a, b) => Number(a.balance) - Number(b.balance),
          },
          {
            width: 100,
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
            width: 100,
            key: "delete",
            title: "Delete",
            dataIndex: "delete",
            render: (_, item) => (
              <Button
                danger
                type="primary"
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
        dataSource={filteredData}
        pagination={{
          pageSize: 10,
          hideOnSinglePage: true,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditAccountModal
        data={modelData}
        open={isModelOpen}
        onClose={() => {
          setModelData(null);
          setIsModelOpen(false);
        }}
      />
    </div>
  );
}
