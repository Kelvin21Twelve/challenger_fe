import { Button } from "antd";

import { PrintIcon } from "@/assets/icons/other";

function Actions() {
  return (
    <div className="flex items-center gap-0.5">
      <Button type="primary">
        <PrintIcon />
      </Button>
    </div>
  );
}

function Information() {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-lg font-bold">
      <div>
        <span>Paid:</span> <span className="font-medium pl-4">0</span>
      </div>
      <div>
        <span>Total:</span> <span className="font-medium pl-4">545</span>
      </div>
      <div className="text-[#ff283c]">
        <span>Balance:</span> <span className="font-medium pl-4">495</span>
      </div>
    </div>
  );
}

export default function ModalHeader() {
  return (
    <div className="grid grid-cols-3 items-start">
      <div className="text-3xl">Completed Job Card Details</div>
      <Actions />
      <Information />
    </div>
  );
}
