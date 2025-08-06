"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useCommonDelete, useSyncDbQuery } from "@/queries";

import { SearchBar } from "@/components/SearchBar";

import CreateCustomerModal from "@/modals/customers/CreateCustomer";

const { Title } = Typography;

export default function Page() {
  const { mutate } = useCommonDelete("Customer");
  const { data, isLoading } = useSyncDbQuery("Customer");

  const { filteredData, isSearchLoading, setQueryValue } = useTableSearch(
    data?.data || [],
    ["cust_name", "civil_id", "phone"],
  );

  const [customerDataId, setCustomerDataId] = useState(null);
  const [isCreateCustomerModalOpen, setIsCreateCustomerModalOpen] =
    useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Customers</Title>

        <div className="flex items-center gap-3">
          <SearchBar
            setQueryValue={setQueryValue}
            isSearchLoading={isSearchLoading}
          />

          <Button
            type="primary"
            onClick={() => setIsCreateCustomerModalOpen(true)}
          >
            Create Customer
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
            key: "cust_name",
            title: "Customer Name",
            dataIndex: "cust_name",
            sorter: (a, b) => String(a.cust_name).localeCompare(b.cust_name),
          },
          {
            key: "civil_id",
            title: "Civil Id",
            dataIndex: "civil_id",
            sorter: (a, b) => String(a.civil_id).localeCompare(b.civil_id),
          },
          {
            key: "phone",
            title: "Mobile",
            dataIndex: "phone",
            sorter: (a, b) => String(a.phone).localeCompare(b.phone),
          },
          {
            width: 150,
            key: "is_company",
            title: "Is Company",
            dataIndex: "is_company",
            render: (is_company) => (is_company ? "Yes" : "No"),
            sorter: (a, b) => String(a.is_company).localeCompare(b.is_company),
          },
          {
            width: 150,
            key: "action",
            title: "Edit",
            dataIndex: "edit",
            render: (_, item) => (
              <Button
                size="small"
                type="primary"
                onClick={() => {
                  setCustomerDataId(item.id);
                  setIsCreateCustomerModalOpen(true);
                }}
              >
                <PencilIcon />
                <div>Edit</div>
              </Button>
            ),
          },
          {
            width: 150,
            key: "delete",
            title: "Delete",
            dataIndex: "delete",
            render: (_, item) => (
              <Button
                danger
                size="small"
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

      <CreateCustomerModal
        dataId={customerDataId}
        open={isCreateCustomerModalOpen}
        onClose={() => {
          setIsCreateCustomerModalOpen(false);
          setCustomerDataId(null);
        }}
      />
    </div>
  );
}
