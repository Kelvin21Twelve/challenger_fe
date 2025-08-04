"use client";

import { useEffect } from "react";
import {
  Button,
  Input,
  Modal,
  Form,
  Table,
  DatePicker,
  TimePicker,
} from "antd";

import { SearchIcon } from "@/assets/icons";
import { ViewIcon } from "@/assets/icons/actions";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSave } from "@fortawesome/free-regular-svg-icons";
import {
  faX,
  faPlus,
  faEdit,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

const { Item, useForm } = Form;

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

      <Button
        type="primary"
        className="!rounded-tl-none !rounded-bl-none !bg-[#6c757d]"
      >
        <FontAwesomeIcon icon={faX} />
      </Button>
    </div>
  );
}

export default function VacationFormModal({ open, onClose, data }) {
  const [form] = useForm();

  const handleFinish = () => mutate();

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  return (
    <Modal
      title={
        <div className="grid gap-6 grid-cols-2">
          <div className="text-3xl">Excuses Form</div>
          <Actions />
        </div>
      }
      open={open}
      footer={null}
      width={{ lg: "80%" }}
      onCancel={handleClose}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        className="grid grid-cols-2 gap-x-8"
      >
        <Item
          name="agency"
          label="Date"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <DatePicker placeholder="Agency" className="w-full" />
        </Item>

        <Item
          name="agency"
          label="Start Time"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <TimePicker placeholder="Agency" className="w-full" />
        </Item>

        <Item
          name="agency"
          label="End Time"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <TimePicker placeholder="Agency" className="w-full" />
        </Item>

        <Item
          name="agency"
          label="Description"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <Input.TextArea placeholder="Agency" />
        </Item>
      </Form>

      <hr />

      <Form layout="vertical" onFinish={handleFinish} className="flex gap-x-6">
        <Item
          name="agency"
          label="From Date"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <DatePicker placeholder="Agency" className="w-full" />
        </Item>

        <Item
          name="agency"
          label="To Date"
          rules={[{ required: true, message: "Please enter agency" }]}
        >
          <DatePicker placeholder="Agency" className="w-full" />
        </Item>

        <div className="pt-7 flex items-start gap-2">
          <Button
            size="small"
            type="primary"
            className="!bg-[#dc3545] [&_svg]:w-[20px]"
          >
            <FontAwesomeIcon icon={faX} />
          </Button>

          <Button type="primary" size="small" className="[&_svg]:w-[20px]">
            <SearchIcon />
          </Button>
        </div>
      </Form>

      <hr />

      <Table
        bordered
        rowId="id"
        className="border-[#dfe0e1]"
        columns={[
          {
            title: "Id",
            dataIndex: "id",
            key: "customer_name",
          },
          {
            key: "description",
            title: "Description",
            dataIndex: "description",
          },
          {
            key: "date",
            title: "Date",
            dataIndex: "date",
          },
          {
            key: "amount",
            title: "Amount",
            dataIndex: "amount",
          },
          {
            key: "action",
            title: "Action",
            dataIndex: "action",
            render: () => (
              <div className="flex gap-2">
                <Button
                  size="small"
                  type="primary"
                  className="[&_svg]:w-[20px]"
                >
                  <ViewIcon />
                </Button>
                <Button
                  size="small"
                  type="primary"
                  className="!bg-[#dc3545] [&_svg]:w-[20px]"
                >
                  <FontAwesomeIcon icon={faTrash} />
                </Button>
              </div>
            ),
          },
        ]}
        dataSource={Array.from({ length: 5 }).map((item, index) => ({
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
    </Modal>
  );
}
