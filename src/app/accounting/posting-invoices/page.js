"use client";

import {
  Table,
  Form,
  Button,
  Select,
  Checkbox,
  Typography,
  DatePicker,
} from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";
import { SearchIcon } from "@/assets/icons";

const { Title } = Typography;

export default function Page() {
  return (
    <div>
      <Title level={2}>Posting Invoices Form</Title>

      <div className="pt-3">
        <Form layout="vertical">
          <div className="flex items-start gap-5">
            <Form.Item label="From Date">
              <DatePicker />
            </Form.Item>

            <Form.Item label="To Date">
              <DatePicker />
            </Form.Item>

            <Form.Item label="Type">
              <Select
                placeholder="-- Select Type --"
                showSearch
                options={[
                  {
                    label: "All",
                    value: "all",
                  },
                  {
                    label: "Job Cards",
                    value: "job_cards",
                  },
                  {
                    label: "Purchase",
                    value: "purchase",
                  },
                  {
                    label: "Sales",
                    value: "sales",
                  },
                ]}
              />
            </Form.Item>

            <div className="pt-8">
              <Checkbox />
              <span className="font-semibold ml-2">Select All</span>
            </div>

            <div className="pt-7">
              <Button type="primary" size="small">
                <SearchIcon />
              </Button>
            </div>
          </div>
        </Form>
      </div>

      <Table
        bordered
        className="border-[#dfe0e1]"
        columns={[
          {
            key: "note",
            title: "Inv No",
            dataIndex: "note",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "date",
            title: "Date",
            dataIndex: "date",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Type",
            key: "username",
            dataIndex: "username",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "username",
            title: "Amount",
            dataIndex: "username",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "username",
            title: "Post",
            dataIndex: "username",
            sorter: (a, b) => a.age - b.age,
          },
        ]}
        dataSource={Array.from({ length: 100 }).map((item, index) => ({
          id: index,
          username: "Admin",
          date: "2025-02-17",
          note: "notes",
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
