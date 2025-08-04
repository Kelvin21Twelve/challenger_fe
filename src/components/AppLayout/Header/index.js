"use client";

import { Badge } from "antd";
import Image from "next/image";
import { useContext } from "react";
import { usePathname } from "next/navigation";

import {
  CarsIcon,
  HrmsIcon,
  JobsIcon,
  SearchIcon,
  ReportsIcon,
  SettingsIcon,
  InventoryIcon,
  DashboardIcon,
  CustomersIcon,
  SparePartsIcon,
  AccountingIcon,
  NotificationIcon,
} from "@/assets/icons";

import { ModelContext, ACTIONS } from "@/contexts/ModelContexts";

import Logo from "@/assets/images/logo.png";
import Mrafie from "@/assets/images/mrafie.png";

import HeaderItem from "./HeaderItem";

const headerItems = [
  {
    id: 1,
    path: "/dashboard",
    label: "Dashboard",
    icon: <DashboardIcon />,
  },
  {
    id: 2,
    path: "/jobs",
    label: "Jobs",
    icon: <JobsIcon />,
  },
  {
    id: 4,
    path: "#",
    label: "Spare Parts",
    icon: <SparePartsIcon />,
    action: ACTIONS.toggleSparePartsSalesFormModal,
  },
  {
    id: 5,
    path: "/memo",
    label: "Memo",
    icon: <CustomersIcon />,
  },
  {
    id: 6,
    path: "/cars",
    label: "Cars",
    icon: <CarsIcon />,
  },
  {
    id: 7,
    path: "/inventory",
    label: "Inventory",
    icon: <InventoryIcon />,
    subPath: "/used-spare-parts",
  },
  {
    id: 8,
    path: "/accounting",
    subPath: "/tree-of-accounts",
    label: "Accounting",
    icon: <AccountingIcon />,
  },
  {
    id: 9,
    path: "/hrms",
    subPath: "/add-employee",
    label: "HRMS",
    icon: <HrmsIcon />,
  },
  {
    id: 10,
    path: "/customers",
    label: "Customers",
    icon: <CustomersIcon />,
  },
  {
    id: 11,
    path: "/reports",
    label: "Reports",
    icon: <ReportsIcon />,
  },
  {
    id: 12,
    path: "/settings",
    subPath: "/make",
    label: "Settings",
    icon: <SettingsIcon />,
  },
  {
    id: 13,
    path: "#",
    label: "Search",
    icon: <SearchIcon />,
    action: ACTIONS.toggleIsSearchModalOpen,
  },
];

export function Header() {
  const [state, dispatch] = useContext(ModelContext);
  const pathName = usePathname();

  return (
    <div className="bg-[#267ff8] text-white flex shadow-lg z-10">
      <div className="inline-flex items-center gap-1.5 p-[14px] bg-[#1a6fe3] w-[228px]">
        <Image
          src={Logo}
          alt="Logo"
          width={100}
          height={100}
          style={{ width: 60 }}
        />
        <span className="text-[21px] font-semibold">Challenger</span>
      </div>

      <div className="grow">
        <div className="flex h-full items-center">
          {headerItems.map((item) => (
            <HeaderItem
              {...item}
              key={item.id}
              onClick={() => dispatch({ type: item.action })}
              isActive={item.path !== "#" && pathName.includes(item.path)}
            />
          ))}

          <button
            type="button"
            onClick={() =>
              dispatch({ type: ACTIONS.toggleNotificationModalOpen })
            }
            className="[&_svg]:h-[22px] w-[70px] flex justify-center cursor-pointer"
          >
            <Badge
              count={state.notificationCount}
              className="[&_sup]:!shadow !text-white"
            >
              <NotificationIcon />
            </Badge>
          </button>
        </div>
      </div>

      <div className="p-[14px] bg-[#1a6fe3]">
        <Image
          alt="Mrafie"
          src={Mrafie}
          width={100}
          height={100}
          style={{ width: 48 }}
        />
      </div>
    </div>
  );
}
