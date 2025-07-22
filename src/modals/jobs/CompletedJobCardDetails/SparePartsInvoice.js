import { Table, Input } from "antd";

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
            },
            {
              key: "date",
              title: "Item",
              dataIndex: "date",
            },
            {
              key: "username",
              title: "Quantity",
              dataIndex: "username",
            },
            {
              title: "Price",
              key: "username",
              dataIndex: "username",
            },
            {
              title: "Total",
              key: "username",
              dataIndex: "username",
            },
          ]}
          dataSource={Array.from({ length: 3 }).map((item, index) => ({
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
            <div className="font-bold">Total:</div>
            <Input size="large" disabled />
          </div>
        </div>
      </div>
    </FiledSet>
  );
}
