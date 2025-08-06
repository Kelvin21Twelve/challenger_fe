"use client";

import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { useTableSearch, showConfirmBox } from "@/utils";
import { useSyncDbQuery, useCommonDelete } from "@/queries";

import { SearchBar } from "@/components/SearchBar";

import CreateEditMemoModal from "@/modals/memo/CreateEditMemo";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

const { Title } = Typography;

export default function Page() {
  const { data, isLoading } = useSyncDbQuery("Memo");
  const { mutate, data: response } = useCommonDelete("Memo");
  const { filteredData, isSearchLoading, setQueryValue } = useTableSearch(
    data?.data || [],
    ["note", "date", "username"],
  );

  const [memoData, setMemoData] = useState(null);
  const [deleteId, setDeleteId] = useState(false);
  const [isModelOpen, setIsModelOpen] = useState(false);

  useEffect(() => {
    if (deleteId) mutate(deleteId);
  }, [deleteId, mutate, response]);

  useEffect(() => {
    if (response?.success) setDeleteId(null);
  }, [response]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Memo</Title>

        <div className="flex items-center gap-3">
          <SearchBar
            isSearchLoading={isSearchLoading}
            setQueryValue={setQueryValue}
          />

          <Button onClick={() => setIsModelOpen(true)} type="primary">
            Create Memo
          </Button>
        </div>
      </div>

      <Table
        bordered
        rowId="id"
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            key: "note",
            title: "Note",
            dataIndex: "note",
            sorter: (a, b) => String(a.note).localeCompare(b.note),
          },
          {
            key: "date",
            title: "Date",
            dataIndex: "date",
            sorter: (a, b) => String(a.date).localeCompare(b.date),
          },
          {
            key: "username",
            title: "Username",
            dataIndex: "username",
            sorter: (a, b) => String(a.username).localeCompare(b.username),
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
                  setMemoData({
                    ...item,
                    date: dayjs(item.date),
                  });
                  setIsModelOpen(true);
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
                danger
                type="primary"
                onClick={() =>
                  showConfirmBox().then(
                    ({ isConfirmed }) => isConfirmed && setDeleteId(item.id),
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
          hideOnSinglePage: true,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditMemoModal
        data={memoData}
        open={isModelOpen}
        onClose={() => {
          setMemoData(null);
          setIsModelOpen(false);
        }}
      />
    </div>
  );
}
