"use client";

import { clsx } from "clsx";
import { Typography } from "antd";

import SearchCabModal from "@/modals/jobs/SearchCab";
import TransferCabModal from "@/modals/jobs/TransferCab";
import CreateJobCardModal from "@/modals/jobs/CreateJobCard";
import JobCardDetailsModal from "@/modals/jobs/JobCardDetails";

const { Title } = Typography;

function Card({ label, value, color }) {
  return (
    <div className="shadow-lg border rounded border-[#dfdfdf] py-6 px-5">
      <div className={clsx("uppercase font-bold text-sm pb-1", color)}>
        {label}
      </div>
      <div className="font-bold text-xl">{value}</div>
    </div>
  );
}

const items = [
  {
    color: "text-[#007bff]",
    label: "Customers",
    value: 49,
  },
  {
    color: "text-[#28a745]",
    label: "Customer Accounts",
    value: 49,
  },
  {
    color: "text-[#17a2b8]",
    label: "Total jobs",
    value: 49,
  },
  {
    color: "text-[#ffc107]",
    label: "Used Spare Parts",
    value: 49,
  },
  {
    color: "text-[#ffc107]",
    label: "New Spare Parts",
    value: 49,
  },
  {
    color: "text-[#007bff]",
    label: "Running",
    value: 49,
  },
  {
    color: "text-[#007bff]",
    label: "Delivery",
    value: 49,
  },
  {
    color: "text-[#007bff]",
    label: "Cancelled",
    value: 49,
  },
];

export default function Page() {
  return (
    <div>
      <Title level={2}>Manage Jobs</Title>
      <div className="grid grid-cols-4 gap-8">
        {items.map((item) => (
          <Card key={item.label} {...item} />
        ))}
      </div>

      <SearchCabModal open={false} onClose={() => {}} />
      <TransferCabModal open={false} onClose={() => {}} />
      <CreateJobCardModal open={false} onClose={() => {}} />
      <JobCardDetailsModal
        data={{
          id: 219,
          vehicle_id: "325",
          job_no: "76066",
          cab_no: 2,
          cust_name: "",
          cust_name_id: "",
          phone: "",
          plate_no: "102030",
          view: "Toyota",
          type: "Fj cruiser",
          view_type: "Toyota - Fj cruiser",
          model: "2015",
          color: "RED",
          agency: "ABC",
          status: "paid_wait",
          entry_date: "2023-04-17",
          entry_time: "11:33:25",
          kilo_meters: "654",
          approved: "yes",
          returned: "yes",
          warranty: "yes",
          warranty_days: "100",
          delivery_date: "2025-07-25",
          employee_responsible: null,
          notes: "test",
          requested_parts: "test",
          lock_card: 0,
          empty: false,
        }}
        open={true}
        onClose={() => {}}
      />
    </div>
  );
}
