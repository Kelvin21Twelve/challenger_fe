import MenuItemSeparator from "./MenuItemSeparator";

export default function UserAndVersionInfo() {
  return (
    <div className="font-medium text-center text-sm pb-5">
      <div>User: Admin</div>
      <div>demo@demo.com</div>
      <MenuItemSeparator />
      <div>Version 4.7: April-2025</div>
    </div>
  );
}
