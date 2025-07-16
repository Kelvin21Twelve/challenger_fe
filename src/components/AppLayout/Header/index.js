import Image from "next/image";
import { Badge } from "antd";

import {
  CarsIcon,
  HrmsIcon,
  JobsIcon,
  SyncDbIcon,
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

import Logo from "@/assets/images/logo.png";
import Mrafie from "@/assets/images/mrafie.png";

import HeaderItem from "./HeaderItem";

const headerItems = [
  {
    label: "Dashboard",
    icon: <DashboardIcon />,
  },
  {
    label: "Jobs",
    icon: <JobsIcon />,
  },
  {
    label: "Empty Jobs",
    icon: <JobsIcon />,
  },
  {
    label: "Spare Parts",
    icon: <SparePartsIcon />,
  },
  {
    label: "Memo",
    icon: <CustomersIcon />,
  },
  {
    label: "Cars",
    icon: <CarsIcon />,
  },
  {
    label: "Inventory",
    icon: <InventoryIcon />,
  },
  {
    label: "Accounting",
    icon: <AccountingIcon />,
  },
  {
    label: "HRMS",
    icon: <HrmsIcon />,
  },
  {
    label: "Customers",
    icon: <CustomersIcon />,
  },
  {
    label: "Reports",
    icon: <ReportsIcon />,
  },
  {
    label: "Settings",
    icon: <SettingsIcon />,
  },
  {
    label: "Search",
    icon: <SearchIcon />,
  },
  {
    label: "Sync DB",
    icon: <SyncDbIcon />,
  },
];

export function Header() {
  return (
    <div className="bg-[#267ff8] text-white flex shadow-lg sticky top-0 left-0 right-0">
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
          {headerItems.map((item, index) => (
            <HeaderItem
              key={index}
              icon={item.icon}
              text={item.label}
              isActive={index === 0}
            />
          ))}

          <button
            type="button"
            className="[&_svg]:h-[22px] w-[70px] flex justify-center cursor-pointer"
          >
            <Badge count={5} className="[&_sup]:!shadow !text-white">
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
