import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex grow">
        <Sidebar />
        <div className="grow p-6">{children}</div>
      </div>
    </div>
  );
}
