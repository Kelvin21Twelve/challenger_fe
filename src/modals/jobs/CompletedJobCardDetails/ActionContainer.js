import { Input, Form } from "antd";

import FiledSet from "@/components/FiledSet";

const { Item } = Form;

export default function ActionContainer() {
  return (
    <FiledSet>
      <div>
        <Form layout="vertical">
          <div className="grid grid-cols-2 gap-y-0 gap-x-6">
            <Item label="Approved">
              <Input />
            </Item>

            <Item label="Warranty">
              <Input />
            </Item>

            <Item label="Returned">
              <Input />
            </Item>

            <Item label="Delivery Date">
              <Input />
            </Item>
          </div>
        </Form>
      </div>
    </FiledSet>
  );
}
