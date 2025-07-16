import {
  HomeIcon,
  FileIcon,
  UserIcon,
  CarsIcon,
  PrintIcon,
  RightArrowIcon,
} from "@/assets/icons/sidebar";

export const pageIds = [
  "dashboard",
  "jobs",
  "memo",
  "cars",
  "inventory",
  "accounts",
  "hrms",
  "customers",
  "reports",
  "settings",
];

const menuItems = [
  {
    pageId: "dashboard",
    items: [
      {
        label: "Dashboard",
        icon: <HomeIcon />,
      },
      {
        label: "Complete Jobs",
        icon: <FileIcon />,
      },
      {
        label: "Cab History",
        icon: <FileIcon />,
      },
    ],
  },
  {
    pageId: "jobs",
    items: [
      {
        label: "Manage Jobs",
        icon: <HomeIcon />,
      },
      {
        label: "Complete Jobs",
        icon: <FileIcon />,
      },
    ],
  },
  {
    pageId: "memo",
    items: [
      {
        label: "Manage Memo",
        icon: <UserIcon />,
      },
    ],
  },
  {
    pageId: "cars",
    items: [
      {
        label: "Manage Cars",
        icon: <CarsIcon />,
      },
    ],
  },
  {
    pageId: "inventory",
    items: [
      { label: "Used Spare Parts" },
      { label: "New Spare Parts" },
      { label: "Spare Parts", isLabel: true },
      { label: "Spare Parts Return" },
      { label: "Spare Parts Purchase", isLabel: true },
      { label: "Spare Parts Purchase" },
      { label: "Purchase Return", isLabel: true },
      { label: "Purchase Return" },
    ].map((item) => ({
      ...item,
      icon: !item.isLabel ? <RightArrowIcon /> : null,
    })),
  },
  {
    pageId: "accounts",
    items: [
      {
        label: "Accounts",
        isLabel: true,
        hasBorder: true,
        hasPadding: true,
      },
      { label: "Tree of Accounts" },
      { label: "Account Statement", isLabel: true },
      { label: "Print Account Statement" },
      { label: "General Ledger", isLabel: true },
      { label: "General Ledger" },
      { label: "Supplier Payment", isLabel: true },
      { label: "Supplier Payment" },
      { label: "Post Invoices", isLabel: true },
      { label: "Post Invoices" },
      { label: "Expense", isLabel: true },
      { label: "User Expense" },
    ].map((item) => ({
      ...item,
      icon: !item.isLabel ? <RightArrowIcon /> : null,
    })),
  },
  {
    pageId: "hrms",
    items: [
      {
        label: "Manage Employee",
        isLabel: true,
        hasBorder: true,
        hasPadding: true,
      },
      { label: "Add Employee" },
      {
        label: "Manage Payroll",
        isLabel: true,
        hasBorder: true,
        hasPadding: true,
      },
      { label: "Generate Payroll" },

      {
        label: "Manage HRMS",
        isLabel: true,
        hasBorder: true,
        hasPadding: true,
      },
      { label: "Announcement" },
      { label: "Holidays" },
    ].map((item) => ({
      ...item,
      icon: !item.isLabel ? <RightArrowIcon /> : null,
    })),
  },
  {
    pageId: "customers",
    items: [
      {
        label: "Manage Customers",
        icon: <UserIcon />,
      },
    ],
  },
  {
    pageId: "reports",
    items: [
      {
        label: "Reports",
        icon: <PrintIcon />,
      },
    ],
  },
  {
    pageId: "settings",
    items: [
      {
        label: "General Settings",
        isLabel: true,
        hasBorder: true,
        hasPadding: true,
      },
      { label: "Manage Make" },
      { label: "Manage Model" },
      { label: "Manage Engine Type" },
      {
        label: "Manage Color",
      },
      {
        label: "Manage Nationality",
      },
      {
        label: "Manage Visa Type",
      },
      {
        label: "Manage Vacation Type",
      },
      {
        label: "Manage Labours",
      },
      {
        label: "Manage Service Type",
      },
      {
        label: "Manage Supplier",
      },
      {
        label: "Manage Agencies",
      },
      {
        label: "Manage Job Title",
      },
      {
        label: "Manage Brand",
      },
      {
        label: "Manage Invoice Type",
      },
      {
        label: "Manage Expense Type",
      },
      {
        label: "Administration",
        isLabel: true,
        hasBorder: true,
        hasPadding: true,
        withSpaceAbove: true,
      },
      {
        label: "System User",
      },
      {
        label: "Department",
      },
      {
        label: "Clear Inventory",
      },
      {
        label: "Reset system to default",
      },
    ].map((item) => ({
      ...item,
      icon: !item.isLabel ? <RightArrowIcon /> : null,
    })),
  },
];

export default menuItems;
