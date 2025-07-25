"use client";

import { useState } from "react";
import { Button, Typography, Table, Input, Form, DatePicker } from "antd";

import { SearchIcon } from "@/assets/icons";
import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { useSyncDbQuery } from "@/queries/useSyncDbQuery";

import CreateHolidaysModal from "@/modals/hrms/CreateHolidays";

const { Title } = Typography;

export default function Page() {
  const { data, isLoading } = useSyncDbQuery("Holyday");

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
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Start Date",
            dataIndex: "start_date",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "End Date",
            dataIndex: "end_date",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Resume Date",
            dataIndex: "resume_date",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Description",
            dataIndex: "description",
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
        dataSource={data?.data || []}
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
