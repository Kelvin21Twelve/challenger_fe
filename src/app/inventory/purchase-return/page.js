"use client";

import { useState } from "react";
import { Button, Typography, Table } from "antd";

import { faSave } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import ReturnPurchaseFormModal from "@/modals/inventory/ReturnPurchaseForm";

const { Title } = Typography;

export default function Page() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Return Purchase Form</Title>

        <div className="flex items-center gap-0.5">
          <Button
            type="primary"
            className="!bg-[#ffc107] !rounded-tr-none !rounded-br-none"
          >
            <FontAwesomeIcon icon={faSave} className="!h-5" />
          </Button>

          <Button
            type="primary"
            onClick={() => setIsFormOpen(true)}
            className="!bg-[#6c757d] !rounded-none"
          >
            Purchase Return Form
          </Button>
        </div>
      </div>

      <div className="flex justify-end"></div>

      <Table
        bordered
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Inv No",
            dataIndex: "plate_no",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Item Code",
            dataIndex: "customer",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Price",
            dataIndex: "car_view",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Quantity",
            dataIndex: "car_type",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Return",
            dataIndex: "model",
            sorter: (a, b) => a.age - b.age,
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

      <ReturnPurchaseFormModal
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />
    </div>
  );
}
