import { Table, Button, Input } from "antd";

import { TrashIcon } from "@/assets/icons/actions";

import FiledSet from "@/components/FiledSet";

export default function SparePartsInvoice() {
  return (
    <FiledSet label="Spare Parts Invoice">
      <div className="py-3">
        <Table
          bordered
          className="border-[#dfe0e1]"
          columns={[
            {
              key: "note",
              dataIndex: "note",
              title: "Item Code",
              sorter: (a, b) => a.age - b.age,
            },
            {
              key: "date",
              dataIndex: "date",
              title: "Item",
              sorter: (a, b) => a.age - b.age,
            },
            {
              key: "username",
              title: "Quantity",
              dataIndex: "username",
              sorter: (a, b) => a.age - b.age,
            },
            {
              key: "username",
              title: "Price",
              dataIndex: "username",
              sorter: (a, b) => a.age - b.age,
            },
            {
              key: "username",
              title: "Total",
              dataIndex: "username",
              sorter: (a, b) => a.age - b.age,
            },
            {
              key: "delete",
              title: "Delete",
              dataIndex: "delete",
              render: () => (
                <Button type="primary" danger>
                  <TrashIcon />
                  <div>Delete</div>
                </Button>
              ),
            },
          ]}
          dataSource={Array.from({ length: 5 }).map((item, index) => ({
            id: index,
            username: "Admin",
            date: "2025-02-17",
            note: "asfasfasfasfasf",
          }))}
          pagination={{
            hideOnSinglePage: true,
          }}
        />

        <div className="flex justify-end pt-5">
          <div className="flex items-center gap-2">
            <div>Total:</div>
            <Input size="large" />
          </div>
        </div>
      </div>
    </FiledSet>
  );
}
