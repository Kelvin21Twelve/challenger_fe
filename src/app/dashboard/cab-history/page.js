"use client";

import { Button, Typography, Table, Input, Select } from "antd";

import { ViewIcon } from "@/assets/icons/actions";

const { Title } = Typography;

export default function Page() {
  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Cab History</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input />
          </div>

          <div className="inline-flex gap-2 py-2">
            <div className="whitespace-nowrap">Cab Number:</div>
            <div className="min-w-[100px]">
              <Select
                showSearch
                defaultValue="all"
                className="w-full"
                options={[
                  {
                    label: "All",
                    value: "all",
                  },
                  ...Array.from({ length: 200 }).map((item, index) => ({
                    label: index + 1,
                    value: index + 1,
                  })),
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end"></div>

      <Table
        bordered
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Job Id",
            key: "customer_name",
            dataIndex: "customer_name",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "civil_id",
            title: "Job No",
            dataIndex: "civil_id",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "mobile",
            title: "Cab No",
            dataIndex: "mobile",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "is_company",
            title: "Customer Name",
            dataIndex: "is_company",
            render: (is_company) => (is_company ? "Yes" : "No"),
            sorter: (a, b) => a.age - b.age,
          },

          {
            key: "is_company",
            title: "Customer Phone",
            dataIndex: "is_company",
            render: (is_company) => (is_company ? "Yes" : "No"),
            sorter: (a, b) => a.age - b.age,
          },

          {
            key: "is_company",
            title: "Total Payments",
            dataIndex: "is_company",
            render: (is_company) => (is_company ? "Yes" : "No"),
            sorter: (a, b) => a.age - b.age,
          },

          {
            key: "is_company",
            title: "Status",
            dataIndex: "is_company",
            render: (is_company) => (is_company ? "Yes" : "No"),
            sorter: (a, b) => a.age - b.age,
          },

          {
            key: "is_company",
            title: "Created Date",
            dataIndex: "is_company",
            render: (is_company) => (is_company ? "Yes" : "No"),
            sorter: (a, b) => a.age - b.age,
          },

          {
            key: "is_company",
            title: "Delivery Date",
            dataIndex: "is_company",
            render: (is_company) => (is_company ? "Yes" : "No"),
            sorter: (a, b) => a.age - b.age,
          },

          {
            key: "edit",
            title: "View",
            dataIndex: "edit",
            render: () => (
              <Button type="primary">
                <ViewIcon />
                <div>View</div>
              </Button>
            ),
          },
        ]}
        dataSource={Array.from({ length: 100 }).map((item, index) => ({
          customer_name: "customer_name" + index,
          civil_id: "civil_id" + index,
          mobile: "mobile" + index,
          is_company: false,
          id: index,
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
