export default function AppLayout({ children }) {
  return (
    <div>
      <div>Header</div>
      <div className="flex">
        <div>Sidebar</div>
        <div className="grow">{children}</div>
      </div>
    </div>
  );
}
