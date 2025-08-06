import { Button } from "antd";

export default function Page() {
  return (
    <div>
      <div>Oops! You do not have permission to access this page.</div>
      <div>Kindly contact the administrator.</div>
      <Button className="mt-2" type="primary">
        Go back to home
      </Button>
    </div>
  );
}
