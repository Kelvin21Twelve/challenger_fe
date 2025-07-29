"use client";

import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Button, Typography, Table, Input } from "antd";

import CreateCarModal from "@/modals/cars/CreateCar";
import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { showConfirmBox } from "@/utils";
import { useGetCarDetails, useCommonDelete } from "@/queries";

const { Title } = Typography;

export default function Page() {
  const queryClient = useQueryClient();
  const { data, isLoading, refetch } = useGetCarDetails();
  const { mutate, data: deleteResponse } = useCommonDelete("Vehicle");

  const [dataId, setDataId] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [isCreateCarOpen, setIsCreateCarOpen] = useState(false);

  useEffect(() => {
    if (deleteId) mutate(deleteId);
  }, [deleteId, mutate]);

  useEffect(() => {
    if (deleteResponse?.success) {
      queryClient.setQueryData(["get-car-details"], (oldData) => ({
        ...oldData,
        data: oldData?.data?.filter?.((item) => item.id != deleteId),
      }));
      setDataId(null);
    }
  }, [deleteId, queryClient, deleteResponse]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Cars</Title>

        <div className="flex items-center gap-3">
          <div className="inline-flex gap-2 py-2">
            <div>Search:</div>
            <Input />
          </div>

          <Button type="primary" onClick={() => setIsCreateCarOpen(true)}>
            Create Car
          </Button>
        </div>
      </div>

      <Table
        bordered
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: "Plate No.",
            dataIndex: "plate_no",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Customer",
            dataIndex: "customer",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Car View",
            dataIndex: "car_view",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Car Type",
            dataIndex: "car_type",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Model",
            dataIndex: "model",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Car Make",
            dataIndex: "car_make",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Engine Type",
            dataIndex: "car_engine",
            sorter: (a, b) => a.age - b.age,
          },
          {
            title: "Car Color",
            dataIndex: "car_color",
            sorter: (a, b) => a.age - b.age,
          },
          {
            key: "edit",
            title: "Edit",
            dataIndex: "edit",
            render: (_, item) => (
              <Button
                type="primary"
                onClick={() => {
                  setDataId(item.id);
                  setIsCreateCarOpen(true);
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
        dataSource={data?.data || []}
        pagination={{
          pageSize: 10,
          hideOnSinglePage: true,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      {isCreateCarOpen && (
        <CreateCarModal
          open={true}
          dataId={dataId}
          refetchCars={refetch}
          onClose={() => {
            setDataId(null);
            setIsCreateCarOpen(false);
          }}
        />
      )}
    </div>
  );
}
