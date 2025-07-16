"use client";

import { LogoutIcon, ChangePasswordIcon } from "@/assets/icons";

import MenuItem from "./MenuItem";
import LanguageSwitcher from "./LanguageSwitcher";
import MenuItemSeparator from "./MenuItemSeparator";
import UserAndVersionInfo from "./UserAndVersionInfo";

import menuItems from "./items.js";

export function Sidebar() {
  const pageId = "settings";

  const pageWiseMenuItems =
    menuItems.find((item) => item.pageId === pageId)?.items || [];

  return (
    <div className="w-[228px] border-r border-[#dfe0e1] bg-[#f8f9fa] text-[#414141]">
      <div className="pt-2">
        {pageWiseMenuItems.map((item) => (
          <MenuItem key={item.label} {...item} />
        ))}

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
