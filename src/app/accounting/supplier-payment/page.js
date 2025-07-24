"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import SparePartsPaymentsModal from "@/modals/accounts/SparePartsPayment";

import { useSupplierPayments } from "@/queries";

const { Title } = Typography;

export default function Page() {
  const { data, isLoading } = useSupplierPayments();

  const [isOpenForm, setIsOpenForm] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Supplier Payment</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input />
          </div>
        </div>
      </div>

      <Table
        bordered
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Invoice No",
            dataIndex: "inv_no",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Supplier Name",
            dataIndex: "supplier_name",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Invoice Type",
            dataIndex: "inv_type",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Item Code",
            dataIndex: "item_code",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Total Amount",
            dataIndex: "total_amt",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Balance Amount",
            dataIndex: "remaining_amt",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Quantity",
            dataIndex: "purchase_qty",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "edit",
            title: "Action",
            dataIndex: "edit",
            render: () => (
              <Button type="primary" onClick={() => setIsOpenForm(true)}>
                <div>Pay</div>
              </Button>
            ),
          },
        ]}
        dataSource={data || []}
        pagination={{
          pageSize: 10,
          hideOnSinglePage: true,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <SparePartsPaymentsModal
        open={isOpenForm}
        onClose={() => setIsOpenForm(false)}
      />
    </div>
  );
}
