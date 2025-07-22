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
      <JobCardDetailsModal open={true} onClose={() => {}} />
    </div>
  );
}
