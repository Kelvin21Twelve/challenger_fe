import { useMe } from "@/queries";

import MenuItemSeparator from "./MenuItemSeparator";

export default function UserAndVersionInfo() {
  const { data } = useMe();
  const { success: information } = data || {};
  const { name, email } = information || {};

  return (
    <div className="font-medium text-center text-sm pb-5">
      <div>
        <span>User:</span>
        <span className="capitalize ml-1">{name || "-"}</span>
      </div>
      <div>{email || "-"}</div>
      <MenuItemSeparator />
      <div>Version 4.7: April-2025</div>
    </div>
  );
}
