"use client";

import Swal from "sweetalert2";
import { useContext } from "react";
import { usePathname, redirect } from "next/navigation";

import { LogoutIcon, ChangePasswordIcon } from "@/assets/icons";

import { ModelContext, ACTIONS } from "@/contexts/ModelContexts";

import MenuItem from "./MenuItem";
import JobActions from "./JobActions";
import LanguageSwitcher from "./LanguageSwitcher";
import MenuItemSeparator from "./MenuItemSeparator";
import UserAndVersionInfo from "./UserAndVersionInfo";

import menuItems from "./items";

export function Sidebar() {
  const pageId = usePathname();
  const [_, dispatch] = useContext(ModelContext);

  const pageWiseMenu = menuItems.find((item) => pageId.includes(item.pageId));
  const { items = [] } = pageWiseMenu || {};

  const handleLogout = async () => {
    const { isConfirmed } = await Swal.fire({
      icon: "warning",
      showCancelButton: true,
      cancelButtonText: "Cancel",
      confirmButtonText: "Logout!",
      confirmButtonColor: "#007bff",
      cancelButtonColor: "rgb(221, 51, 51)",
      title: "Are you sure you want to logout?",
    });

    if (isConfirmed) {
      localStorage.clear();
      redirect("/login");
    }
  };

  return (
    <div className="w-[229px] border-r border-[#dfe0e1] bg-[#f8f9fa] text-[#414141]">
      <div className="pt-2">
        <div key={pageId}>
          {items.map((item) => (
            <MenuItem
              {...item}
              key={item.label + pageId}
              isActive={pageId === item.href}
              onClick={() => dispatch({ type: item.action })}
            />
          ))}
        </div>

        {pageId === "/jobs" && <JobActions />}

        <div className="-my-2">
          <MenuItemSeparator />
        </div>

        <MenuItem
          href="#"
          label="Change Password"
          icon={<ChangePasswordIcon />}
          onClick={() =>
            dispatch({ type: ACTIONS.toggleIsChangePasswordModalOpen })
          }
        />

        <MenuItem
          href="#"
          label="Logout"
          icon={<LogoutIcon />}
          onClick={handleLogout}
        />
        <LanguageSwitcher />
      </div>
      <UserAndVersionInfo />
    </div>
  );
}
