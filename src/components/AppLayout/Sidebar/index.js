"use client";

import { usePathname } from "next/navigation";

import { LogoutIcon, ChangePasswordIcon } from "@/assets/icons";

import MenuItem from "./MenuItem";
import JobActions from "./JobActions";
import LanguageSwitcher from "./LanguageSwitcher";
import MenuItemSeparator from "./MenuItemSeparator";
import UserAndVersionInfo from "./UserAndVersionInfo";

import menuItems from "./items";

export function Sidebar() {
  const pageId = usePathname();

  const pageWiseMenu = menuItems.find((item) => pageId.includes(item.pageId));
  const { items = [] } = pageWiseMenu || {};

  return (
    <div className="w-[229px] border-r border-[#dfe0e1] bg-[#f8f9fa] text-[#414141]">
      <div className="pt-2">
        <div key={pageId}>
          {items.map((item) => (
            <MenuItem
              isActive={pageId === item.href}
              key={item.label + pageId}
              {...item}
            />
          ))}
        </div>

        {pageId === "/jobs" && <JobActions />}

        <div className="-my-2">
          <MenuItemSeparator />
        </div>
        <MenuItem label="Change Password" icon={<ChangePasswordIcon />} />
        <MenuItem label="Logout" icon={<LogoutIcon />} />
        <LanguageSwitcher />
      </div>
      <UserAndVersionInfo />
    </div>
  );
}
