"use client";

import { useEffect } from "react";
import { Button, Select, Modal, Form, Input, Radio } from "antd";
import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

export default function CreateCustomer({
  open,
  data,
  onClose,
  isReadOnly = false,
}) {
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
      title={
        isEdit
          ? isReadOnly
            ? "View Customer"
            : "Edit Customer"
          : "Create Customer"
      }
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
        <div className="grid grid-cols-2 gap-x-8 gap-y-0">
          <div className="flex flex-col">
            <Item name="name" label="Customer Name" required>
              <Input placeholder="Customer Name" disabled={isReadOnly} />
            </Item>

            <Item name="name" label="Civil ID" required>
              <Input placeholder="Civil ID" disabled={isReadOnly} />
            </Item>

            <Item name="name" label="Nationality" required>
              <Select
                showSearch
                options={[]}
                placeholder="Nationality"
                disabled={isReadOnly}
              />
            </Item>

            <Item name="name" label="Mobile 1" required>
              <Input placeholder="Mobile 1" disabled={isReadOnly} />
            </Item>

            <Item name="name" label="Mobile 2" required>
              <Input placeholder="Mobile 2" disabled={isReadOnly} />
            </Item>

            <Item name="name" label="Mobile 3" required>
              <Input placeholder="Mobile 3" disabled={isReadOnly} />
            </Item>
          </div>

          <div className="flex flex-col">
            <Item name="name" label="Is Company" required>
              <Radio.Group disabled={isReadOnly}>
                <Radio value={1}>Yes</Radio>
                <Radio value={2}>No</Radio>
              </Radio.Group>
            </Item>

            <Item name="name" label="Fax" required>
              <Input placeholder="Fax" disabled={isReadOnly} />
            </Item>

            <Item name="name" label="Notes" required>
              <Input.TextArea placeholder="Notes" disabled={isReadOnly} />
            </Item>

            <Item name="name" label="Address" required>
              <Input.TextArea placeholder="Address" disabled={isReadOnly} />
            </Item>
          </div>
        </div>
      </Form>
    </Modal>
  );
}
