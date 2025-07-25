"use client";

import { useState, useContext, useEffect } from "react";
import { Button, Typography, Table, Input } from "antd";

import { DataTableContext } from "@/contexts/DataTableContext";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";
import CreateEditEngineType from "@/modals/settings/CreateEditEngineType";

import { showConfirmBox } from "@/utils";
import { useCommonDelete } from "@/queries";

const { Title } = Typography;

export default function Page() {
  const [modalData, setModalData] = useState(null);
  const { mutate } = useCommonDelete("CarEngine");
  const { data, isLoading } = useContext(DataTableContext)?.engine || {};

  const [isPopupVisible, setIsPopupVisible] = useState(false);

  useEffect(() => {
    if (!isPopupVisible) setModalData(null);
  }, [isPopupVisible]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Engine Type</Title>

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
            dataIndex: "model_name",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "engine",
            title: "Engine",
            dataIndex: "engine_type",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "liter",
            title: "Liter",
            dataIndex: "liter",
            sorter: (a, b) => a.age - b.age,
          },
          {
            width: 200,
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
            width: 200,
            key: "delete",
            title: "Delete",
            dataIndex: "delete",
            render: (_, item) => (
              <Button
                type="primary"
                danger
                onClick={() =>
                  showConfirmBox().then(({ isConfirmed }) =>
                    isConfirmed ? mutate(item.id) : null,
                  )
                }
              >
                <TrashIcon />
                <div>Delete</div>
              </Button>
            ),
          },
        ]}
        dataSource={data || []}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />
      <CreateEditEngineType
        open={isPopupVisible}
        data={modalData}
        onClose={() => {
          setModalData(null);
          setIsPopupVisible(false);
        }}
      />
    </div>
  );
}
