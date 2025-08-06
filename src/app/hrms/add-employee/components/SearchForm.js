import { Form, Select } from "antd";

const { Item } = Form;

export function SearchForm({ employees, employeeLoading, form }) {
  return (
    <div className="pt-4">
      <Form layout="vertical" form={form}>
        <div className="grid grid-cols-2 gap-8">
          <Item name="selectedEmployee" label="ID">
            <Select
              showSearch
              loading={employeeLoading}
              placeholder="Search ID"
              options={employees.map((item) => ({
                value: item.id,
                label: item.unique_code,
              }))}
            />
          </Item>

          <Item name="selectedEmployee" label="Name">
            <Select
              showSearch
              loading={employeeLoading}
              placeholder="Search Name"
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
              options={employees.map((item) => ({
                value: item.id,
                label: item.name,
              }))}
            />
          </Item>
        </div>
      </Form>
    </div>
  );
}
