"use client";

import { useCallback, useEffect, useState } from "react";
import Swal from "sweetalert2";
import dayjs from "dayjs";
import {
  Row,
  Col,
  Form,
  Modal,
  Input,
  Table,
  Select,
  Button,
  DatePicker,
} from "antd";

import { PlusIcon, TrashIcon } from "@/assets/icons/actions";

import { showConfirmBox } from "@/utils";
import {
  useGetCab,
  useGetCabDetails,
  useSparePartsItemInsert,
} from "@/queries";

import AddSparePartsSalesItemModal from "./AddSparePartsSalesItem";

const { Item, useForm, useWatch } = Form;

export default function SparePartsSalesFormModal({ open, onClose }) {
  const [form] = useForm();
  const cabNoValue = useWatch("cab_no", form);

  const [selectedItems, setSelectedItems] = useState([]);
  const [addItemFormOpen, setAddItemFormOpen] = useState(false);

  const {
    mutate: submitSpareParts,
    data: response,
    isSuccess,
    isPending,
    isError,
    reset,
  } = useSparePartsItemInsert();
  const { data, isLoading: cabLoading } = useGetCab(1);
  const { data: cabDetails, isLoading: cabDetailsLoading } =
    useGetCabDetails(cabNoValue);
  const isLoading = isPending && !isSuccess && !isError;

  const handleFinish = () => {
    const formData = new FormData();
    const formValues = form.getFieldsValue();

    Object.keys({
      ...formValues,
      date: formValues.date.format("YYYY-MM-DD"),
    }).forEach((key) => formData.set(key, formValues[key]));

    selectedItems.forEach(
      (
        { item_code, item_name, quantity, sale_price, total, discount, id },
        index,
      ) => {
        formData.set(`item_data[${index}][sale_price]`, sale_price);
        formData.set(`item_data[${index}][item_code]`, item_code);
        formData.set(`item_data[${index}][item_name]`, item_name);
        formData.set(`item_data[${index}][quantity]`, quantity);
        formData.set(`item_data[${index}][discount]`, discount);
        formData.set(`item_data[${index}][total]`, total);
        formData.set(`item_data[${index}][item_id]`, id);
      },
    );

    submitSpareParts(formData);
  };

  const handleClose = useCallback(() => {
    reset();
    form.resetFields();
    setSelectedItems([]);
    onClose();
  }, [form, onClose, reset]);

  const handleAddNewTableItem = (item) => {
    setSelectedItems((prev) => [...prev, item]);
    setAddItemFormOpen(false);
  };

  useEffect(() => {
    if (cabDetails) {
      const { user_details } = cabDetails || {};

      if (Array.isArray(user_details)) {
        user_details.forEach((item) => form.setFieldsValue(item));
      }
    }
  }, [cabDetails, form]);

  const total = selectedItems.reduce(
    (acc, { total }) => acc + Number(total),
    0,
  );

  const handleSubmit = () => {
    if (selectedItems.length === 0) {
      Swal.fire({ text: "Please add at least one item" });
      return;
    }

    form.submit();
  };

  useEffect(() => {
    const { success } = response || {};
    if (success) handleClose();
  }, [handleClose, response]);

  return (
    <Modal
      title="Spare Parts Sales Form"
      onCancel={handleClose}
      open={open}
      width={{
        lg: "70%",
      }}
      footer={[
        <Button
          key="submit"
          type="primary"
          htmlType="button"
          disabled={isLoading}
          onClick={() => handleSubmit()}
        >
          {isLoading ? "Submitting" : "Submit"}
        </Button>,
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{ date: dayjs() }}
      >
        <Row gutter={[24, 8]}>
          <Col span={6}>
            <Item name="id" hidden />

            <Item
              name="date"
              label="Date"
              rules={[{ required: true, message: "Please select date" }]}
            >
              <DatePicker className="w-full" />
            </Item>

            <Item
              name="cab_no"
              label="Cab No"
              rules={[{ required: true, message: "Please enter cab no" }]}
            >
              <Select
                showSearch
                allowClear
                loading={cabLoading || cabDetailsLoading}
                placeholder="Cab No"
                options={data?.map((item) => ({
                  value: item.cab_no,
                  label: item.cab_no,
                }))}
                filterOption={(input = "", { label = "" } = {}) =>
                  label.toLowerCase().includes(input.toLowerCase())
                }
              />
            </Item>

            <Item
              name="view"
              label="Car View"
              rules={[{ required: true, message: "Please enter car view" }]}
            >
              <Input placeholder="Car View" disabled />
            </Item>
          </Col>
          <Col span={6}>
            <Item
              name="type"
              label="Car Type"
              rules={[{ required: true, message: "Please enter car type" }]}
            >
              <Input placeholder="Car Type" disabled />
            </Item>

            <Item
              name="customer"
              label="Customer"
              rules={[{ required: true, message: "Please enter customer" }]}
            >
              <Input placeholder="Customer" disabled />
            </Item>

            <Item
              name="color"
              label="Car Color"
              rules={[{ required: true, message: "Please enter car color" }]}
            >
              <Input placeholder="Car Color" disabled />
            </Item>
          </Col>
          <Col span={6}>
            <Item
              name="model"
              label="Car Model"
              rules={[{ required: true, message: "Please enter car model" }]}
            >
              <Input placeholder="Car Model" disabled />
            </Item>

            <Item
              name="plate_no"
              label="Plate No"
              rules={[{ required: true, message: "Please enter plate no" }]}
            >
              <Input placeholder="Plate No" disabled />
            </Item>

            <Item
              name="type"
              label="Type"
              rules={[{ required: true, message: "Please enter type" }]}
            >
              <Input placeholder="Type" disabled />
            </Item>
          </Col>
          <Col span={6}>
            <Item name="notes" label="Note">
              <Input.TextArea placeholder="Note" />
            </Item>

            <Item name="requested_parts" label="Requested Parts">
              <Input.TextArea placeholder="Requested Parts" disabled />
            </Item>
          </Col>
        </Row>
      </Form>

      <hr />

      <div className="flex justify-end">
        <Button
          size="small"
          type="primary"
          className="!bg-[#28a745]"
          onClick={() => setAddItemFormOpen(true)}
        >
          <div className="flex gap-1.5 items-center">
            <span className="[&_svg]:w-5 [&_svg]:h-5">
              <PlusIcon />
            </span>
            <span className="text-sm">Add New Item</span>
          </div>
        </Button>
      </div>

      <Table
        bordered
        rowKey="uid"
        pagination={false}
        dataSource={selectedItems}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Item Code",
            dataIndex: "item_code",
            sorter: (a, b) => String(a.item_code).localeCompare(b.item_code),
          },
          {
            title: "Item",
            dataIndex: "item_name",
            sorter: (a, b) => String(a.item_name).localeCompare(b.item_name),
          },
          {
            title: "Quantity",
            dataIndex: "quantity",
            sorter: (a, b) => String(a.quantity).localeCompare(b.quantity),
          },
          {
            title: "Price",
            dataIndex: "sale_price",
            sorter: (a, b) => String(a.sale_price).localeCompare(b.sale_price),
          },
          {
            title: "Discount",
            dataIndex: "discount",
            sorter: (a, b) => String(a.discount).localeCompare(b.discount),
          },
          {
            title: "Total",
            dataIndex: "total",
            sorter: (a, b) => String(a.total).localeCompare(b.total),
          },
          {
            width: 100,
            title: "Action",
            dataIndex: "engine_type",
            render: (_, record) => (
              <Button
                size="small"
                type="primary"
                className="!bg-[#dc3545] !w-10"
                onClick={() =>
                  showConfirmBox().then(
                    ({ isConfirmed }) =>
                      isConfirmed &&
                      setSelectedItems((prev) =>
                        prev.filter((item) => item.uid != record.uid),
                      ),
                  )
                }
              >
                <TrashIcon />
              </Button>
            ),
          },
        ]}
      />

      <div className="flex justify-end pt-4">
        <div className="inline-flex items-center gap-2">
          <div className="font-bold">Total:</div>
          <Input size="large" disabled value={total} />
        </div>
      </div>

      <AddSparePartsSalesItemModal
        open={addItemFormOpen}
        onAddNew={handleAddNewTableItem}
        onClose={() => setAddItemFormOpen(false)}
      />
    </Modal>
  );
}
