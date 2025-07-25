"use client";

import { useContext, useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";
import CreateEditNationality from "@/modals/settings/CreateEditNationality";
import { DataTableContext } from "@/contexts/DataTableContext";
import { showConfirmBox } from "@/utils";
import { useCommonDelete } from "@/queries";

const { Title } = Typography;

export default function Page() {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const { mutate } = useCommonDelete("Nationality");
  const { data, isLoading } = useContext(DataTableContext)?.nationality || {};
  const [nationalityData, setNationalityData] = useState(null);
  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Nationality</Title>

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
            key: "nationality",
            title: "Nationality",
            dataIndex: "nationality",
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
                  (setIsPopupVisible(true), setNationalityData(item));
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
        dataSource={data}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />
      <CreateEditNationality
        open={isPopupVisible}
        onClose={() => setIsPopupVisible(false)}
        data={nationalityData}
      />
    </div>
  );
}
