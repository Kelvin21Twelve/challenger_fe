"use client";

import { useCallback, useEffect, useState } from "react";
import { Button, Input, Modal, Form, Select } from "antd";

import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { handle422Errors } from "@/utils";
import { useCommonInsertUpdate, useSyncDbQuery } from "@/queries";

import CreateEditBrandModal from "@/modals/settings/CreateEditBrand";
import CreateEditSupplierModal from "@/modals/settings/CreateEditSupplier";

const { Item, useForm } = Form;

export default function CreateNewSparePartsModal({ open, onClose, data }) {
  const [form] = useForm();
  const [isBrandModalOpen, setIsBrandModalOpen] = useState(false);
  const [isSupplierModalOpen, setIsSupplierModalOpen] = useState(false);

  const { data: brandData } = useSyncDbQuery("Brand");
  const { data: supplierData } = useSyncDbQuery("Supplier");
  const { data: newSparePartsData } = useSyncDbQuery("NewSpareParts");
  const {
    data: response,
    isPending,
    isSuccess,
    isError,
    mutate,
    reset,
  } = useCommonInsertUpdate("new_parts", "NewSpareParts");

  const isEdit = !!data;
  const isLoading = isPending && !isSuccess && !isError;

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (data) {
      const item = newSparePartsData?.data?.find(({ id }) => id == data.id);
      if (item) form.setFieldsValue(item);
    }
  }, [data, form, newSparePartsData]);

  useEffect(() => {
    if (isSuccess) handleClose();
  }, [handleClose, isSuccess]);

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  return (
    <Modal
      title={!isEdit ? "Create New Spare Parts" : "Edit New Spare Parts"}
      onCancel={handleClose}
      open={open}
      width={{ lg: "70%" }}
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
          name="item_code"
          label="Item Code"
          rules={[{ required: true, message: "Please enter item code" }]}
        >
          <Input size="large" placeholder="Item code" />
        </Item>

        <Item
          name="sale_price"
          label="Sales Price"
          rules={[{ required: true, message: "Please enter sales price" }]}
        >
          <Input size="large" placeholder="Sales Price" />
        </Item>

        <Item
          name="item_name"
          label="Item Name"
          rules={[{ required: true, message: "Please enter item name" }]}
        >
          <Input size="large" placeholder="Item name" />
        </Item>

        <Item
          name="balance"
          label="Balance"
          rules={[{ required: true, message: "Please enter balance" }]}
        >
          <Input size="large" placeholder="Balance" />
        </Item>

        <Item
          name="item_unit"
          label="Item Unit"
          rules={[{ required: true, message: "Please enter item unit" }]}
        >
          <Select
            showSearch
            size="large"
            placeholder="Item Unit"
            options={[
              { label: "Pcs", value: "Pcs" },
              { label: "Litre", value: "Litre" },
              { label: "Carton", value: "Carton" },
            ]}
            filterOption={(input = "", { label = "" } = {}) =>
              label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Item>

        <Item
          name="avg_cost"
          label="Average Cost"
          rules={[{ required: true, message: "Please enter average cost" }]}
        >
          <Input size="large" placeholder="Average Cost" />
        </Item>

        <div className="flex items-start gap-2">
          <Item
            name="brand"
            label="Brand"
            className="grow"
            rules={[{ required: true, message: "Please enter brand" }]}
          >
            <Select
              showSearch
              size="large"
              placeholder="Select Brand"
              options={
                brandData?.data?.map(({ brand_name, id }) => ({
                  label: brand_name,
                  value: String(id),
                })) || []
              }
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Item>

          <Button
            type="primary"
            className="mt-8"
            onClick={() => setIsBrandModalOpen(true)}
          >
            <FontAwesomeIcon icon={faPlus} />
          </Button>
        </div>

        <Item
          name="min_limit"
          label="Min Limit"
          rules={[{ required: true, message: "Please enter min limit" }]}
        >
          <Input size="large" placeholder="Min Limit" />
        </Item>

        <Item
          name="agent_price"
          label="Supplier Price"
          rules={[{ required: true, message: "Please enter supplier price" }]}
        >
          <Input size="large" placeholder="Supplier Price" />
        </Item>

        <div className="flex items-start gap-2">
          <Item
            name="supplier"
            label="Supplier"
            className="grow"
            rules={[{ required: true, message: "Please enter supplier" }]}
          >
            <Select
              showSearch
              size="large"
              placeholder="Select Supplier"
              options={
                supplierData?.data?.map(({ name, id }) => ({
                  label: name,
                  value: String(id),
                })) || []
              }
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Item>
          <Button
            type="primary"
            className="mt-8"
            onClick={() => setIsSupplierModalOpen(true)}
          >
            <FontAwesomeIcon icon={faPlus} />
          </Button>
        </div>
      </Form>

      <CreateEditBrandModal
        open={isBrandModalOpen}
        onClose={() => setIsBrandModalOpen(false)}
        setResponse={useCallback(
          ({ id }) =>
            !!id &&
            setTimeout(() => form.setFieldValue("brand", String(id)), 500),
          [form],
        )}
      />

      <CreateEditSupplierModal
        open={isSupplierModalOpen}
        onClose={() => setIsSupplierModalOpen(false)}
        setResponse={useCallback(
          ({ id }) =>
            !!id &&
            setTimeout(() => form.setFieldValue("supplier", String(id)), 500),
          [form],
        )}
      />
    </Modal>
  );
}
