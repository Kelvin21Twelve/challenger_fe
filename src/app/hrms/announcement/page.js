"use client";

import { redirect } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState, useContext, useEffect } from "react";
import { Button, Typography, Table, Form, DatePicker } from "antd";

import { SearchIcon } from "@/assets/icons";
import { PencilIcon, TrashIcon } from "@/assets/icons/actions";

import { showConfirmBox, useTableSearch } from "@/utils";
import { useSyncDbQuery, useCommonDelete } from "@/queries";

import { UserContext } from "@/contexts/UserContext";
import { SearchBar } from "@/components/SearchBar";

import CreateAnnouncementModal from "@/modals/hrms/CreateAnnouncement";

const { Item } = Form;
const { Title } = Typography;

export default function Page() {
  const t = useTranslations("announcement");
  const { permissions } = useContext(UserContext);
  const { mutate } = useCommonDelete("Announcement");
  const { data, isLoading } = useSyncDbQuery("Announcement");
  const { setRecords, filteredData, isSearchLoading, setQueryValue } =
    useTableSearch(["ann_date", "description"]);

  const [modelData, setModelData] = useState(null);
  const [isModelOpen, setIsModelOpen] = useState(false);

  useEffect(() => {
    setRecords(data?.data || []);
  }, [data, setRecords]);

  useEffect(() => {
    if (!permissions.includes("announcement-view"))
      redirect("/hrms/add-employee");
  }, [permissions]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>{t("Manage Announcement")}</Title>

        {permissions.includes("announcement-add") && (
          <div className="flex items-center gap-3">
            <Button type="primary" onClick={() => setIsModelOpen(true)}>
              {t("Create")}
            </Button>
          </div>
        )}
      </div>

      <div>
        <Form layout="vertical">
          <div className="flex gap-4">
            <Item label={t("From Date")}>
              <DatePicker />
            </Item>

            <Item label={t("To Date")}>
              <DatePicker />
            </Item>

            <div className="pt-7">
              <Button type="primary" size="small">
                <span className="[&_svg]:w-5">
                  <SearchIcon />
                </span>
                <span>{t("Search")}</span>
              </Button>
            </div>
          </div>
        </Form>
      </div>

      <div>
        <SearchBar
          setQueryValue={setQueryValue}
          isSearchLoading={isSearchLoading}
        />
      </div>

      <Table
        bordered
        rowId="id"
        loading={isLoading}
        className="mt-3 border-[#dfe0e1]"
        columns={[
          {
            title: t("Date"),
            dataIndex: "ann_date",
            sorter: (a, b) => String(a.ann_date).localeCompare(b.ann_date),
          },
          {
            title: t("Announcement"),
            dataIndex: "description",
            sorter: (a, b) =>
              String(a.description).localeCompare(b.description),
          },
          permissions.includes("announcement-edit")
            ? {
                key: "edit",
                title: t("Edit"),
                dataIndex: "edit",
                render: (_, item) => (
                  <Button
                    size="small"
                    type="primary"
                    icon={<PencilIcon />}
                    onClick={() => {
                      setModelData(item);
                      setIsModelOpen(true);
                    }}
                  >
                    {t("Edit")}
                  </Button>
                ),
              }
            : null,
          permissions.includes("announcement-delete")
            ? {
                key: "delete",
                title: t("Delete"),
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
                    {t("Delete")}
                  </Button>
                ),
              }
            : null,
        ].filter((item) => !!item)}
        dataSource={filteredData || []}
        pagination={{
          pageSize: 10,
          hideOnSinglePage: true,
          pageSizeOptions: [10, 25, 50, 100],
          showTotal: (total, range) =>
            `Showing ${range[0]}-${range[1]} of ${total} data`,
        }}
      />

      <CreateAnnouncementModal
        data={modelData}
        open={isModelOpen}
        onClose={() => {
          setModelData(null);
          setIsModelOpen(false);
        }}
      />
    </div>
  );
}
