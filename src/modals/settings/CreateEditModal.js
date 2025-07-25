"use client";

import { useEffect, useContext } from "react";
import { Button, Modal, Form, Select, Input } from "antd";

import { useCommonInsertUpdate } from "@/queries";

import { DataTableContext } from "@/contexts/DataTableContext";

const { Item, useForm } = Form;

export default function CreateEditModal({ open, onClose, data }) {
  const [form] = useForm();
  const { data: makeData } = useContext(DataTableContext)?.make || {};

  const isEdit = !!data;

  const { isError, isPending, isSuccess, mutate } = useCommonInsertUpdate(
    "model",
    "CarModel",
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

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    handleClose();
  }, [isSuccess]);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  useEffect(() => {
    if (isEdit) {
      form.setFieldValue(makeData);
    } else {
      form.setFieldValue(null);
    }
  }, [isEdit]);

  return (
    <Modal
      title={isEdit ? "Edit Modal" : "Create Modal"}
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
          name="make"
          label="Make"
          rules={[{ required: true, message: "Please enter make" }]}
        >
          <Select
            showSearch
            size="large"
            placeholder="-- Select Car Make --"
            options={
              makeData?.map((item) => ({
                label: item.make,
                value: String(item.id),
              })) || []
            }
          />
        </Item>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Item name="from_model_year" label="From Year">
            <Input size="large" placeholder="From Year" />
          </Item>
          <Item name="to_model_year" label="To  Year">
            <Input size="large" placeholder="To Year" />
          </Item>
        </div>
        <Item
          name="model"
          label="Model"
          rules={[{ required: true, message: "Please enter model" }]}
        >
          <Input showSearch size="large" placeholder="Please enter model" />
        </Item>
      </Form>
    </Modal>
  );
}
