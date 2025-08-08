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
  const makeValue = useWatch("car_view", form);
  const modelValue = useWatch("car_type", form);

  const { data: makeData, isLoading: makeLoading } = useSyncDbQuery("CarMake");
  const { data: modelData, isLoading: modelLoading } =
    useSyncDbQuery("CarModel");
  const { data: usedSparePartsData } = useSyncDbQuery("UsedSpareParts");

  const data = useMemo(
    () => usedSparePartsData?.data?.find(({ id }) => id == dataId) || {},
    [dataId, usedSparePartsData],
  );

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
    if (dataId && data) form.setFieldsValue(data);
  }, [data, dataId, form]);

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
    () => modelOptions.filter(({ make }) => make == makeValue) || [],
    [modelOptions, makeValue],
  );

  useEffect(() => {
    const condition = makeValue && modelValue && modelData?.data;
    if (!condition) return;

    if (!filteredModelOptions?.some((item) => item.value == modelValue))
      form.setFieldValue("car_type");
  }, [filteredModelOptions, form, makeValue, modelData, modelValue]);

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
        <div>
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
            name="item_name"
            label="Item Name"
            rules={[
              { required: true, message: "This field is required" },
              {
                message: "Item name is already exists",
                validator: (_, value) => {
                  const fieldValue = String(value).trim().toLowerCase();
                  const isExist = usedSparePartsData?.data
                    ?.filter(
                      (item) =>
                        item.car_view == makeValue &&
                        item.car_type == modelValue,
                    )
                    ?.some(
                      (item) =>
                        String(item?.item_name)
                          .toLowerCase()
                          .localeCompare?.(fieldValue) === 0,
                    );

                  let flag = true;
                  if (isEdit && data?.item_name) {
                    const condition =
                      String(data?.item_name)
                        .toLowerCase()
                        .localeCompare(fieldValue) === 0;

                    if (condition) flag = false;
                  }

                  return isExist && flag
                    ? Promise.reject(new Error())
                    : Promise.resolve();
                },
              },
            ]}
          >
            <Input size="large" placeholder="Item name" />
          </Item>
        </div>
        <div>
          <Item name="id" hidden />

          <Item
            name="sale_price"
            label="Sales Price"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input size="large" placeholder="Sales price" />
          </Item>

          <Item
            name="balance"
            label="Balance"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input size="large" placeholder="Balance" />
          </Item>

          <Item
            name="min_limit"
            label="Min Limit"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input size="large" placeholder="Min Limit" />
          </Item>
        </div>
      </Form>
    </Modal>
  );
}
