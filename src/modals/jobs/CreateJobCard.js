"use client";

import { useEffect } from "react";
import { Button, Input, Modal, Form, Select } from "antd";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

import { SearchIcon } from "@/assets/icons";

import { useCreateEditMakeMutation } from "@/queries";

const { Item, useForm } = Form;

function SearchForm() {
  const [form] = useForm();

  const handleFinish = () => {};

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish}>
      <div className="flex items-start gap-8">
        <Item name="make" label="Customer" className="w-72">
          <div className="flex items-start gap-2">
            <div className="grow">
              <Select size="large" placeholder="Make" showSearch />
            </div>
            <Button type="primary" size="small" className="mt-0.5 w-9">
              <FontAwesomeIcon icon={faPlus} />
            </Button>
          </div>
        </Item>

        <Item name="make" label="Phone">
          <Input placeholder="Phone" size="large" />
        </Item>

        <Item name="plate_no" label="Plate No">
          <Input placeholder="Plate No" size="large" />
        </Item>

        <div className="pt-8">
          <Button type="primary" size="small">
            <SearchIcon />
          </Button>
        </div>
      </div>
    </Form>
  );
}

function CreateForm({ form, handleFinish }) {
  return (
    <Form form={form} layout="vertical" onFinish={handleFinish}>
      <div className="grid grid-cols-2 gap-y-0 gap-x-8">
        <Item name="make" label="Cab No">
          <Input placeholder="Cab No" size="large" />
        </Item>

        <Item name="make" label="Modal">
          <Input placeholder="Modal" size="large" />
        </Item>

        <Item name="make" label="Customer">
          <Input placeholder="Customer" size="large" />
        </Item>

        <Item name="make" label="Model Year">
          <Input placeholder="Model Year" size="large" />
        </Item>

        <Item name="make" label="Phone">
          <Input placeholder="Phone" size="large" />
        </Item>

        <Item name="make" label="Color">
          <Input placeholder="Color" size="large" />
        </Item>

        <Item name="make" label="Vehicle">
          <div className="flex items-start gap-4">
            <Select placeholder="Vehicle" size="large" options={[]} />
            <Button type="primary" className="mt-0.5">
              <FontAwesomeIcon icon={faPlus} />
            </Button>
          </div>
        </Item>

        <Item name="make" label="Plate No">
          <Input placeholder="Plate No" size="large" />
        </Item>

        <Item name="make" label="Agency">
          <Input placeholder="Agency" size="large" />
        </Item>

        <Item name="make" label="Odometer">
          <Input placeholder="Odometer" size="large" />
        </Item>
      </div>
    </Form>
  );
}

export default function CreateJobCard({ open, onClose }) {
  const [form] = useForm();
  const { isError, isPending, isSuccess, mutate } = useCreateEditMakeMutation();

  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => {
    // TODO: check if make is already present or not in the data. if not then only submit otherwise generate field error.
    mutate();
  };

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  useEffect(() => {
    form.setFieldsValue();
  }, [form]);

  return (
    <Modal
      title="Create Job Card"
      onCancel={handleClose}
      open={open}
      width={1024}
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
      <SearchForm />
      <hr />
      <CreateForm form={form} handleFinish={handleFinish} />
    </Modal>
  );
}
