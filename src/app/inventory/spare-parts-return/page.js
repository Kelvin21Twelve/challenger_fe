"use client";

import { useState } from "react";
import { Button, Typography, Table, Input, Form, DatePicker } from "antd";

import { faSave } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import SparePartsReturnForm from "@/modals/inventory/SparePartsReturnForm";
import SparePartsSalesSearchFormModal from "@/modals/inventory/SparePartsSalesSearchForm";

const { Item } = Form;
const { Title } = Typography;

export default function Page() {
  const [isSparePartsSalesSearchFormOpen, setIsSparePartsSalesSearchFormOpen] =
    useState(false);

  const [isSparePartsReturnFormOpen, setIsSparePartsReturnFormOpen] =
    useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Spare Parts Return Form</Title>

        <div className="flex items-center gap-0.5">
          <Button
            type="primary"
            className="!bg-[#ffc107] !rounded-tr-none !rounded-br-none"
          >
            <FontAwesomeIcon icon={faSave} className="!h-5" />
          </Button>

          <Button
            type="primary"
            className="!bg-[#6c757d] !rounded-none"
            onClick={() => setIsSparePartsSalesSearchFormOpen(true)}
          >
            Spare Parts Sales Search From
          </Button>

          <Button
            type="primary"
            className="!bg-[#6c757d] !rounded-none"
            onClick={() => setIsSparePartsReturnFormOpen(true)}
          >
            Spare Parts Return From
          </Button>
        </div>
      </div>

      <div className="py-5">
        <Form layout="vertical">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <Item label="Date">
                <DatePicker className="!w-full" placeholder="Date" />
              </Item>
            </div>
            <div>
              <Item label="Customer">
                <Input placeholder="Customer" />
              </Item>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <Item label="Inv No">
                <Input placeholder="Inv No" />
              </Item>
            </div>
            <div>
              <Item label="Car Color">
                <Input placeholder="Car Color" />
              </Item>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <Item label="Car View">
                <Input placeholder="Car View" />
              </Item>
            </div>
            <div>
              <Item label="Car Modal">
                <Input placeholder="Car Modal" />
              </Item>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <Item label="Car Type">
                <Input placeholder="Car Type" />
              </Item>
            </div>
            <div>
              <Item label="Plate No">
                <Input placeholder="Plate No" />
              </Item>
            </div>
          </div>
        </Form>
      </div>

      <div className="border-b mb-10 border-[#0000001a]" />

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
            title: "Item Code",
            dataIndex: "customer",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Item",
            dataIndex: "car_view",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Quantity",
            dataIndex: "car_type",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Price",
            dataIndex: "model",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Discount",
            dataIndex: "car_make",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Total",
            dataIndex: "car_make",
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

      <SparePartsSalesSearchFormModal
        open={isSparePartsSalesSearchFormOpen}
        onClose={() => setIsSparePartsSalesSearchFormOpen(false)}
      />

      <SparePartsReturnForm
        open={isSparePartsReturnFormOpen}
        onClose={() => setIsSparePartsReturnFormOpen(false)}
      />
    </div>
  );
}
