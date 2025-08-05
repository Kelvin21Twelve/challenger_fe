"use client";

import dayjs from "dayjs";
import { useCallback, useMemo } from "react";
import { Input, Modal, Form, Select, DatePicker } from "antd";

import { useSyncDbQuery, useCreateEditHrms } from "@/queries";

import {
  ModalTitle,
  ModalTable,
  typeOptions,
  useCommonModalOperations,
} from "./shared";

const { TextArea } = Input;
const { Item, useWatch } = Form;

const modelFormId = "UsersAdditions";

function ActionForm({ form, isFormLock, onSubmit }) {
  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onSubmit}
      disabled={isFormLock}
      className="grid grid-cols-2 gap-x-8"
    >
      <Item name="additions_id" hidden />
      <Item name="additions_end_date" hidden />
      <Item
        label="Type"
        name="additions_type"
        rules={[{ required: true, message: "This field is required" }]}
      >
        <Select placeholder="Type" size="large" options={typeOptions} />
      </Item>

      <Item
        label="Amount"
        name="additions_amount"
        rules={[{ required: true, message: "This field is required" }]}
      >
        <Input size="large" placeholder="Amount" />
      </Item>

      <Item
        label="Date"
        name="additions_date"
        rules={[{ required: true, message: "This field is required" }]}
      >
        <DatePicker size="large" placeholder="Date" className="w-full" />
      </Item>

      <Item
        label="Description"
        name="additions_description"
        rules={[{ required: true, message: "This field is required" }]}
      >
        <TextArea size="large" placeholder="Description" />
      </Item>
    </Form>
  );
}

export default function AdditionFormModal({ employeeId, open, onClose }) {
  const { data, isLoading, refetch } = useSyncDbQuery(modelFormId);
  const { mutate, data: response } = useCreateEditHrms("eadditions");

  const {
    form,
    tableData,
    isFormLock,
    handleClose,
    setIsFormLock,
    handleActions,
  } = useCommonModalOperations({
    data,
    onClose,
    refetch,
    response,
    employeeId,
  });

  const recordId = useWatch("additions_id", form);

  const handleSubmit = () => {
    const payload = form.getFieldsValue();
    const { additions_user_id, additions_date, additions_end_date, ...rest } =
      payload || {};

    const newPayload = {
      ...rest,
      eadditions_id: employeeId,
      additions_date: additions_date
        ? dayjs(additions_date).format("YYYY-MM-DD")
        : null,
      additions_end_date: dayjs(additions_end_date).format("YYYY-MM-DD"),
    };

    mutate(newPayload);
  };

  const handleClickView = useCallback(
    (item) => {
      const payload = {
        ...item,
        date: dayjs(item.start_date),
        end_date: item.end_date ? dayjs(item.end_date) : dayjs("1970-01-01"),
      };

      const newPayload = {};
      Object.keys(payload).forEach(
        (key) => (newPayload["additions_" + key] = payload[key]),
      );

      form.setFieldsValue(newPayload);
      setIsFormLock(true);
      setIsFormLock(true);
      setIsFormLock(true);
      setIsFormLock(true);
    },
    [form, setIsFormLock],
  );

  return (
    <Modal
      title={
        <ModalTitle
          recordId={recordId}
          title="Additions Form"
          isFormLock={isFormLock}
          onAction={handleActions}
        />
      }
      open={open}
      footer={null}
      width={{ lg: "80%" }}
      onCancel={handleClose}
    >
      <ActionForm form={form} onSubmit={handleSubmit} isFormLock={isFormLock} />

      <hr />

      <ModalTable
        columns={useMemo(
          () => [
            {
              key: "id",
              title: "Id",
              dataIndex: "id",
            },
            {
              key: "description",
              title: "Description",
              dataIndex: "description",
            },
            {
              title: "Date",
              key: "start_date",
              dataIndex: "start_date",
            },
            {
              key: "amount",
              title: "Amount",
              dataIndex: "amount",
            },
          ],
          [],
        )}
        loading={isLoading}
        dataSource={tableData}
        deleteModal={modelFormId}
        onClickView={handleClickView}
      />
    </Modal>
  );
}
