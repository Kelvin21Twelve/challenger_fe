"use client";

import { useState } from "react";
import { Button, Typography, Table, Form, DatePicker } from "antd";

import { SearchIcon } from "@/assets/icons";
import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import CreateEditGeneralLedgerModal from "@/modals/accounts/CreateEditGeneralLedger";

import { showConfirmBox } from "@/utils";
import { useGeneralLedgerSearchMutation } from "@/queries";

const { Item } = Form;
const { Title } = Typography;

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isPending, isError, isSuccess, mutate } =
    useGeneralLedgerSearchMutation();

  const isLoading = isPending && !isError && !isSuccess;

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage General Ledger</Title>

        <div className="flex items-center gap-3">
          <Button onClick={() => setIsModalOpen(true)} type="primary">
            Create
          </Button>
        </div>
      </div>

      <div className="pt-3">
        <Form layout="vertical" onFinish={mutate}>
          <div className="flex items-start gap-3">
            <Item
              label="From Date"
              name="from_date"
              rules={[{ required: true, message: "Field is required" }]}
            >
              <DatePicker />
            </Item>

            <Item
              label="To Date"
              name="to_date"
              rules={[{ required: true, message: "Field is required" }]}
            >
              <DatePicker />
            </Item>

            <div className="pt-7">
              <Button type="primary" htmlType="submit">
                <SearchIcon />
              </Button>
            </div>
          </div>
        </Form>
      </div>

      <Table
        bordered
        loading={isLoading}
        className="border-[#dfe0e1]"
        columns={[
          {
            key: "id",
            dataIndex: "id",
            title: "GLID",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "acc_no",
            dataIndex: "acc_no",
            title: "Account",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "date",
            title: "GL Date",
            dataIndex: "date",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "credit",
            title: "Credit",
            dataIndex: "credit",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "debit",
            title: "Debit",
            dataIndex: "debit",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "description",
            title: "Description",
            dataIndex: "description",
            sorter: (a, b) => a.age - b.age,
          },
          {
            width: 100,
            key: "edit",
            title: "Edit",
            dataIndex: "edit",
            render: () => (
              <Button type="primary" onClick={() => setIsModalOpen(true)}>
                <PencilIcon />
                <div>Edit</div>
              </Button>
            ),
          },
          {
            width: 100,
            key: "delete",
            title: "Delete",
            dataIndex: "delete",
            render: () => (
              <Button type="primary" danger onClick={() => showConfirmBox()}>
                <TrashIcon />
                <div>Delete</div>
              </Button>
            ),
          },
        ]}
        dataSource={data?.data || []}
        pagination={{
          pageSize: 10,
          hideOnSinglePage: true,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditGeneralLedgerModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
