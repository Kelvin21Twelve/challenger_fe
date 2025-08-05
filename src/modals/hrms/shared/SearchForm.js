import { Form, DatePicker, Button } from "antd";
import { faX } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { SearchIcon } from "@/assets/icons";

const { Item, useForm } = Form;

export function SearchForm({ onSubmit, onReset }) {
  const [form] = useForm();

  return (
    <Form form={form} layout="vertical" onFinish={onSubmit}>
      <div className="grid grid-cols-3 items-start gap-6">
        <div className="grow">
          <Item
            label="From Date"
            name="start_date"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <DatePicker size="large" className="w-full" />
          </Item>
        </div>

        <div className="grow">
          <Item
            label="To Date"
            name="end_date"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <DatePicker size="large" className="w-full" />
          </Item>
        </div>

        <div className="inline-flex gap-2 pt-8">
          <Button
            size="small"
            type="primary"
            htmlType="submit"
            className="[&_svg]:w-[20px]"
          >
            <SearchIcon />
          </Button>
          <Button
            danger
            size="small"
            type="primary"
            htmlType="button"
            onClick={() => {
              form.resetFields();
              onReset();
            }}
            className="[&_svg]:w-[20px]"
          >
            <FontAwesomeIcon icon={faX} />
          </Button>
        </div>
      </div>
    </Form>
  );
}
