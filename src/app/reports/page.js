"use client";

import { Typography, Button } from "antd";

import { PrintIcon } from "@/assets/icons/actions";

const { Title } = Typography;

const items = [
  {
    id: 1,
    label: "Customer Details",
    description:
      "The “Customer Report” is related to the customer details like the Customer Name, Civil ID, Nationality and Mobile No.",
    actions: (
      <Button type="primary">
        <PrintIcon />
      </Button>
    ),
  },
  {
    id: 2,
    label: "Job Cards",
    description:
      "The “Job Card Report “ related to the particular job card is assigned to the vehicle which type of the spare parts are used and the customer name and total amount this kind of details are displayed.",
    actions: (
      <Button type="primary">
        <select className="text-xs bg-[#267ff8] hover:bg-[#4f9eff]">
          <option>All</option>
          <option>Posted</option>
          <option>Unposted</option>
          <option>Cancelled</option>
          <option>Labours</option>
        </select>
        <PrintIcon />
      </Button>
    ),
  },
  {
    id: 3,
    label: "Spare Parts Sales",
    description:
      "The “Spare Parts Sales”contains the selling information regarding the spare parts.",
    actions: (
      <Button type="primary">
        <select className="text-xs bg-[#267ff8] hover:bg-[#4f9eff]">
          <option value="allspsales">All</option>
          <option value="with_job_card">With Job Card</option>
          <option value="without_job_card">Without Job Card</option>
        </select>
        <PrintIcon />
      </Button>
    ),
  },
  {
    id: 4,
    label: "Payment Report",
    description:
      "The “Payment report” is related to the employee details like the Employee Name, Type, Amount, Payment date.",
    actions: (
      <Button type="primary">
        <select className="text-xs bg-[#267ff8] hover:bg-[#4f9eff]">
          <option value="daily_details">Daily Details</option>
          <option value="daily_summery">Daily Summary</option>
        </select>
        <PrintIcon />
      </Button>
    ),
  },
  {
    id: 5,
    label: "Spare Parts Purchase",
    description:
      "The “Spare Parts Purchase”contains the purchase information regarding the spare parts.",
    actions: (
      <Button type="primary">
        <select className="text-xs bg-[#267ff8] hover:bg-[#4f9eff]">
          <option value="all_sp_part_purchase">All</option>
          <option value="post_sp_part_purchase">Posted</option>
          <option value="unpost_sp_part_purchase">Unposted</option>
        </select>
        <PrintIcon />
      </Button>
    ),
  },
  {
    id: 6,
    label: "Employees Target Report",
    description:
      "The “Employees Target Report” is related to the employee target.",
    actions: (
      <Button type="primary">
        <PrintIcon />
      </Button>
    ),
  },
  {
    id: 7,
    label: "End Of Day",
    description:
      "The “End of the day report” is related to the customer details like the shift date, Employee name, Payment type and Amount.",
    actions: (
      <Button type="primary">
        <PrintIcon />
      </Button>
    ),
  },
  {
    id: 8,
    label: "Spare Parts Net Profit",
    description:
      "The “Spare Parts Net Profit”contains the information regarding the spare parts profit.",
    actions: (
      <Button type="primary">
        <PrintIcon />
      </Button>
    ),
  },
  {
    id: 9,
    label: "Inventory",
    description:
      "The “Inventory” it contains the information regarding to the Used spare parts as well New spare parts of the Item code, Name of the spare parts, Balance and Availability.",
    actions: (
      <Button type="primary">
        <PrintIcon />
      </Button>
    ),
  },
  {
    id: 10,
    label: "Supplier",
    description:
      "The Supplier it contains the information regarding to the Used spare parts as well New spare parts of the supplier, Name of the spare parts, Balance and Availability.",
    actions: (
      <Button type="primary">
        <PrintIcon />
      </Button>
    ),
  },
  {
    id: 11,
    label: "Expense Report",
    description:
      "Make expense reporting for employees a cinch. They can create expense reports with all the important details they need. Download expense report PDFs, and streamline the reporting process with report types.",
    actions: (
      <Button type="primary">
        <PrintIcon />
      </Button>
    ),
  },
];

function Card({ item }) {
  return (
    <div className="shadow-lg bg-white p-5 rounded-lg">
      <div className="text-xl font-medium">{item.label}</div>
      <div className="text-sm pt-2">{item.description}</div>
      <div className="pt-4">{item.actions}</div>
    </div>
  );
}

export default function Page() {
  return (
    <div>
      <Title level={2}>Reports</Title>

      <div className="grid grid-cols-4 gap-6 flex-wrap pt-2">
        {items.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
