"use client";

import { useEffect, useState } from "react";
import { Button, Typography, Form, Select } from "antd";

import { useSearchPayroll } from "@/queries";

const { Title } = Typography;
const { Item } = Form;

export default function Page() {
  const { mutate, isPending, isSuccess, isError } = useSearchPayroll();
  const isLoading = isPending && !isSuccess && !isError;

  const [yearOptions, setYearOptions] = useState([]);

  useEffect(() => {
    const currentYear = new Date().getFullYear();
    const startYear = currentYear - 8;
    const endYear = currentYear + 8;

    const options = [];
    for (let i = startYear; i <= endYear; i++)
      options.push({ label: i, value: i });

    setYearOptions(options);
  }, []);

  return (
    <div>
      <Title level={2}>Manage Payroll</Title>
      <hr />
      <Form layout="vertical" onFinish={mutate}>
        <div className="flex gap-4">
          <Item
            name="year"
            label="Year"
            rules={[{ required: true, message: "This field is required!" }]}
          >
            <Select
              showSearch
              className="min-w-40"
              options={yearOptions}
              placeholder="Select Year"
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Item>

          <Item
            name="month"
            label="Month"
            rules={[{ required: true, message: "This field is required!" }]}
          >
            <Select
              showSearch
              className="min-w-40"
              options={Array.from({ length: 12 }, (_, i) => ({
                label: i + 1,
                value: i + 1,
              }))}
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
              placeholder="Select Year"
            />
          </Item>

          <div className="pt-7">
            <Button
              size="small"
              type="primary"
              htmlType="submit"
              loading={isLoading}
              disabled={isLoading}
            >
              Generate
            </Button>
          </div>
        </div>
      </Form>
    </div>
  );
}
