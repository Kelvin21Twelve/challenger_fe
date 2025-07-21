"use client";

import { Button, Typography, Form, Select, Input } from "antd";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSave } from "@fortawesome/free-regular-svg-icons";
import {
  faX,
  faPlus,
  faEdit,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

const { Title } = Typography;
const { Item } = Form;

function Actions() {
  return (
    <div className="flex items-center gap-0.5">
      <Button type="primary" className="!rounded-tr-none !rounded-br-none">
        <FontAwesomeIcon icon={faPlus} className="!h-4.5" />
      </Button>

      <Button type="primary" className="!rounded-none !bg-[#28a745]">
        <FontAwesomeIcon icon={faEdit} className="!h-4" />
      </Button>

      <Button type="primary" className="!rounded-none !bg-[#ffc107]">
        <FontAwesomeIcon icon={faSave} className="!h-4.5" />
      </Button>

      <Button type="primary" className="!rounded-none !bg-[#dc3545]">
        <FontAwesomeIcon icon={faTrash} />
      </Button>

      <Button
        type="primary"
        className="!rounded-tl-none !rounded-bl-none !bg-[#6c757d]"
      >
        <FontAwesomeIcon icon={faX} />
      </Button>
    </div>
  );
}

function SearchForm() {
  return (
    <div className="pt-4">
      <Form layout="vertical">
        <div className="grid grid-cols-2 gap-8">
          <Item label="ID">
            <Select placeholder="Search ID" showSearch options={[]} />
          </Item>

          <Item label="Name">
            <Select placeholder="Search Name" showSearch options={[]} />
          </Item>
        </div>
      </Form>
    </div>
  );
}

function Sidebar() {
  return (
    <div className="flex flex-col gap-1 w-48">
      <div className="border rounded h-28 mb-4 border-[#e5e5e5]" />

      <Button
        type="primary"
        className="!bg-[#6c757d] !rounded-bl-none !rounded-br-none"
        block
      >
        Additions
      </Button>

      <Button type="primary" className="!bg-[#6c757d] !rounded-none" block>
        Deductions
      </Button>

      <Button type="primary" className="!bg-[#6c757d] !rounded-none" block>
        Vacations
      </Button>

      <Button type="primary" className="!bg-[#6c757d] !rounded-none" block>
        Excuses
      </Button>

      <Button type="primary" className="!bg-[#6c757d] !rounded-none" block>
        Absences
      </Button>

      <Button type="primary" className="!bg-[#6c757d] !rounded-none" block>
        Warnings
      </Button>

      <Button type="primary" className="!bg-[#6c757d] !rounded-none" block>
        Salary Rel
      </Button>
    </div>
  );
}

function EmployeeForm() {
  return (
    <div className="grow">
      <Form layout="vertical">
        <div className="grid grid-cols-3 gap-x-8 gap-y-0">
          <Item label="ID">
            <Input />
          </Item>
          <Item label="Name">
            <Input />
          </Item>
          <Item label="Name in Arabic">
            <Input />
          </Item>

          <Item label="Civil ID">
            <Input />
          </Item>
          <Item label="D.O.B.">
            <Input />
          </Item>
          <Item label="Job Title">
            <Select showSearch options={[]} />
          </Item>

          <Item label="Join Date">
            <Input />
          </Item>
          <Item label="Nationality">
            <Select showSearch options={[]} />
          </Item>
          <Item label="Salary">
            <Input />
          </Item>

          <Item label="Email">
            <Input />
          </Item>
          <Item label="Password">
            <Input />
          </Item>
          <Item label="Visa Type">
            <Select showSearch options={[]} />
          </Item>

          <Item label="Visa Start">
            <Input />
          </Item>
          <Item label="Visa End">
            <Input />
          </Item>
          <Item label="Pass No">
            <Input />
          </Item>

          <Item label="Pass Start">
            <Input />
          </Item>
          <Item label="Pass End">
            <Input />
          </Item>
        </div>
      </Form>
    </div>
  );
}

export default function Page() {
  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Employee Form</Title>
        <Actions />
      </div>

      <div className="border-b pb-3 border-[#e5e5e5]" />

      <SearchForm />

      <div className="border-b pb-2.5 border-[#e5e5e5]" />

      <div className="pt-6 flex gap-8">
        <EmployeeForm />
        <Sidebar />
      </div>
    </div>
  );
}
