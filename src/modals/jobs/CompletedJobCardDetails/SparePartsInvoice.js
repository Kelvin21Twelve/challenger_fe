import { Table, Input } from "antd";

import FiledSet from "@/components/FiledSet";

export default function SparePartsInvoice({ data, total }) {
  return (
    <FiledSet label="Spare Parts Invoice">
      <div className="py-3">
        <Table
          bordered
          className="border-[#dfe0e1]"
          columns={[
            {
              key: "item_code",
              dataIndex: "item_code",
              title: "Item Code",
            },
            {
              key: "item",
              title: "Item",
              dataIndex: "item",
            },
            {
              key: "quantity",
              title: "Quantity",
              dataIndex: "quantity",
            },
            {
              key: "price",
              title: "Price",
              dataIndex: "price",
            },
            {
              key: "total",
              title: "Total",
              dataIndex: "total",
            },
          ]}
          dataSource={data}
          pagination={{
            hideOnSinglePage: true,
          }}
        />

        <div className="flex justify-end pt-5">
          <div className="flex items-center gap-2">
            <div className="font-bold">Total:</div>
            <Input size="large" disabled value={total} />
          </div>
        </div>
      </div>
    </FiledSet>
  );
}
