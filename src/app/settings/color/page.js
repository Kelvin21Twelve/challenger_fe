"use client";

import { useContext, useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";
import CreateEditColor from "@/modals/settings/CreateEditColor";
import { DataTableContext } from "@/contexts/DataTableContext";
import { useCommonDelete } from "@/queries";
import { showConfirmBox } from "@/utils";

const { Title } = Typography;

export default function Page() {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const { mutate } = useCommonDelete("CarColor");
  const { data, isLoading } = useContext(DataTableContext)?.color || {};

  const [colorData, setColorData] = useState(null);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Color</Title>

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
            key: "color",
            title: "Color",
            dataIndex: "color",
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
                  (setIsPopupVisible(true), setColorData(item));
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
      <CreateEditColor
        open={isPopupVisible}
        onClose={() => setIsPopupVisible(false)}
        data={colorData}
      />
    </div>
  );
}
