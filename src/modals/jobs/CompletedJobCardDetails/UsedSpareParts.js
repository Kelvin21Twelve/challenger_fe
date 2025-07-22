import { Table, Input } from "antd";

import FiledSet from "@/components/FiledSet";

export default function UsedSpareParts() {
  return (
    <FiledSet label="Used Spare Parts">
      <div className="py-1">
        <Table
          bordered
          className="border-[#dfe0e1]"
          columns={[
            {
              key: "note",
              dataIndex: "note",
              title: "Item Name",
            },
            {
              key: "date",
              dataIndex: "date",
              title: "Quantity",
            },
            {
              key: "username",
              title: "Price",
              dataIndex: "username",
              sorter: (a, b) => a.age - b.age,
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
            <div className="whitespace-nowrap font-semibold">Total:</div>
            <Input size="large" disabled />
          </div>
        </div>
      </div>
    </FiledSet>
  );
}
