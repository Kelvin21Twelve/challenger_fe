import {
  HomeIcon,
  FileIcon,
  UserIcon,
  CarsIcon,
  PrintIcon,
  RightArrowIcon,
} from "@/assets/icons/sidebar";

import { ACTIONS } from "@/contexts/ModelContexts";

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
        href: "/dashboard",
        label: "Dashboard",
        icon: <HomeIcon />,
      },
      {
        href: "/dashboard/complete-jobs",
        label: "Complete Jobs",
        icon: <FileIcon />,
      },
      {
        href: "/dashboard/cab-history",
        label: "Cab History",
        icon: <FileIcon />,
      },
    ],
  },
  {
    pageId: "jobs",
    items: [
      {
        href: "/jobs",
        label: "Manage Jobs",
        icon: <HomeIcon />,
      },
      {
        href: "/jobs/complete-jobs",
        label: "Complete Jobs",
        icon: <FileIcon />,
      },
    ],
  },
  {
    pageId: "memo",
    items: [
      {
        href: "/memo",
        label: "Manage Memo",
        icon: <UserIcon />,
      },
    ],
  },
  {
    pageId: "cars",
    items: [
      {
        href: "/cars",
        label: "Manage Cars",
        icon: <CarsIcon />,
      },
    ],
  },
  {
    pageId: "inventory",
    items: [
      { label: "Used Spare Parts", href: "/inventory/used-spare-parts" },
      { label: "New Spare Parts", href: "/inventory/new-spare-parts" },
      { label: "Spare Parts", isLabel: true },
      { label: "Spare Parts Return", href: "/inventory/spare-parts-return" },
      { label: "Spare Parts Purchase", isLabel: true },
      {
        label: "Spare Parts Purchase",
        href: "/inventory/spare-parts-purchase",
      },
      { label: "Purchase Return", isLabel: true },
      { label: "Purchase Return", href: "/inventory/purchase-return" },
    ].map((item) => ({
      ...item,
      icon: !item.isLabel ? <RightArrowIcon /> : null,
    })),
  },
  {
    pageId: "accounting",
    items: [
      {
        label: "Accounts",
        isLabel: true,
        hasBorder: true,
        hasPadding: true,
      },
      { label: "Tree of Accounts", href: "/accounting/tree-of-accounts" },
      { label: "Account Statement", isLabel: true },
      {
        label: "Print Account Statement",
        href: "/accounting/print-account-statement",
      },
      { label: "General Ledger", isLabel: true },
      { label: "General Ledger", href: "/accounting/general-ledger" },
      { label: "Supplier Payment", isLabel: true },
      { label: "Supplier Payment", href: "/accounting/supplier-payment" },
      { label: "Post Invoices", isLabel: true },
      { label: "Posting Invoices", href: "/accounting/posting-invoices" },
      { label: "Expense", isLabel: true },
      { label: "User Expense", href: "/accounting/user-expense" },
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
      { label: "Add Employee", href: "/hrms/add-employee" },
      {
        label: "Manage Payroll",
        isLabel: true,
        hasBorder: true,
        hasPadding: true,
      },
      {
        href: "/hrms/generate-payroll",
        label: "Generate Payroll",
      },

      {
        label: "Manage HRMS",
        isLabel: true,
        hasBorder: true,
        hasPadding: true,
      },
      { label: "Announcement", href: "/hrms/announcement" },
      { label: "Holidays", href: "/hrms/holidays" },
    ].map((item) => ({
      ...item,
      icon: !item.isLabel ? <RightArrowIcon /> : null,
    })),
  },
  {
    pageId: "customers",
    items: [
      {
        href: "/customers",
        label: "Manage Customers",
        icon: <UserIcon />,
      },
    ],
  },
  {
    pageId: "reports",
    items: [
      {
        href: "/reports",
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
      { label: "Manage Make", href: "/settings/make" },
      { label: "Manage Model", href: "/settings/model" },
      { label: "Manage Engine Type", href: "/settings/engine-type" },
      {
        label: "Manage Color",
        href: "/settings/color",
      },
      {
        label: "Manage Nationality",
        href: "/settings/nationality",
      },
      {
        label: "Manage Visa Type",
        href: "/settings/visa-type",
      },
      {
        label: "Manage Vacation Type",
        href: "/settings/vacation-type",
      },
      {
        label: "Manage Labours",
        href: "/settings/labour",
      },
      {
        label: "Manage Service Type",
        href: "/settings/service-type",
      },
      {
        label: "Manage Supplier",
        href: "/settings/supplier",
      },
      {
        label: "Manage Agencies",
        href: "/settings/agencies",
      },
      {
        label: "Manage Job Title",
        href: "/settings/job-title",
      },
      {
        label: "Manage Brand",
        href: "/settings/brand",
      },
      {
        label: "Manage Invoice Type",
        href: "/settings/invoice-type",
      },
      {
        label: "Manage Expense Type",
        href: "/settings/expense-type",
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
        href: "/settings/system-users",
      },
      {
        label: "Department",
        href: "/settings/department",
      },
      {
        href: "#",
        label: "Clear Inventory",
        action: ACTIONS.clearInventoryAction,
      },
      {
        href: "#",
        label: "Reset system to default",
        action: ACTIONS.resetSystemToDefaultAction,
      },
    ].map((item) => ({
      ...item,
      icon: !item.isLabel ? <RightArrowIcon /> : null,
    })),
  },
];

export default menuItems;
