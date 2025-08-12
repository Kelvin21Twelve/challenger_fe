"use client";

import dayjs from "dayjs";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Table, Form, Button, Select, Typography, DatePicker } from "antd";

import { SearchIcon } from "@/assets/icons";

import { SearchBar } from "@/components/SearchBar";

import { useTableSearch } from "@/utils";
import { useSearchPastInvoice } from "@/queries";

const { Item } = Form;
const { Title } = Typography;

export default function Page() {
  const t = useTranslations("posting-invoices");
  const { mutate, data, isSuccess, isPending, isError } =
    useSearchPastInvoice();
  const isLoading = isPending && !isSuccess && !isError;

  const { setRecords, filteredData, isSearchLoading, setQueryValue } =
    useTableSearch(["job_no", "created_at", "id", "price"]);

  useEffect(() => {
    if (data?.data) setRecords(data?.data || []);
  }, [data, setRecords]);

  return (
    <div>
      <Title level={2}>{t("Posting Invoices Form")}</Title>

      <div className="pt-3">
        <Form
          layout="vertical"
          onFinish={(values) =>
            mutate({
              ...values,
              to_date: dayjs(values?.to_date).format("YYYY-MM-DD"),
              from_date: dayjs(values?.from_date).format("YYYY-MM-DD"),
            })
          }
        >
          <div className="flex items-start gap-5">
            <Item
              name="from_date"
              label={t("From Date")}
              rules={[{ required: true, message: t("This field is required") }]}
            >
              <DatePicker size="large" className="min-w-52" />
            </Item>

            <Item
              name="to_date"
              label={t("To Date")}
              rules={[{ required: true, message: t("This field is required") }]}
            >
              <DatePicker size="large" className="min-w-52" />
            </Item>

            <Item
              name="type"
              label={t("Type")}
              rules={[{ required: true, message: t("This field is required") }]}
            >
              <Select
                showSearch
                size="large"
                className="min-w-52"
                placeholder={t("Select Type")}
                filterOption={(input = "", { label = "" } = {}) =>
                  label.toLowerCase().includes(input.toLowerCase())
                }
                options={[
                  {
                    label: t("All"),
                    value: "All",
                  },
                  {
                    label: t("Job Cards"),
                    value: "Job_Cards",
                  },
                  {
                    label: t("Purchase"),
                    value: "Purchase",
                  },
                  {
                    label: t("Sales"),
                    value: "Sales",
                  },
                ]}
              />
            </Item>

            <div className="pt-8">
              <Button type="primary" size="small" htmlType="submit">
                <SearchIcon />
              </Button>
            </div>
          </div>
        </Form>
      </div>

      <div className="pb-3">
        <SearchBar
          setQueryValue={setQueryValue}
          isSearchLoading={isSearchLoading}
        />
      </div>

      <Table
        bordered
        rowId="id"
        loading={isLoading}
        className="border-[#dfe0e1]"
        columns={[
          {
            key: "job_no",
            title: t("Inv No"),
            dataIndex: "job_no",
            sorter: (a, b) => String(a.job_no).localeCompare(b.job_no),
            render: (_, item) =>
              item?.job_no || item?.inv_no || item?.job_id || "-",
          },
          {
            title: t("Date"),
            key: "created_at",
            dataIndex: "created_at",
            sorter: (a, b) => String(a.created_at).localeCompare(b.created_at),
          },
          {
            key: "id",
            title: t("Type"),
            dataIndex: "id",
            sorter: (a, b) => String(a.id).localeCompare(b.id),
            render: (_, item) => item.type || item.inv_type || "-",
          },
          {
            key: "price",
            title: t("Amount"),
            dataIndex: "price",
            sorter: (a, b) =>
              String(a.price || a.total_amt).localeCompare(
                b.price || b.total_amt,
              ),
            render: (_, item) => item.price || item.total_amt || "-",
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
    </div>
  );
}
