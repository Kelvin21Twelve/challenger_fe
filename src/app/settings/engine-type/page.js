"use client";

import { useState, useEffect } from "react";
import { Button, Typography, Table, Input } from "antd";

import { PencilIcon, TrashIcon } from "@/assets/icons/actions";
import CreateEditEngineType from "@/modals/settings/CreateEditEngineType";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useCommonDelete, useSyncDbQuery } from "@/queries";

import { SearchBar } from "@/components/SearchBar";

const { Title } = Typography;

export default function Page() {
  const { mutate } = useCommonDelete("CarEngine");
  const { data: makeData } = useSyncDbQuery("CarMake");
  const { data: modelData } = useSyncDbQuery("CarModel");
  const { data, isLoading } = useSyncDbQuery("CarEngine");

  const [modalData, setModalData] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const updatedData = data?.data?.map((item) => ({
    ...item,
    make_name: makeData?.data?.find((make) => make.id == item.make)?.make,
    model_name: modelData?.data?.find((model) => model.id == item.model)?.model,
  }));

  const { filteredData, isSearchLoading, setQueryValue } = useTableSearch(
    updatedData || [],
    ["make_name", "model_name", "engine_type", "liter"],
  );

  useEffect(() => {
    if (!isPopupVisible) setModalData(null);
  }, [isPopupVisible]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Engine Type</Title>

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

      <Table
        bordered
        rowId="id"
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            key: "make",
            title: "Make",
            dataIndex: "make_name",
            sorter: (a, b) => String(a.make_name).localeCompare(b.make_name),
          },
          {
            key: "model",
            title: "Model",
            dataIndex: "model_name",
            sorter: (a, b) => String(a.model_name).localeCompare(b.model_name),
          },
          {
            key: "engine",
            title: "Engine",
            dataIndex: "engine_type",
            sorter: (a, b) =>
              String(a.engine_type).localeCompare(b.engine_type),
          },
          {
            key: "liter",
            title: "Liter",
            dataIndex: "liter",
            sorter: (a, b) => String(a.liter).localeCompare(b.liter),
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
                  setModalData(item);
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
        dataSource={filteredData || []}
        pagination={{
          pageSize: 10,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateEditEngineType
        open={isPopupVisible}
        data={modalData}
        onClose={() => {
          setModalData(null);
          setIsPopupVisible(false);
        }}
      />
    </div>
  );
}
