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

import { faSave } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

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
  return (
    <div>
      <div className="flex justify-between items-center">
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
        <Table
          bordered
          className="mt-3 border-[#dfe0e1]"
          columns={[
            {
              title: "ID",
              dataIndex: "plate_no",
            },
            {
              title: "Inv No",
              dataIndex: "customer",
            },
            {
              title: "Supplier",
              dataIndex: "car_view",
            },
            {
              title: "Purchased Quantity",
              dataIndex: "car_type",
            },
            {
              title: "Total Amount",
              dataIndex: "model",
            },
            {
              title: "Details",
              dataIndex: "car_make",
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
      </div>

      <div className="border-b mb-10 border-[#0000001a]" />

      <Table
        bordered
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Item Code",
            dataIndex: "plate_no",
          },
          {
            title: "Item Name",
            dataIndex: "customer",
          },
          {
            title: "Quantity",
            dataIndex: "car_view",
          },
          {
            title: "Supplier Price",
            dataIndex: "car_type",
          },
          {
            title: "Total Amount",
            dataIndex: "model",
          },
          {
            title: "Balance",
            dataIndex: "car_make",
          },
          {
            title: "Add",
            dataIndex: "car_make",
          },
          {
            title: "Add New Spare",
            dataIndex: "car_make",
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
    </div>
  );
}
