"use client";

import { useCallback, useEffect } from "react";
import { Button, Select, Modal, Form, Input, Radio, Spin } from "antd";

import { handle422Errors } from "@/utils";
import { useCommonInsertUpdate, useSyncDbQuery } from "@/queries";

const { Item, useForm } = Form;

export default function CreateCustomer({
  open,
  dataId,
  onClose,
  setResponse,
  isReadOnly = false,
}) {
  const [form] = useForm();

  const { data, isLoading: isCustomerLoading } = useSyncDbQuery("Customer");
  const { data: nations, loading: loadingNations } =
    useSyncDbQuery("Nationality");
  const {
    reset,
    mutate,
    isError,
    isPending,
    isSuccess,
    data: response,
  } = useCommonInsertUpdate("customer", "Customer");

  const isLoading = isPending && !isSuccess && !isError;
  const nationsArray = nations?.data || [];
  const isEdit = !!dataId;

  const handleFinish = () => mutate(form.getFieldsValue());

  const handleClose = useCallback(() => {
    reset();
    form.resetFields();
    onClose();
  }, [form, onClose, reset]);

  const getTitle = () => {
    if (isEdit) return isReadOnly ? "View Customer" : "Edit Customer";
    return "Create Customer";
  };

  useEffect(() => {
    if (dataId) {
      const array = data?.data || [];
      const item = array.find((item) => item.id == dataId);
      if (item) {
        form.setFieldsValue(item);
        form.setFieldValue("nationality", item.nationality);
      }
    }
  }, [data?.data, dataId, form]);

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  useEffect(() => {
    const { success, data } = response || {};
    if (success) {
      setResponse?.(data);
      handleClose();
    }
  }, [handleClose, response, setResponse]);

  return (
    <Modal
      open={open}
      title={getTitle()}
      width={{ xl: "80%" }}
      onCancel={handleClose}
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
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <div className="relative">
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <div className="grid grid-cols-2 gap-x-8 gap-y-0">
            <div className="flex flex-col">
              <Item name="id" hidden />
              <Item
                name="cust_name"
                label="Customer Name"
                required
                rules={[
                  { required: true, message: "This field is required" },
                  {
                    message: "Customer name is already exists",
                    validator: (_, value) => {
                      const fieldValue = String(value).trim().toLowerCase();
                      const isExist = data?.data?.some(
                        (item) =>
                          String(item?.cust_name)
                            .toLowerCase()
                            .localeCompare?.(fieldValue) === 0,
                      );

                      const array = data?.data || [];
                      const currentData = array.find(
                        (item) => item.id == dataId,
                      );

                      let flag = true;
                      if (isEdit && currentData?.cust_name) {
                        const condition =
                          String(currentData?.cust_name)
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
                <Input placeholder="Customer Name" disabled={isReadOnly} />
              </Item>

              <Item
                name="civil_id"
                label="Civil ID"
                required
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Input placeholder="Civil ID" disabled={isReadOnly} />
              </Item>

              <Item
                name="nationality"
                label="Nationality"
                required
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Select
                  showSearch
                  disabled={isReadOnly}
                  loading={loadingNations}
                  placeholder="Nationality"
                  options={nationsArray.map(({ nationality, id }) => ({
                    label: nationality,
                    value: String(id),
                  }))}
                  filterOption={(input = "", { label = "" } = {}) =>
                    label.toLowerCase().includes(input.toLowerCase())
                  }
                />
              </Item>

              <Item
                name="phone"
                label="Mobile 1"
                required
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Input placeholder="Mobile 1" disabled={isReadOnly} />
              </Item>

              <Item
                name="mobile"
                label="Mobile 2"
                required
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Input placeholder="Mobile 2" disabled={isReadOnly} />
              </Item>

              <Item
                name="mobile_three"
                label="Mobile 3"
                required
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Input placeholder="Mobile 3" disabled={isReadOnly} />
              </Item>
            </div>

            <div className="flex flex-col">
              <Item
                required
                name="is_company"
                label="Is Company"
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Radio.Group disabled={isReadOnly}>
                  <Radio value={"1"}>Yes</Radio>
                  <Radio value={"0"}>No</Radio>
                </Radio.Group>
              </Item>

              <Item
                name="fax"
                label="Fax"
                required
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Input placeholder="Fax" disabled={isReadOnly} />
              </Item>

              <Item
                name="notes"
                label="Notes"
                required
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Input.TextArea placeholder="Notes" disabled={isReadOnly} />
              </Item>

              <Item
                name="address"
                label="Address"
                required
                rules={[{ required: true, message: "This field is required" }]}
              >
                <Input.TextArea placeholder="Address" disabled={isReadOnly} />
              </Item>
            </div>
          </div>
        </Form>

        {isCustomerLoading && (
          <div className="absolute top-0 left-0 right-0 bottom-0 bg-white/50 flex items-center justify-center">
            <Spin size="large" />
          </div>
        )}
      </div>
    </Modal>
  );
}
