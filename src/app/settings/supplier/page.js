"use client";

import { useEffect, useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useSyncDbQuery, useCommonDelete } from "@/queries";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { SearchBar } from "@/components/SearchBar";
import CreateEditSupplier from "@/modals/settings/CreateEditSupplier";

const { Title } = Typography;

export default function Page() {
  const [deleteId, setDeleteId] = useState(null);
  const [supplierData, setSupplierData] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const { data, isLoading } = useSyncDbQuery("Supplier");
  const { mutate, data: response } = useCommonDelete("Supplier");

  const { filteredData, isSearchLoading, setQueryValue } = useTableSearch(
    data?.data || [],
    ["name", "phone", "fax", "profit_perc", "account_no"],
  );

  useEffect(() => {
    if (deleteId) mutate(deleteId);
  }, [deleteId, mutate]);

  useEffect(() => {
    if (response?.success) setDeleteId(null);
  }, [response]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Supplier</Title>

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
            key: "phone",
            title: "Phone",
            dataIndex: "phone",
            sorter: (a, b) => String(a.phone).localeCompare(b.phone),
          },
          {
            key: "fax",
            title: "Fax",
            dataIndex: "fax",
            sorter: (a, b) => String(a.fax).localeCompare(b.fax),
          },
          {
            key: "profit_percent",
            title: "Profit Percent",
            dataIndex: "profit_perc",
            sorter: (a, b) =>
              String(a.profit_perc).localeCompare(b.profit_perc),
          },
          {
            key: "account_no",
            title: "Account No",
            dataIndex: "account_no",
            sorter: (a, b) => String(a.account_no).localeCompare(b.account_no),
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
                  setSupplierData(item);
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

      <CreateEditSupplier
        data={supplierData}
        open={isPopupVisible}
        onClose={() => {
          setSupplierData(null);
          setIsPopupVisible(false);
        }}
      />
    </div>
  );
}
