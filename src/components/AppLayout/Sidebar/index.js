"use client";

import { LogoutIcon, ChangePasswordIcon } from "@/assets/icons";

import MenuItem from "./MenuItem";
import LanguageSwitcher from "./LanguageSwitcher";
import MenuItemSeparator from "./MenuItemSeparator";
import UserAndVersionInfo from "./UserAndVersionInfo";

export function Sidebar() {
  return (
    <div className="w-[228px] border-r border-[#dfe0e1] bg-[#f8f9fa] min-h-full text-[#414141]">
      <div>
        <div>Sidebar</div>
        <div className="-my-3">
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
