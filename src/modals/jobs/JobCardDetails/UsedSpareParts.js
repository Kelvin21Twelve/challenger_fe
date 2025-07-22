import { Table, Button, Input, Select } from "antd";

import { PlusIcon, TrashIcon, PencilIcon } from "@/assets/icons/actions";

import FiledSet from "@/components/FiledSet";

function SparePartsForm({ onClickAddNew }) {
  return (
    <div className="flex items-center gap-4 justify-between pb-4">
      <div className="inline-flex gap-4">
        <Select showSearch options={[]} placeholder="Select Labour" />
      </div>
      <div className="inline-flex gap-2">
        <Button type="primary">Add</Button>
        <Button type="primary" onClick={onClickAddNew}>
          <PlusIcon />
        </Button>
      </div>
    </div>
  );
}

export default function UsedSpareParts({ onClickAddNew }) {
  return (
    <FiledSet label="Used Spare Parts">
      <div className="py-1">
        <SparePartsForm onClickAddNew={onClickAddNew} />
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
            {
              key: "delete",
              title: "Action",
              dataIndex: "delete",
              render: () => (
                <div className="flex gap-1">
                  <Button type="primary">
                    <PencilIcon />
                  </Button>
                  <Button type="primary" danger>
                    <TrashIcon />
                  </Button>
                </div>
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
            <div className="whitespace-nowrap font-semibold">Total:</div>
            <Input size="large" />
          </div>
        </div>
      </div>
    </FiledSet>
  );
}
