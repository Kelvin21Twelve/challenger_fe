"use client";

import { useEffect, useState } from "react";
import { Button, Typography, Table, Input } from "antd";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useCommonDelete, useSyncDbQuery } from "@/queries";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { SearchBar } from "@/components/SearchBar";
import CreateEditJobTitle from "@/modals/settings/CreateEditJobTitle";

const { Title } = Typography;

export default function Page() {
  const [deleteId, setDeleteId] = useState(null);
  const [jobTitleData, setJobTitleData] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const { data, isLoading } = useSyncDbQuery("JobTitle");
  const { mutate, data: response } = useCommonDelete("JobTitle");
  const { filteredData, isSearchLoading, setQueryValue } = useTableSearch(
    data?.data || [],
    ["job_title"],
  );

  useEffect(() => {
    if (deleteId) mutate(deleteId);
  }, [deleteId, mutate]);

  useEffect(() => {
    if (response?.success) setDeleteId(null);
  }, [response]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Job Title</Title>

        <div className="flex items-center gap-3">
          <SearchBar
            setQueryValue={setQueryValue}
            isSearchLoading={isSearchLoading}
          />

          <Button type="primary" onClick={() => setIsPopupVisible(true)}>
            Create New
          </Button>
        </div>
      </div>

      <div className="flex justify-end"></div>

      <Table
        bordered
        rowId="id"
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            key: "job_title",
            title: "Job Title",
            dataIndex: "job_title",
            sorter: (a, b) => String(a.job_title).localeCompare(b.job_title),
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
                  setJobTitleData(item);
                  setIsPopupVisible(true);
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
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditJobTitle
        data={jobTitleData}
        open={isPopupVisible}
        onClose={() => {
          setJobTitleData(null);
          setIsPopupVisible(false);
        }}
      />
    </div>
  );
}
