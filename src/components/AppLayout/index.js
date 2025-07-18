import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col border-[#dfdfdf]">
      <Header />
      <div className="flex grow">
        <Sidebar />
        <div
          className="grow py-6 px-12"
          style={{ width: "calc(100% - 229px)" }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
