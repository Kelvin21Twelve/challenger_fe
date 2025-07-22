"use client";

import { useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import SparePartsPaymentsModal from "@/modals/accounts/SparePartsPayment";

const { Title } = Typography;

export default function Page() {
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
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Invoice No",
            dataIndex: "plate_no",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Supplier Name",
            dataIndex: "customer",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Invoice Type",
            dataIndex: "car_view",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Item Code",
            dataIndex: "car_type",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Total Amount",
            dataIndex: "model",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Balance Amount",
            dataIndex: "car_make",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Quantity",
            dataIndex: "engine_type",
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
        dataSource={Array.from({ length: 100 }).map((item, index) => ({
          id: index,
          model: "2015",
          customer: "210",
          car_make: "2015",
          plate_no: "1020",
          car_color: "Blue",
          engine_type: "V8",
          car_view: "demo car",
          car_type: "demo model",
        }))}
        pagination={{
          pageSize: 10,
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
