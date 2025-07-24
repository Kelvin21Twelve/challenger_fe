import { Input, Form } from "antd";

import FiledSet from "@/components/FiledSet";

const { Item } = Form;

export default function ActionContainer({ data }) {
  const { delivery_date, approved, returned, warranty } = data;

  return (
    <FiledSet>
      <div>
        <Form layout="vertical">
          <div className="grid grid-cols-2 gap-y-0 gap-x-6">
            <Item label="Approved">
              <Input disabled value={approved} />
            </Item>

            <Item label="Warranty">
              <Input disabled value={warranty} />
            </Item>

            <Item label="Returned">
              <Input disabled value={returned} />
            </Item>

            <Item label="Delivery Date">
              <Input disabled value={delivery_date} />
            </Item>
          </div>
        </Form>
      </div>
    </FiledSet>
  );
}
