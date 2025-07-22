"use client";

import { useState } from "react";
import { Button, Typography, Table, Input, Form, DatePicker } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { SearchIcon } from "@/assets/icons";

import CreateHolidaysModal from "@/modals/hrms/CreateHolidays";

const { Title } = Typography;

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Holiday</Title>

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

      <div>
        <Form layout="vertical">
          <div className="flex gap-4">
            <Form.Item label="From Date">
              <DatePicker />
            </Form.Item>

            <Form.Item label="To Date">
              <DatePicker />
            </Form.Item>

            <div className="pt-7">
              <Button type="primary">
                <span className="[&_svg]:w-5">
                  <SearchIcon />
                </span>
                <span>Search</span>
              </Button>
            </div>
          </div>
        </Form>
      </div>

      <Table
        bordered
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Start Date",
            dataIndex: "plate_no",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "End Date",
            dataIndex: "customer",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Resume Date",
            dataIndex: "customer",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Description",
            dataIndex: "customer",
            sorter: (a, b) => a.age - b.age,
          },
          {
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

      <CreateHolidaysModal open={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
