"use client";

import { useEffect, useCallback } from "react";
import { Button, Modal, Form, Select, Input } from "antd";

import { useCommonInsertUpdate, useSyncDbQuery } from "@/queries";

const { Item, useForm, useWatch } = Form;

export default function CreateEditEngineType({ open, onClose, data }) {
  const isEdit = !!data;

  const [form] = useForm();
  const selectedMakeId = useWatch("make", form);

  const { data: make } = useSyncDbQuery("CarMake");
  const { data: model } = useSyncDbQuery("CarModel");

  const { isError, isPending, isSuccess, mutate } = useCommonInsertUpdate(
    "engine",
    "CarEngine",
    "_rec",
  );
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (value) => mutate(value);

  const finalModelData = model?.data?.filter(
    (item) => item.make == selectedMakeId,
  );

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
  }, [form, onClose]);

  useEffect(() => {
    if (isSuccess) {
      form.resetFields();
      handleClose();
    }
  }, [form, handleClose, isSuccess, onClose]);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  return (
    <Modal
      title={isEdit ? "Edit Engine Type" : "Create Engine Type"}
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
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item name="id" hidden />
        <Item
          name="make"
          label="Make"
          rules={[{ required: true, message: "Please enter make" }]}
        >
          <Select
            disabled={isEdit}
            showSearch
            size="large"
            loading={make?.isLoading}
            placeholder="-- Select Make --"
            options={make?.data?.map((item) => ({
              label: item.make,
              value: String(item.id),
            }))}
          />
        </Item>
        <Item
          name="model"
          label="Model"
          rules={[{ required: true, message: "Please enter model" }]}
        >
          <Select
            disabled={isEdit}
            showSearch
            size="large"
            loading={model?.isLoading}
            placeholder="-- Select Model --"
            options={finalModelData?.map((item) => ({
              label: item.model,
              value: String(item.id),
            }))}
          />
        </Item>

        <Item
          name="engine_type"
          label="Engine Type"
          rules={[{ required: true, message: "Please enter engine type" }]}
        >
          <Input size="large" placeholder="Engine Type" />
        </Item>
        <Item name="liter" label="Liter">
          <Input showSearch size="large" placeholder="Please enter liter" />
        </Item>
      </Form>
    </Modal>
  );
}
