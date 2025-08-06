"use client";

import { useState } from "react";
import { Button, Typography, Table, Input, Form, DatePicker } from "antd";

import { SearchIcon } from "@/assets/icons";
import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useSyncDbQuery, useCommonDelete } from "@/queries";

import { SearchBar } from "@/components/SearchBar";

import CreateHolidaysModal from "@/modals/hrms/CreateHolidays";

const { Title } = Typography;
const { Item } = Form;

export default function Page() {
  const { mutate } = useCommonDelete("Holyday");
  const { data, isLoading } = useSyncDbQuery("Holyday");
  const { filteredData, isSearchLoading, setQueryValue } = useTableSearch(
    data?.data || [],
    ["start_date", "end_date", "resume_date", "description"],
  );

  const [modelData, setModelData] = useState(null);
  const [isModelOpen, setIsModelOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Holiday</Title>

        <div className="flex items-center gap-3">
          <Button type="primary" onClick={() => setIsModelOpen(true)}>
            Create
          </Button>
        </div>
      </div>

      <div>
        <Form layout="vertical">
          <div className="flex gap-4">
            <Item label="From Date">
              <DatePicker />
            </Item>

            <Item label="To Date">
              <DatePicker />
            </Item>

            <div className="pt-7">
              <Button type="primary">
                <span className="[&_svg]:w-5">
                  <SearchIcon />
                </span>
                <span>Search</span>
              </Button>
            </div>
          </div>
        </Form>
      </div>

      <SearchBar
        setQueryValue={setQueryValue}
        isSearchLoading={isSearchLoading}
      />

      <Table
        bordered
        rowId="id"
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Start Date",
            dataIndex: "start_date",
            sorter: (a, b) => String(a.start_date).localeCompare(b.start_date),
          },
          {
            title: "End Date",
            dataIndex: "end_date",
            sorter: (a, b) => String(a.end_date).localeCompare(b.end_date),
          },
          {
            title: "Resume Date",
            dataIndex: "resume_date",
            sorter: (a, b) =>
              String(a.resume_date).localeCompare(b.resume_date),
          },
          {
            title: "Description",
            dataIndex: "description",
            sorter: (a, b) =>
              String(a.description).localeCompare(b.description),
          },
          {
            key: "edit",
            title: "Edit",
            dataIndex: "edit",
            render: (_, item) => (
              <Button
                type="primary"
                onClick={() => {
                  setModelData(item);
                  setIsModelOpen(true);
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
            render: (_, item) => (
              <Button
                type="primary"
                danger
                onClick={() =>
                  showConfirmBox().then(
                    ({ isConfirmed }) => isConfirmed && mutate(item.id),
                  )
                }
              >
                <TrashIcon />
                <div>Delete</div>
              </Button>
            ),
          },
        ]}
        dataSource={filteredData}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateHolidaysModal
        data={modelData}
        open={isModelOpen}
        onClose={() => setIsModelOpen(false)}
      />
    </div>
  );
}
