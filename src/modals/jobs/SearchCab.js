"use client";

import { useCallback, useEffect } from "react";
import { Button, Select, Modal, Form, Input } from "antd";

import { useSearchCabMutation, useSyncDbQuery } from "@/queries";

import { SearchIcon } from "@/assets/icons";

const { Item, useForm } = Form;

export default function CreateEditMake({ open, onClose, onSetCustomerIds }) {
  const [form] = useForm();

  const { data, isLoading: customerLoading } = useSyncDbQuery("Customer");
  const {
    mutate,
    isError,
    isPending,
    isSuccess,
    data: searchResponse,
  } = useSearchCabMutation();

  const customers = data?.data || [];
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (values) => mutate(values);

  const handleClose = useCallback(() => {
    form.resetFields();
    onClose();
  }, [form, onClose]);

  useEffect(() => {
    if (searchResponse?.success) {
      const { result_new_ids_arr } = searchResponse;
      if (result_new_ids_arr) onSetCustomerIds(result_new_ids_arr);
      handleClose();
    }
  }, [handleClose, onSetCustomerIds, searchResponse]);

  return (
    <Modal
      open={open}
      title="Cab Search"
      onCancel={handleClose}
      footer={[
        <Button
          key="submit"
          type="primary"
          htmlType="button"
          disabled={isLoading}
          onClick={() => form.submit()}
        >
          <span className="[&_svg]:w-4.5">
            <SearchIcon />
          </span>
          <span>Search</span>
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Item name="customer_search" label="Customer">
          <Select
            showSearch
            size="large"
            placeholder="Customer"
            loading={customerLoading}
            options={customers.map((item) => ({
              value: item.id,
              label: item.cust_name,
            }))}
            filterOption={(input = "", { label = "" } = {}) =>
              label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Item>

        <Item name="phone_search" label="Phone">
          <Input size="large" placeholder="Phone" />
        </Item>

        <Item name="plate_no_search" label="Plate No">
          <Input size="large" placeholder="Plate No" />
        </Item>
      </Form>
    </Modal>
  );
}
