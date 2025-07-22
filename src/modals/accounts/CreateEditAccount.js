"use client";

import { useEffect } from "react";
import { Button, Select, Modal, Form, Input, Checkbox } from "antd";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateCar({ open, onClose, data }) {
  const [form] = useForm();
  const { isError, isPending, isSuccess, mutate } = useCreateEditMakeMutation();
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => {
    mutate();
  };

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  const isEdit = !!data;

  return (
    <Modal
      title={!isEdit ? "Create Account" : "Edit Account"}
      onCancel={handleClose}
      open={open}
      footer={[
        <Button
          key="submit"
          type="primary"
          htmlType="button"
          disabled={isLoading}
          onClick={() => form.submit()}
        >
          {isLoading ? "Submitting" : "Submit"}
        </Button>,
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <div className="grid grid-cols-2 gap-x-8 gap-y-0">
          <div className="flex flex-col">
            <Item
              name="make"
              label="Account Name"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Input placeholder="Vehicle Make" />
            </Item>

            <Item
              name="model"
              label="Account Name Arabic"
              rules={[{ required: true, message: "Please enter model" }]}
            >
              <Input placeholder="Vehicle Make" />
            </Item>

            <Item
              name="vehicle_year"
              label="Account Code"
              rules={[{ required: true, message: "Please enter year" }]}
            >
              <Input placeholder="Vehicle Make" />
            </Item>

            <Item
              label="Super Account"
              name="vehicle_engine_type"
              rules={[{ required: true, message: "Please enter engine type" }]}
            >
              <Select
                showSearch
                options={[]}
                className="grow"
                placeholder="Vehicle Engine Type"
              />
            </Item>
          </div>

          <div className="flex flex-col">
            <Item
              name="make"
              label="Opening Balance"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Input placeholder="Vehicle Make" />
            </Item>

            <Item
              name="make"
              label="Balance"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Input />
            </Item>

            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2">
                <Checkbox />
                <span className="font-semibold">
                  Print in sheet balance reports
                </span>
              </div>

              <div className="inline-flex items-center gap-2">
                <Checkbox />
                <span className="font-semibold">Cash Account</span>
              </div>

              <div className="inline-flex items-center gap-2">
                <Checkbox />
                <span className="font-semibold">Bank Account</span>
              </div>
            </div>
          </div>
        </div>
      </Form>
    </Modal>
  );
}
