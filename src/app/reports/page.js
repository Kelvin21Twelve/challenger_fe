"use client";

import { useMemo, useState } from "react";
import { Typography, Button } from "antd";

import { PrintIcon } from "@/assets/icons/actions";

import ViewEmailModal from "@/modals/reports/ViewEmailModal";
import ReportsFromModal from "@/modals/reports/ReportsFromModal";
import ReportOptionModal from "@/modals/reports/ReportOptionModal";

const { Title } = Typography;

function Card({ item }) {
  return (
    <div className="shadow-lg bg-white p-5 rounded-lg border border-[#00000020]">
      <div className="text-xl font-medium">{item.label}</div>
      <div className="text-sm pt-2">{item.description}</div>
      <div className="pt-5">{item.actions}</div>
    </div>
  );
}

function OptionAndEmailAction({ options, onClick, defaultOption, id }) {
  const [selected, setSelected] = useState(defaultOption);

  return (
    <div className="inline-flex bg-[#007bff] text-white p-2.5 text-xs gap-2 rounded hover:shadow">
      <select
        onChange={setSelected}
        defaultValue={defaultOption}
        className="bg-inherit outline-none"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>

      <button
        type="button"
        className="cursor-pointer"
        onClick={() => onClick({ option: selected, id })}
      >
        <PrintIcon />
      </button>
    </div>
  );
}

export default function Page() {
  const [viewAndSendEmailModal, setViewAndSendEmailModal] = useState(null);
  const [supplierReportOpen, setSupplierReportOpen] = useState(false);
  const [expenseReportOpen, setExpenseReportOpen] = useState(false);
  const [reportsFromModal, setReportsFromModal] = useState("");

  const items = useMemo(
    () => [
      {
        id: 1,
        label: "Customer Details",

        viewEmailModule: "customer_details",
        viewFileEndpoint: "print_customer_details",

        sendEmailModule: "customer_detailsMail",
        sendEmailEndpoint: "mail_customer_details",

        description:
          "The “Customer Report” is related to the customer details like the Customer Name, Civil ID, Nationality and Mobile No.",
        actions: (
          <Button type="primary" onClick={() => setViewAndSendEmailModal(1)}>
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
          <OptionAndEmailAction
            id={2}
            defaultOption="All"
            onClick={setReportsFromModal}
            options={["All", "Posted", "Unposted", "Cancelled", "Labours"]}
          />
        ),
      },
      {
        id: 3,
        label: "Spare Parts Sales",
        description:
          "The “Spare Parts Sales”contains the selling information regarding the spare parts.",
        actions: (
          <OptionAndEmailAction
            id={3}
            defaultOption="All"
            onClick={setReportsFromModal}
            options={["All", "With Job Card", "Without Job Card"]}
          />
        ),
      },
      {
        id: 4,
        label: "Payment Report",
        description:
          "The “Payment report” is related to the employee details like the Employee Name, Type, Amount, Payment date.",
        actions: (
          <OptionAndEmailAction
            id={4}
            defaultOption="Daily Details"
            onClick={setReportsFromModal}
            options={["Daily Details", "Daily Summary"]}
          />
        ),
      },
      {
        id: 5,
        label: "Spare Parts Purchase",
        description:
          "The “Spare Parts Purchase”contains the purchase information regarding the spare parts.",
        actions: (
          <OptionAndEmailAction
            id={5}
            defaultOption="Daily Details"
            onClick={setReportsFromModal}
            options={["All", "Posted", "Un-Posted"]}
          />
        ),
      },
      {
        id: 6,
        label: "Employees Target Report",

        viewEmailModule: "users_target_report",
        viewFileEndpoint: "print_users_target_report",

        sendEmailModule: "users_target_reportMail",
        sendEmailEndpoint: "mail_users_target_report",

        description:
          "The “Employees Target Report” is related to the employee target.",
        actions: (
          <Button type="primary" onClick={() => setViewAndSendEmailModal(6)}>
            <PrintIcon />
          </Button>
        ),
      },
      {
        id: 7,
        label: "End Of Day",

        viewEmailModule: "end_of_day",
        viewFileEndpoint: "print_end_of_day",

        sendEmailModule: "mail_end_of_day",
        sendEmailEndpoint: "end_of_dayMail",

        description:
          "The “End of the day report” is related to the customer details like the shift date, Employee name, Payment type and Amount.",
        actions: (
          <Button type="primary" onClick={() => setViewAndSendEmailModal(7)}>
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
          <Button type="primary" onClick={() => setViewAndSendEmailModal(8)}>
            <PrintIcon />
          </Button>
        ),
      },
      {
        id: 9,
        label: "Inventory",

        viewEmailModule: "inventory",
        viewFileEndpoint: "print_inventory",

        sendEmailModule: "inventoryMail",
        sendEmailEndpoint: "mail_inventory",

        description:
          "The “Inventory” it contains the information regarding to the Used spare parts as well New spare parts of the Item code, Name of the spare parts, Balance and Availability.",
        actions: (
          <Button type="primary" onClick={() => setViewAndSendEmailModal(9)}>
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
          <Button type="primary" onClick={() => setSupplierReportOpen(true)}>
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
          <Button type="primary" onClick={() => setExpenseReportOpen(true)}>
            <PrintIcon />
          </Button>
        ),
      },
    ],
    [],
  );

  return (
    <div>
      <Title level={2}>Reports</Title>

      <div className="grid grid-cols-4 gap-8 flex-wrap pt-2">
        {items.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>

      <ReportsFromModal
        data={reportsFromModal}
        open={!!reportsFromModal}
        onClose={() => setReportsFromModal(null)}
        title={items.find((item) => item.id === reportsFromModal?.id)?.label}
      />

      <ViewEmailModal
        open={!!viewAndSendEmailModal}
        onClose={() => setViewAndSendEmailModal(null)}
        data={items.find((item) => item.id === viewAndSendEmailModal)}
      />

      <ReportOptionModal
        isSupplierReport
        open={supplierReportOpen}
        onClose={() => setSupplierReportOpen(false)}
      />

      <ReportOptionModal
        isExpenseReport
        open={expenseReportOpen}
        onClose={() => setExpenseReportOpen(false)}
      />
    </div>
  );
}
