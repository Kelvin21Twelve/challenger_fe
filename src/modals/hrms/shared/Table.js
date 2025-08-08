import { useMemo, useEffect } from "react";
import { Table, Button } from "antd";
import { ViewIcon } from "@/assets/icons/actions";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useCommonDelete } from "@/queries";
import { showConfirmBox, useTableSearch } from "@/utils";

import { SearchBar } from ".";

export function ModalTable({
  loading,
  columns,
  dataSource,
  deleteModal,
  onClickView,
  rowId = "id",
}) {
  const { mutate: handleDelete } = useCommonDelete(deleteModal);

  const { setRecords, filteredData, isSearchLoading, setQueryValue } =
    useTableSearch(columns?.map((item) => item.dataIndex) || []);

  useEffect(() => {
    setRecords(dataSource || []);
  }, [dataSource, setRecords]);

  const savedColumns = useMemo(
    () => [
      ...columns,
      {
        key: "action",
        title: "Action",
        dataIndex: "action",
        render: (_, item) => (
          <div className="flex gap-2">
            <Button
              size="small"
              type="primary"
              className="[&_svg]:w-[20px]"
              onClick={() => onClickView(item)}
            >
              <ViewIcon />
            </Button>
            <Button
              size="small"
              type="primary"
              className="!bg-[#dc3545] [&_svg]:w-[20px]"
              onClick={() =>
                showConfirmBox().then(
                  ({ isConfirmed }) => isConfirmed && handleDelete(item.id),
                )
              }
            >
              <FontAwesomeIcon icon={faTrash} />
            </Button>
          </div>
        ),
      },
    ],
    [columns, handleDelete, onClickView],
  );

  return (
    <div>
      <SearchBar
        setQueryValue={setQueryValue}
        isSearchLoading={isSearchLoading}
      />

      <Table
        className="border-[#dfe0e1] min-h-60"
        dataSource={filteredData}
        columns={savedColumns}
        pagination={false}
        loading={loading}
        rowId={rowId}
        size="small"
        bordered
      />
    </div>
  );
}
