import { Checkbox, Input, Form, DatePicker, Select } from "antd";

import FiledSet from "@/components/FiledSet";

const { Item } = Form;

function CheckboxItem({ label }) {
  return (
    <div>
      <Checkbox />
      <span className="font-medium ml-2 text-sm">{label}</span>
    </div>
  );
}

export default function ActionContainer() {
  return (
    <FiledSet>
      <div>
        <div className="flex gap-6 mb-3">
          <CheckboxItem label="Approved" />
          <CheckboxItem label="Returned" />
        </div>

        <Form layout="vertical">
          <div className="grid grid-cols-2 gap-y-2 gap-x-6">
            <div>
              <CheckboxItem label="Warranty" />
              <div className="mt-2">
                <Input />
              </div>
            </div>

            <div>
              <Item label="Delivery Date" className="!mb-0">
                <DatePicker className="w-full" />
              </Item>
            </div>

            <div>
              <Item label="Notes" className="!mb-0">
                <Input />
              </Item>
            </div>

            <div>
              <Item label="Requested Parts" className="!mb-0">
                <Input />
              </Item>
            </div>

            <div>
              <Item label="Status" className="!mb-0">
                <Select showSearch options={[]} />
              </Item>
            </div>
          </div>
        </Form>
      </div>
    </FiledSet>
  );
}
