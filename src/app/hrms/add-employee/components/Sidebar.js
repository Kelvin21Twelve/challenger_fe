import { Button } from "antd";

export function Sidebar({ onAction }) {
  return (
    <div className="flex flex-col gap-1 w-48">
      <div className="border rounded h-28 mb-4 border-[#e5e5e5]" />

      <Button
        className="!bg-[#6c757d] !rounded-bl-none !rounded-br-none"
        onClick={() => onAction("additions")}
        type="primary"
        block
      >
        Additions
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={() => onAction("deductions")}
        type="primary"
        block
      >
        Deductions
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={() => onAction("vacations")}
        type="primary"
        block
      >
        Vacations
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={() => onAction("excuses")}
        type="primary"
        block
      >
        Excuses
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={() => onAction("absences")}
        type="primary"
        block
      >
        Absences
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={() => onAction("warnings")}
        type="primary"
        block
      >
        Warnings
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={() => onAction("salaryRel")}
        type="primary"
        block
      >
        Salary Rel
      </Button>
    </div>
  );
}
