"use client";

import {
  Form,
  Table,
  Input,
  Select,
  Button,
  DatePicker,
  Typography,
} from "antd";
import { useState } from "react";

import { faSave } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { ViewIcon } from "@/assets/icons/actions";

import AddSparePartsItemModal from "@/modals/inventory/AddSparePartsItem";

const { Item } = Form;
const { Title } = Typography;

function PartsForm() {
  return (
    <div className="py-5">
      <Form layout="vertical">
        <Item label="Date">
          <DatePicker className="!w-full" placeholder="Date" />
        </Item>

        <Item label="Inv Type">
          <Select
            placeholder="Inv Type"
            options={[
              {
                label: "Test",
                value: "test",
              },
              {
                label: "Cash",
                value: "cash",
              },
              {
                label: "Credit",
                value: "credit",
              },
            ]}
          />
        </Item>

        <Item label="Supplier">
          <Select
            placeholder="Select Supplier Name"
            options={[
              {
                label: "Test",
                value: "test",
              },
              {
                label: "Cash",
                value: "cash",
              },
              {
                label: "Credit",
                value: "credit",
              },
            ]}
          />
        </Item>

        <Item label="Invoice No">
          <Select
            placeholder="Select Invoice No"
            options={[
              {
                label: "Test",
                value: "test",
              },
              {
                label: "Cash",
                value: "cash",
              },
              {
                label: "Credit",
                value: "credit",
              },
            ]}
          />
        </Item>

        <Item label="Notes">
          <Input.TextArea placeholder="Notes" />
        </Item>
      </Form>
    </div>
  );
}

export default function Page() {
  const [addItemOpen, setAddItemOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center pb-4">
        <Title level={2}>Spare Parts Purchase Form</Title>

        <div className="flex items-center gap-0.5">
          <Button type="primary" className="!bg-[#ffc107]">
            <FontAwesomeIcon icon={faSave} className="!h-5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div>
          <PartsForm />
        </div>
        <div>
          <div className="flex justify-end">
            <div className="flex items-center gap-2">
              <div className="text-sm font-semibold">Search: </div>
              <Input />
            </div>
          </div>
          <Table
            bordered
            rowId="id"
            className="mt-3 border-[#dfe0e1]"
            columns={[
              {
                title: "ID",
                dataIndex: "plate_no",
                sorter: (a, b) => String(a.plate_no).localeCompare(b.plate_no),
              },
              {
                title: "Inv No",
                dataIndex: "customer",
                sorter: (a, b) => String(a.customer).localeCompare(b.customer),
              },
              {
                title: "Supplier",
                dataIndex: "car_view",
                sorter: (a, b) => String(a.car_view).localeCompare(b.car_view),
              },
              {
                title: "Purchased Quantity",
                dataIndex: "car_type",
                sorter: (a, b) => String(a.car_type).localeCompare(b.car_type),
              },
              {
                title: "Total Amount",
                dataIndex: "model",
                sorter: (a, b) => String(a.model).localeCompare(b.model),
              },
              {
                title: "Details",
                dataIndex: "car_make",
                render: () => (
                  <Button type="primary" size="small">
                    <ViewIcon />
                    <span>View</span>
                  </Button>
                ),
              },
            ]}
            dataSource={Array.from({ length: 5 }).map((_, index) => ({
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
              hideOnSinglePage: true,
              pageSizeOptions: [10, 25, 50, 100],
              showTotal: (total, range) =>
                `Showing ${range[0]}-${range[1]} of ${total} data`,
            }}
          />
        </div>
      </div>

      <hr />

      <div className="flex justify-end items-center gap-2">
        <Button type="primary" onClick={() => setAddItemOpen(true)}>
          Add Item
        </Button>
      </div>

      <Table
        bordered
        rowId="id"
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Item Code",
            dataIndex: "plate_no",
            sorter: (a, b) => String(a.plate_no).localeCompare(b.plate_no),
          },
          {
            title: "Item Name",
            dataIndex: "customer",
            sorter: (a, b) => String(a.customer).localeCompare(b.customer),
          },
          {
            title: "Quantity",
            dataIndex: "car_view",
            sorter: (a, b) => String(a.car_view).localeCompare(b.car_view),
          },
          {
            title: "Supplier Price",
            dataIndex: "car_type",
            sorter: (a, b) => String(a.car_type).localeCompare(b.car_type),
          },
          {
            title: "Total Amount",
            dataIndex: "model",
            sorter: (a, b) => String(a.model).localeCompare(b.model),
          },
          {
            title: "Balance",
            dataIndex: "car_make",
            sorter: (a, b) => String(a.car_make).localeCompare(b.car_make),
          },
          {
            title: "Add",
            dataIndex: "car_make",
            sorter: (a, b) => String(a.car_make).localeCompare(b.car_make),
          },
          {
            title: "Add New Spare",
            dataIndex: "car_make",
            sorter: (a, b) => String(a.car_make).localeCompare(b.car_make),
          },
        ]}
        dataSource={Array.from({ length: 1 }).map((item, index) => ({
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

      <AddSparePartsItemModal
        open={addItemOpen}
        onClose={() => setAddItemOpen(false)}
      />
    </div>
  );
}
