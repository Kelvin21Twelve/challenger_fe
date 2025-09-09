import { useTranslations } from "next-intl";
import { useQueryClient } from "@tanstack/react-query";
import { useState, useEffect, useContext } from "react";
import { Table, Button, Input, Select, Form } from "antd";

import {
  PlusIcon,
  TrashIcon,
  PencilIcon,
  RoundTickIcon,
} from "@/assets/icons/actions";

import { showConfirmBox } from "@/utils";
import {
  useCommonDelete,
  useAddJobCardLabour,
  useGetJobCardLabours,
  useInsertLabourDiscount,
  useGetJobCardLabourList,
} from "@/queries";

import { UserContext } from "@/contexts/UserContext";

import { updateCommonJobCardCalculation } from "./common";

import FiledSet from "@/components/FiledSet";

import UpdateLabourModal from "./UpdateLabourModal";

const { Item, useForm, useWatch } = Form;

function LabourForm({ onClickAddNew, carType, jobId, refetchFlag }) {
  const t = useTranslations("modals");
  const queryClient = useQueryClient();

  const { permissions } = useContext(UserContext);

  const [form] = useForm();
  const selectedId = useWatch("labour", form);

  const {
    mutate,
    isError,
    isSuccess,
    isPending,
    data: response,
  } = useAddJobCardLabour();
  const isLoading = isPending && !isSuccess && !isError;

  const {
    data: laboursDropdownList,
    isLoading: laboursDropdownListLoading,
    refetch,
  } = useGetJobCardLabourList(carType);

  useEffect(() => {
    if (refetchFlag) refetch();
  }, [refetch, refetchFlag]);

  useEffect(() => {
    if (selectedId) {
      form.setFieldValue(
        "price",
        laboursDropdownList?.find((item) => item.id === selectedId)?.price ||
          "",
      );
    }
  }, [form, laboursDropdownList, selectedId]);

  useEffect(() => {
    if (response?.success) {
      form.resetFields();
    }
  }, [form, response]);

  useEffect(() => {
    if (response?.success) {
      updateCommonJobCardCalculation(queryClient, response?.used_part_calc);
    }
  }, [queryClient, response]);

  return (
    <Form form={form} onFinish={mutate} disabled={isLoading}>
      <div className="flex items-start gap-4 justify-between pb-4">
        <div className="inline-flex gap-4">
          <Item name="job_id" initialValue={jobId} hidden />
          <Item
            name="labour"
            rules={[{ required: true, message: t("This field is required") }]}
          >
            <Select
              showSearch
              allowClear
              className="min-w-64"
              placeholder={t("Select Labour")}
              loading={laboursDropdownListLoading}
              options={laboursDropdownList?.map((item) => ({
                value: item.id,
                label: item.name,
              }))}
              filterOption={(input = "", { label = "" } = {}) =>
                label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Item>
          <Item
            name="price"
            rules={[
              { required: true, message: t("This field is required") },
              {
                validator: (_, value) => {
                  const isValid = value > 0;
                  return isValid
                    ? Promise.resolve()
                    : Promise.reject(new Error(""));
                },
                message: t("Please enter valid price"),
              },
            ]}
          >
            <Input placeholder={t("Price")} />
          </Item>
        </div>
        <div className="inline-flex gap-2">
          {permissions.includes("customers-labour-add") && (
            <Button
              type="primary"
              htmlType="submit"
              iconPosition="end"
              loading={isLoading}
              disabled={isLoading}
            >
              {t("Add")}
            </Button>
          )}

          <Button type="primary" onClick={onClickAddNew}>
            <PlusIcon />
          </Button>
        </div>
      </div>
    </Form>
  );
}

export default function JobCardLabours({
  jobId,
  carType,
  discount,
  refetchFlag,
  calculations,
  onClickAddNew,
}) {
  const queryClient = useQueryClient();
  const t = useTranslations("modals");
  const [form] = useForm();

  const { data, isLoading } = useGetJobCardLabours(jobId);
  const {
    isError,
    isPending,
    isSuccess,
    mutate: submitDiscount,
  } = useInsertLabourDiscount();
  const isDiscountSubmitting = isPending && !isSuccess && !isError;
  const { mutate, data: response } = useCommonDelete("CustomersLabour");

  const [deleteId, setDeleteId] = useState(null);
  const [editData, setEditData] = useState(null);

  const filteredData = data?.data || [];

  const total = filteredData.reduce(
    (acc, { quantity, price }) => acc + Number(quantity) * Number(price),
    0,
  );

  const discountedAmount = (total * discount) / 100;
  const discountedTotal = total - discountedAmount;

  const handleDiscountSubmit = async () => {
    const { grand_total, balance } = calculations || {};
    const { discount } = form.getFieldsValue();
    const discountedAmount = (total * discount) / 100;

    submitDiscount({
      job_id: jobId,
      disc: discount,
      balance: balance,
      grand_totl: grand_total,
      lbr_disc: discountedAmount,
      minus_count: discountedTotal,
    });
  };

  useEffect(() => {
    if (deleteId) mutate(deleteId);
  }, [deleteId, mutate]);

  useEffect(() => {
    if (response?.success) {
      queryClient.setQueryData(
        ["get-job-card-labours-invoices", jobId],
        (oldData) => ({
          data: oldData?.data?.filter?.((item) => item.id !== deleteId),
        }),
      );

      setDeleteId(null);
    }
  }, [deleteId, jobId, queryClient, response]);

  useEffect(() => {
    form.setFieldValue("discount", discount);
  }, [discount, form]);

  useEffect(() => {
    if (response?.success) {
      updateCommonJobCardCalculation(queryClient, response?.used_part_calc);
    }
  }, [queryClient, response]);

  return (
    <FiledSet label={t("Labours")}>
      <div className="py-1">
        <LabourForm
          jobId={jobId}
          carType={carType}
          refetchFlag={refetchFlag}
          onClickAddNew={onClickAddNew}
        />

        <Table
          rowId="id"
          columns={[
            {
              key: "labour_name",
              title: "Item Name",
              dataIndex: "labour_name",
              sorter: (a, b) =>
                String(a.labour_name).localeCompare(b.labour_name),
            },
            {
              width: 120,
              key: "quantity",
              title: "Quantity",
              dataIndex: "quantity",
              sorter: (a, b) => Number(a.quantity) - Number(b.quantity),
            },
            {
              width: 120,
              key: "price",
              title: "Price",
              dataIndex: "price",
              sorter: (a, b) => Number(a.price) - Number(b.price),
            },
            {
              width: 100,
              key: "delete",
              title: "Action",
              dataIndex: "delete",
              render: (_, item) => (
                <div className="flex gap-1">
                  <Button
                    size="small"
                    type="primary"
                    icon={<PencilIcon />}
                    onClick={() => setEditData(item)}
                  />
                  <Button
                    danger
                    size="small"
                    type="primary"
                    icon={<TrashIcon />}
                    onClick={() =>
                      showConfirmBox().then(
                        ({ isConfirmed }) =>
                          isConfirmed && setDeleteId(item.id),
                      )
                    }
                  />
                </div>
              ),
            },
          ].map((item) => ({
            ...item,
            title: t(item.title),
          }))}
          bordered
          size="small"
          pagination={false}
          scroll={{ y: 222 }}
          loading={isLoading}
          dataSource={filteredData}
          className="border-[#dfe0e1]"
        />

        <Form
          form={form}
          onFinish={handleDiscountSubmit}
          disabled={isDiscountSubmitting || discount > 0}
        >
          <div className="flex justify-between py-8 gap-8">
            <div className="text-[#ff0000] font-bold">
              {discount === 0 &&
                t("Labour discount should be greater 0% or less then 10%")}
            </div>
            <div className="inline-flex items-center gap-4">
              <div className="whitespace-nowrap font-semibold">
                {t("Labour discount:")}
              </div>
              <Item
                name="discount"
                noStyle
                rules={[
                  { required: true, message: t("This field is required") },
                  {
                    validator: (_, value) => {
                      const isValid = value > 0 && value <= 10;
                      if (isValid) return Promise.resolve();
                      return Promise.reject(new Error(""));
                    },
                  },
                ]}
              >
                <Input
                  min={0}
                  max={10}
                  step={0.1}
                  type="number"
                  defaultValue={0}
                  placeholder="0.0"
                />
              </Item>

              {discount === 0 && (
                <Button
                  size="small"
                  type="primary"
                  htmlType="submit"
                  className="!bg-[#28a745] [&_svg]:!h-5"
                >
                  <RoundTickIcon />
                </Button>
              )}
            </div>
          </div>
        </Form>

        <div className="flex justify-end">
          <div className="flex items-center gap-2">
            <div className="font-bold pr-2 leading-none">{t("Total:")}</div>
            <Input value={discountedTotal} disabled />
          </div>
        </div>
      </div>

      <UpdateLabourModal
        data={editData}
        open={!!editData}
        onClose={() => setEditData(null)}
      />
    </FiledSet>
  );
}
