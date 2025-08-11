"use client";

import { redirect } from "next/navigation";
import { useState, useContext, useEffect } from "react";
import { Button, Typography, Table, Form, DatePicker } from "antd";

import { SearchIcon } from "@/assets/icons";
import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useSyncDbQuery, useCommonDelete } from "@/queries";

import { SearchBar } from "@/components/SearchBar";
import { UserContext } from "@/contexts/UserContext";

import CreateHolidaysModal from "@/modals/hrms/CreateHolidays";

const { Item } = Form;
const { Title } = Typography;

export default function Page() {
  const { permissions } = useContext(UserContext);
  const { mutate } = useCommonDelete("Holyday");
  const { data, isLoading } = useSyncDbQuery("Holyday");
  const { filteredData, isSearchLoading, setQueryValue, setRecords } =
    useTableSearch(["start_date", "end_date", "resume_date", "description"]);

  const [modelData, setModelData] = useState(null);
  const [isModelOpen, setIsModelOpen] = useState(false);

  useEffect(() => {
    if (!permissions.includes("holidays-view")) redirect("/hrms/announcement");
  }, [permissions]);

  useEffect(() => {
    setRecords(data?.data || []);
  }, [data?.data, setRecords]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Holiday</Title>

        {permissions.includes("holidays-add") && (
          <div className="flex items-center gap-3">
            <Button type="primary" onClick={() => setIsModelOpen(true)}>
              Create
            </Button>
          </div>
        )}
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
              <Button type="primary" size="small">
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
          permissions.includes("holidays-edit")
            ? {
                key: "edit",
                title: "Edit",
                dataIndex: "edit",
                render: (_, item) => (
                  <Button
                    type="primary"
                    size="small"
                    icon={<PencilIcon />}
                    onClick={() => {
                      setModelData(item);
                      setIsModelOpen(true);
                    }}
                  >
                    Edit
                  </Button>
                ),
              }
            : null,
          permissions.includes("holidays-delete")
            ? {
                key: "delete",
                title: "Delete",
                dataIndex: "delete",
                render: (_, item) => (
                  <Button
                    danger
                    size="small"
                    type="primary"
                    icon={<TrashIcon />}
                    onClick={() =>
                      showConfirmBox().then(
                        ({ isConfirmed }) => isConfirmed && mutate(item.id),
                      )
                    }
                  >
                    Delete
                  </Button>
                ),
              }
            : null,
        ].filter((item) => !!item)}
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
