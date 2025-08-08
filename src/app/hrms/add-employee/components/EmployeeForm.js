import { Form, Select, Input, DatePicker } from "antd";

import { useSyncDbQuery } from "@/queries";

const { Item } = Form;

export function EmployeeForm({ form, isFormLock, onSubmit }) {
  const { data: visaTypes, isLoading: visaTypesLoading } =
    useSyncDbQuery("VisaType");

  const { data: nationality, isLoading: nationalityLoading } =
    useSyncDbQuery("Nationality");

  const { data: jobTitles, isLoading: jobTitleLoading } =
    useSyncDbQuery("JobTitle");

  return (
    <div className="grow">
      <Form
        form={form}
        layout="vertical"
        onFinish={onSubmit}
        disabled={isFormLock}
      >
        <div className="grid grid-cols-3 gap-x-8 gap-y-0">
          <Item name="id" hidden />
          <Item
            label="ID"
            name="unique_code"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input placeholder="ID" />
          </Item>
          <Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input placeholder="Name" />
          </Item>
          <Item
            label="Name in Arabic"
            name="name_in_arabic"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input placeholder="Name in Arabic" />
          </Item>
          <Item
            label="Civil ID"
            name="civil_id"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input placeholder="Civil ID" />
          </Item>
          <Item
            label="D.O.B."
            name="dob"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <DatePicker className="w-full" placeholder="D.O.B." />
          </Item>
          <Item
            label="Job Title"
            name="job_title"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Select
              showSearch
              placeholder="Job Title"
              loading={jobTitleLoading}
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
              options={jobTitles?.data?.map((item) => ({
                value: item.id,
                label: item.job_title,
              }))}
            />
          </Item>
          <Item
            label="Join Date"
            name="join_date"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <DatePicker className="w-full" placeholder="Join Date" />
          </Item>
          <Item
            label="Nationality"
            name="nationality"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Select
              showSearch
              placeholder="Nationality"
              loading={nationalityLoading}
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
              options={nationality?.data?.map((item) => ({
                label: item.nationality,
                value: item.id,
              }))}
            />
          </Item>
          <Item
            label="Salary"
            name="salary"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input placeholder="Salary" />
          </Item>
          <Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input placeholder="Email" />
          </Item>

          <Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input placeholder="Password" type="password" />
          </Item>

          <Item
            label="Visa Type"
            name="visa_type"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Select
              showSearch
              placeholder="Visa Type"
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
              options={visaTypes?.data?.map((item) => ({
                label: item.visa_type,
                value: item.id,
              }))}
              loading={visaTypesLoading}
            />
          </Item>

          <Item
            label="Visa Start"
            name="visa_start"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <DatePicker className="w-full" placeholder="Visa Start" />
          </Item>
          <Item
            label="Visa End"
            name="visa_end"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <DatePicker className="w-full" placeholder="Visa End" />
          </Item>
          <Item
            label="Pass No"
            name="pass_no"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input placeholder="Pass No" />
          </Item>
          <Item
            label="Pass Start"
            name="pass_start"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <DatePicker className="w-full" placeholder="Pass Start" />
          </Item>
          <Item
            name="pass_end"
            label="Pass End"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <DatePicker className="w-full" placeholder="Pass End" />
          </Item>
        </div>
      </Form>
    </div>
  );
}
