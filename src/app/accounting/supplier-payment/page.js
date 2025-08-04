"use client";

import { useState } from "react";
import { Button, Typography, Table, Input, Spin } from "antd";

import SparePartsPaymentsModal from "@/modals/accounts/SparePartsPayment";

import { useTableSearch } from "@/utils";
import { useSupplierPayments } from "@/queries";

const { Title } = Typography;

export default function Page() {
  const { data, isLoading, refetch } = useSupplierPayments();
  const { filteredData, isSearchLoading, setQueryValue } = useTableSearch(
    data || [],
    [
      "inv_no",
      "supplier_name",
      "inv_type",
      "item_code",
      "total_amt",
      "remaining_amt",
      "purchase_qty",
    ],
  );

  const [modelData, setModelData] = useState(null);
  const [isOpenForm, setIsOpenForm] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Supplier Payment</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input
              placeholder="Search"
              suffix={
                <div className="w-6 flex items-center justify-end">
                  {isSearchLoading && <Spin size="small" />}
                </div>
              }
              onChange={(e) => setQueryValue(e.target.value)}
            />
          </div>
        </div>
      </div>

      <Table
        bordered
        rowId="id"
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        rowKey="id"
        columns={[
          {
            title: "Invoice No",
            dataIndex: "inv_no",
            sorter: (a, b) => String(a.inv_no).localeCompare(b.inv_no),
          },
          {
            title: "Supplier Name",
            dataIndex: "supplier_name",
            sorter: (a, b) =>
              String(a.supplier_name).localeCompare(b.supplier_name),
          },
          {
            title: "Invoice Type",
            dataIndex: "inv_type",
            sorter: (a, b) => String(a.inv_type).localeCompare(b.inv_type),
          },
          {
            title: "Item Code",
            dataIndex: "item_code",
            sorter: (a, b) => String(a.item_code).localeCompare(b.item_code),
          },
          {
            title: "Total Amount",
            dataIndex: "total_amt",
            sorter: (a, b) => Number(a.total_amt) - Number(b.total_amt),
          },
          {
            title: "Balance Amount",
            dataIndex: "remaining_amt",
            sorter: (a, b) => Number(a.remaining_amt) - Number(b.remaining_amt),
          },
          {
            title: "Quantity",
            dataIndex: "purchase_qty",
            sorter: (a, b) => Number(a.purchase_qty) - Number(b.purchase_qty),
          },
          {
            key: "edit",
            title: "Action",
            dataIndex: "edit",
            render: (_, item) =>
              item?.status === "pending" && (
                <Button
                  type="primary"
                  onClick={() => {
                    setModelData(item);
                    setIsOpenForm(true);
                  }}
                >
                  <div>Pay</div>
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

      <SparePartsPaymentsModal
        data={modelData}
        open={isOpenForm}
        onRefetch={refetch}
        onClose={() => {
          setModelData(null);
          setIsOpenForm(false);
        }}
      />
    </div>
  );
}
