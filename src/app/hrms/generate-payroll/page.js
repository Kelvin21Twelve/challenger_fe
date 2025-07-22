"use client";

import { Button, Typography, Form, Select } from "antd";

const { Title } = Typography;

export default function Page() {
  return (
    <div>
      <Title level={2}>Manage Payroll</Title>
      <hr />
      <Form layout="vertical">
        <div className="flex gap-4">
          <Form.Item label="Year">
            <Select showSearch options={[]} placeholder="Select Year" />
          </Form.Item>

          <Form.Item label="Month">
            <Select showSearch options={[]} placeholder="Select Year" />
          </Form.Item>

          <div className="pt-7">
            <Button type="primary">Generate</Button>
          </div>
        </div>
      </Form>
    </div>
  );
}
