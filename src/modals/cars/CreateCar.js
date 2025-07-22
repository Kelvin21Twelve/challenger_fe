"use client";

import { useEffect } from "react";
import { Button, Select, Modal, Form, Input } from "antd";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateCar({ open, onClose, data, isReadOnly = false }) {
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
      title={isEdit ? (isReadOnly ? "View Car" : "Edit Car") : "Create Car"}
      onCancel={handleClose}
      open={open}
      width={{
        xl: "80%",
      }}
      footer={[
        !isReadOnly ? (
          <Button
            key="submit"
            type="primary"
            htmlType="button"
            disabled={isLoading}
            onClick={() => form.submit()}
          >
            {isLoading ? "Submitting" : "Submit"}
          </Button>
        ) : null,
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <div className="grid grid-cols-3 gap-x-8 gap-y-0">
          <div className="flex flex-col">
            <Item
              name="make"
              label="Vehicle Make"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <div className="flex items-center gap-2">
                <Select
                  showSearch
                  options={[]}
                  disabled={isReadOnly}
                  placeholder="Vehicle Make"
                />
                <Button type="primary" disabled={isReadOnly}>
                  <FontAwesomeIcon icon={faPlus} />
                </Button>
              </div>
            </Item>

            <Item
              name="model"
              label="Vehicle Model"
              rules={[{ required: true, message: "Please enter model" }]}
            >
              <div className="flex items-center gap-2">
                <Select
                  showSearch
                  options={[]}
                  className="grow"
                  disabled={isReadOnly}
                  placeholder="Vehicle Model"
                />
                <Button type="primary" disabled={isReadOnly}>
                  <FontAwesomeIcon icon={faPlus} />
                </Button>
              </div>
            </Item>

            <Item
              name="vehicle_year"
              label="Vehicle Year"
              rules={[{ required: true, message: "Please enter year" }]}
            >
              <Select
                showSearch
                options={[]}
                disabled={isReadOnly}
                placeholder="Vehicle Year"
              />
            </Item>

            <Item
              name="vehicle_engine_type"
              label="Vehicle Engine Type"
              rules={[{ required: true, message: "Please enter engine type" }]}
            >
              <div className="flex items-center gap-2">
                <Select
                  showSearch
                  options={[]}
                  className="grow"
                  disabled={isReadOnly}
                  placeholder="Vehicle Engine Type"
                />
                <Button type="primary" disabled={isReadOnly}>
                  <FontAwesomeIcon icon={faPlus} />
                </Button>
              </div>
            </Item>

            <Item
              name="vehicle_agency"
              label="Vehicle Agency"
              rules={[{ required: true, message: "Please enter agency" }]}
            >
              <div className="flex items-center gap-2">
                <Select
                  showSearch
                  options={[]}
                  className="grow"
                  disabled={isReadOnly}
                  placeholder="Vehicle Agency"
                />
                <Button type="primary" disabled={isReadOnly}>
                  <FontAwesomeIcon icon={faPlus} />
                </Button>
              </div>
            </Item>
          </div>

          <div className="flex flex-col">
            <Item
              name="make"
              label="Vehicle Color"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <div className="flex items-center gap-2">
                <Select
                  showSearch
                  options={[]}
                  disabled={isReadOnly}
                  placeholder="Vehicle Make"
                />
                <Button type="primary" disabled={isReadOnly}>
                  <FontAwesomeIcon icon={faPlus} />
                </Button>
              </div>
            </Item>

            <Item
              name="make"
              label="Plate No"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Input disabled={isReadOnly} />
            </Item>

            <Item
              name="make"
              label="Customer"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Select
                showSearch
                options={[]}
                disabled={isReadOnly}
                placeholder="Vehicle Make"
              />
            </Item>

            <Item
              name="make"
              label="Chasis No"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Input disabled={isReadOnly} />
            </Item>

            <Item
              name="make"
              label="Driver Name"
              rules={[{ required: true, message: "Please enter make" }]}
            >
              <Input disabled={isReadOnly} />
            </Item>
          </div>

          <div className="flex flex-col">
            <Item name="make" label="Driver Mobile">
              <Input disabled={isReadOnly} />
            </Item>

            <Item name="make" label="Note">
              <Input.TextArea disabled={isReadOnly} />
            </Item>
          </div>
        </div>
      </Form>
    </Modal>
  );
}
