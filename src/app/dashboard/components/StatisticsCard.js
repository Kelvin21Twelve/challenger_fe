import { Card } from "./Card";

export function StatisticsCard() {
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

  return (
    <div className="grid grid-cols-4 gap-8">
      {items.map((item) => (
        <Card key={item.label} {...item} />
      ))}
    </div>
  );
}
