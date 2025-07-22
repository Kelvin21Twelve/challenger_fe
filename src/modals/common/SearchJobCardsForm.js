"use client";

import { useEffect, useState } from "react";
import {
  Row,
  Col,
  Form,
  Modal,
  Input,
  Table,
  Select,
  Button,
  Checkbox,
  DatePicker,
} from "antd";

import { SearchIcon } from "@/assets/icons";
import { TrashIcon } from "@/assets/icons/actions";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function SearchJobCardsFormModal({ open, onClose }) {
  const [enableDate, setEnableDate] = useState(false);
  const [form] = useForm();

  const { isError, isPending, isSuccess, mutate } = useCreateEditMakeMutation();
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => mutate();

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    form.setFieldsValue();
  }, [form]);

  return (
    <Modal
      title="Search Job Cards Form"
      onCancel={handleClose}
      open={open}
      width={{
        lg: "70%",
      }}
      footer={null}
    >
      <Form form={form} labelCol={{ span: 6 }} onFinish={handleFinish}>
        <Row gutter={[24, 8]} align="middle">
          <Col span={12}>
            <Item name="date" label="Customer Name">
              <Select placeholder="Select Customer" showSearch options={[]} />
            </Item>

            <Item name="cab_no" label="Job Card No">
              <Input placeholder="Job Card No" />
            </Item>

            <Item name="plate_no" label="Plate No">
              <Input placeholder="Plate No" />
            </Item>

            <Item
              name="from_date"
              label={
                <div className="flex gap-2">
                  <Checkbox onClick={() => setEnableDate((prev) => !prev)} />
                  <div>From Date</div>
                </div>
              }
            >
              <DatePicker
                className="w-full"
                disabled={!enableDate}
                placeholder="From Date"
              />
            </Item>
          </Col>

          <Col span={12}>
            <Item name="make" label="Car Make">
              <Select placeholder="Select Make" showSearch options={[]} />
            </Item>

            <Item name="model" label="Car Model">
              <Select placeholder="Select Model" showSearch options={[]} />
            </Item>

            <Item name="car_type" label="Car Type">
              <Select placeholder="Select Type" showSearch options={[]} />
            </Item>

            <Item name="to_date" label="To Date">
              <DatePicker
                className="w-full"
                placeholder="To Date"
                disabled={!enableDate}
              />
            </Item>
          </Col>
        </Row>
      </Form>

      <div className="flex justify-end">
        <Button type="primary" size="small">
          <SearchIcon />
          <span>Search</span>
        </Button>
      </div>

      <hr />

      <div className="max-w-full overflow-x-auto">
        <Table
          bordered
          className="mt-3 border-[#dfe0e1]"
          columns={[
            {
              title: "Action",
              dataIndex: "action",
            },
            {
              title: "Job Card",
              dataIndex: "job_card",
            },
            {
              title: "Customer Name",
              dataIndex: "customer_name",
            },
            {
              title: "Agency",
              dataIndex: "agency",
            },
            {
              title: "View",
              dataIndex: "view",
            },
            {
              title: "Type",
              dataIndex: "type",
            },
            {
              title: "Model",
              dataIndex: "model",
            },
            {
              title: "Color",
              dataIndex: "color",
            },
            {
              title: "Plate No",
              dataIndex: "plate_no",
            },
            {
              title: "Phone",
              dataIndex: "phone",
            },
            {
              title: "Entry",
              dataIndex: "entry",
            },
            {
              title: "Remaining Balance",
              dataIndex: "remaining_balance",
            },
            {
              title: "Status",
              dataIndex: "status",
            },
          ]}
          dataSource={Array.from({ length: 5 }).map((_, index) => ({
            id: index,
            model: "2015",
            customer: "210",
            car_make: "2015",
            plate_no: "1020",
            car_color: "Blue",
            engine_type: "V8",
            car_view: "demo car",
            car_type: "demo model",
          }))}
          pagination={{ hideOnSinglePage: true }}
        />
      </div>
    </Modal>
  );
}
