"use client";

import { useState, useContext, useMemo } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { useSyncDbQuery } from "@/queries/useSyncDbQuery";

import CreateEditExpenseModal from "@/modals/accounts/CreateEditExpense";

import { DataTableContext } from "@/contexts/DataTableContext";

const { Title } = Typography;

export default function Page() {
  const { data, isLoading } = useSyncDbQuery("Expense");
  const { data: expenseType } = useContext(DataTableContext)?.expenseType || {};

  const [isOpen, setIsOpen] = useState(false);

  const tableData = data?.data?.map?.((item) => ({
    ...item,
    expense_type_name: expenseType?.find(
      (type) => String(type.id) == item.expense_type,
    )?.type,
  }));

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>User Expense</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input />
          </div>

          <Button type="primary" onClick={() => setIsOpen(true)}>
            Create
          </Button>
        </div>
      </div>

      <div className="flex justify-end"></div>

      <Table
        bordered
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Date",
            key: "exp_date",
            dataIndex: "exp_date",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "user_account",
            title: "Account Name",
            dataIndex: "user_account",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Expense Type",
            key: "expense_type_name",
            dataIndex: "expense_type_name",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "vendor",
            dataIndex: "vendor",
            title: "Account Number",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "amount",
            title: "Amount",
            dataIndex: "amount",
            sorter: (a, b) => a.age - b.age,
          },
          {
            width: 100,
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
            width: 100,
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
        dataSource={tableData || []}
        pagination={{
          pageSize: 10,
          hideOnSinglePage: true,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditExpenseModal onClose={() => setIsOpen(false)} open={isOpen} />
    </div>
  );
}
