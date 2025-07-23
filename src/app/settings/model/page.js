"use client";

import { useState, useContext, useEffect } from "react";
import { Button, Typography, Table, Input } from "antd";

import { showConfirmBox } from "@/utils";

import { DataTableContext } from "@/contexts/DataTableContext";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";
import CreateEditModal from "@/modals/settings/CreateEditModal";

const { Title } = Typography;

export default function Page() {
  const { data, isLoading } = useContext(DataTableContext)?.model || {};

  const [modalData, setModalData] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  useEffect(() => {
    if (!isPopupVisible) setModalData(null);
  }, [isPopupVisible]);

  console.debug(">> data ", modalData);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Model</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input />
          </div>

          <Button type="primary" onClick={() => setIsPopupVisible(true)}>
            Create New
          </Button>
        </div>
      </div>

      <div className="flex justify-end"></div>

      <Table
        bordered
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            key: "make",
            title: "Make",
            dataIndex: "make_name",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "model",
            title: "Model",
            dataIndex: "model",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "from",
            title: "From",
            dataIndex: "from_model_year",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "to",
            title: "To",
            dataIndex: "to_model_year",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "edit",
            title: "Edit",
            dataIndex: "edit",
            render: (_, item) => (
              <Button
                type="primary"
                onClick={() => {
                  setModalData(item);
                  setIsPopupVisible(true);
                }}
              >
                <PencilIcon />
                <div>Edit</div>
              </Button>
            ),
          },
          {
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
        dataSource={data || []}
        pagination={{
          pageSize: 10,
          hideOnSinglePage: true,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditModal
        data={modalData}
        open={isPopupVisible}
        onClose={() => {
          setModalData(null);
          setIsPopupVisible(false);
        }}
      />
    </div>
  );
}
