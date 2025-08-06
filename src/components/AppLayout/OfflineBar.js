import { useOnlineStatus } from "@/utils/useOnlineStatus";

export function OfflineBar() {
  const { isOnline } = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="bg-[#dc3912] text-white text-center font-semibold text-sm py-1">
      <h1>You are offline!</h1>
    </div>
  );
}
