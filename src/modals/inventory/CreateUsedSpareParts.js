"use client";

import { useCallback, useEffect, useMemo } from "react";
import { Button, Input, Modal, Form, Select } from "antd";

import { handle422Errors } from "@/utils";
import { useCommonInsertUpdate, useSyncDbQuery } from "@/queries";

const { Item, useForm, useWatch } = Form;

export default function CreateUsedSparePartsModal({
  open,
  dataId,
  onClose,
  onRefetch,
}) {
  const [form] = useForm();
  const makeId = useWatch("car_view", form);

  const { data: modelData, isLoading: modelLoading } =
    useSyncDbQuery("CarModel");
  const { data: usedSparePartsData } = useSyncDbQuery("UsedSpareParts");
  const { data: makeData, isLoading: makeLoading } = useSyncDbQuery("CarMake");

  const {
    reset,
    mutate,
    isError,
    isPending,
    isSuccess,
    data: response,
  } = useCommonInsertUpdate("used_parts", "UsedSpareParts");

  const isEdit = !!dataId;
  const isLoading = isPending && !response?.success && !isError;

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  useEffect(() => {
    if (dataId) {
      const item = usedSparePartsData?.data?.find(({ id }) => id == dataId);
      if (item) form.setFieldsValue(item);
    }
  }, [dataId, form, usedSparePartsData]);

  useEffect(() => {
    if (isSuccess) {
      onRefetch();
      handleClose();
    }
  }, [handleClose, isSuccess, onRefetch]);

  const makeOptions = useMemo(
    () =>
      makeData?.data?.map(({ make, id }) => ({
        label: make,
        value: String(id),
      })) || [],
    [makeData],
  );

  const modelOptions = useMemo(
    () =>
      modelData?.data.map(({ model, id, make }) => ({
        label: model,
        value: String(id),
        make,
      })) || [],
    [modelData],
  );

  const filteredModelOptions = useMemo(
    () => modelOptions.filter(({ make }) => make == makeId) || [],
    [modelOptions, makeId],
  );

  return (
    <Modal
      title={!isEdit ? "Create Used Spare Parts" : "Edit Used Spare Parts"}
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
      <Form
        form={form}
        layout="vertical"
        onFinish={mutate}
        className="grid grid-cols-2 gap-x-6 gap-y-0"
      >
        <Item name="id" hidden />
        <Item
          name="item_name"
          label="Item Name"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input size="large" placeholder="Item name" />
        </Item>

        <Item
          name="sale_price"
          label="Sales Price"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input size="large" placeholder="Sales price" />
        </Item>

        <Item
          name="car_view"
          label="Car View"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Select
            showSearch
            size="large"
            options={makeOptions}
            loading={makeLoading}
            placeholder="Car View"
            filterOption={(input = "", { label = "" } = {}) =>
              label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Item>

        <Item
          name="balance"
          label="Balance"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input size="large" placeholder="Balance" />
        </Item>

        <Item
          name="car_type"
          label="Car Type"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Select
            showSearch
            size="large"
            placeholder="Car Type"
            loading={modelLoading}
            options={filteredModelOptions}
            filterOption={(input = "", { label = "" } = {}) =>
              label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Item>

        <Item
          name="min_limit"
          label="Min Limit"
          rules={[{ required: true, message: "This field is required" }]}
        >
          <Input size="large" placeholder="Min Limit" />
        </Item>
      </Form>
    </Modal>
  );
}
