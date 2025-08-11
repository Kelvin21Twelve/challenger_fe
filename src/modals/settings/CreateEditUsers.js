"use client";

import Swal from "sweetalert2";
import { useCallback, useEffect } from "react";
import { Button, Modal, Form, Select, Input, Radio } from "antd";

import { handle422Errors } from "@/utils";
import { useCreateEditSystemUser, useSyncDbQuery } from "@/queries";

const { TextArea } = Input;
const { Item, useForm } = Form;

export default function CreateEditUsers({ open, onClose, data, onRefetch }) {
  const [form] = useForm();

  const { data: user } = useSyncDbQuery("User");
  const { data: roleData } = useSyncDbQuery("Role");

  const {
    data: response,
    isPending,
    isError,
    mutate,
    reset,
  } = useCreateEditSystemUser();

  const isEdit = !!data;
  const isSuccess = !!response?.success;
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = (values) => mutate(values);

  const handleClose = useCallback(() => {
    form.resetFields();
    reset();
    onClose();
  }, [form, onClose, reset]);

  useEffect(() => {
    if (data) form.setFieldsValue(data);
  }, [data, form]);

  useEffect(() => {
    if (isSuccess) {
      onRefetch();
      handleClose();
    }
  }, [handleClose, isSuccess, onRefetch]);

  useEffect(() => {
    handle422Errors(form, response);
  }, [form, response]);

  useEffect(() => {
    if (response?.msg) Swal.fire({ text: response?.msg });
  }, [response]);

  return (
    <Modal
      title={isEdit ? "Edit Users" : "Create Users"}
      onCancel={handleClose}
      width={1000}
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Item name="id" hidden />

          <Item
            name="name"
            label="Name"
            rules={[
              { required: true, message: "This field is required" },
              {
                message: "Name is already exist",
                validator: (_, value) => {
                  const fieldValue = String(value).trim().toLowerCase();
                  const isExist = user?.data?.some(
                    (item) =>
                      String(item?.name)
                        .toLowerCase()
                        .localeCompare?.(fieldValue) === 0,
                  );

                  let flag = true;
                  if (isEdit && data?.name) {
                    const condition =
                      String(data?.name)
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
            <Input size="large" placeholder="Name" />
          </Item>

          <Item
            name="labour_desc"
            label="Labour Disc"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input
              rows={2}
              step={0.01}
              size="large"
              type="number"
              placeholder="Labour Disc"
            />
          </Item>

          <Item
            name="email"
            label="Email"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input size="large" placeholder="Email" />
          </Item>

          <Item
            name="department"
            label="Department"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Select
              showSearch
              size="large"
              placeholder="Department"
              options={roleData?.data?.map(({ id, name }) => ({
                label: name,
                value: id,
              }))}
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Item>

          <Item name="password" label="Password">
            <Input size="large" placeholder="Password" type="password" />
          </Item>

          <Item name="acc_code" label="Acc. Code">
            <Input size="large" placeholder="Acc Code" />
          </Item>

          <Item name="Confirm_password" label="Confirm Password">
            <Input
              size="large"
              type="password"
              placeholder="Confirm Password"
            />
          </Item>

          <Item name="is_active" label="Active" layout="horizontal">
            <Radio.Group>
              <Radio value={1}>Yes</Radio>
              <Radio value={0}>No</Radio>
            </Radio.Group>
          </Item>

          <Item
            name="max_desc"
            label="Max Disc"
            rules={[{ required: true, message: "This field is required" }]}
          >
            <Input
              step={0.01}
              size="large"
              type="number"
              placeholder="Max Disc"
            />
          </Item>
        </div>
      </Form>
    </Modal>
  );
}
