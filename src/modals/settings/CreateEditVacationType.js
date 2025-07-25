"use client";

import { use, useEffect } from "react";
import { Button, Modal, Form, Select, Input } from "antd";

import { useCommonInsertUpdate } from "@/queries";
import TextArea from "antd/es/input/TextArea";

const { Item, useForm } = Form;

export default function CreateEditVacationType({ open, onClose, data }) {
  const [form] = useForm();

  const { isError, isPending, isSuccess, mutate } = useCommonInsertUpdate(
    "vac_type",
    "VacationType",
  );

  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (value) => {
    if (isEdit) {
      const payload = {
        id: data.id,
        ...value,
      };
      mutate(payload);
    } else {
      mutate(value);
    }
  };

  useEffect(() => {
    if (isSuccess) {
      form.resetFields();
      onClose();
    }
  }, [isSuccess]);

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
      title={isEdit ? "Edit Vacation Type" : "Create Vacation Type"}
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
        <Item
          name="name"
          label="Name"
          rules={[{ required: true, message: "Please enter name" }]}
        >
          <Input size="large" placeholder="Name" />
        </Item>
        <Item
          name="vac_limit"
          label="Limit"
          rules={[{ required: true, message: "Please enter limit" }]}
        >
          <Input size="large" placeholder="Limit" />
        </Item>
        <Item
          name="is_payable"
          label="Is Payable"
          rules={[{ required: true, message: "Please select is payable" }]}
        >
          <Select
            showSearch
            size="large"
            placeholder="-- Select Is Payable --"
            options={[
              { label: "Yes", value: true },
              { label: "No", value: false },
            ]}
          />
        </Item>
        <Item name="description" label="Description">
          <TextArea rows={2} size="large" placeholder="Description(Optional)" />
        </Item>
      </Form>
    </Modal>
  );
}
