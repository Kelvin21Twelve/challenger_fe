import { Button } from "antd";
import { useEffect } from "react";

import { PrintIcon } from "@/assets/icons/other";

import { usePrintCompleteJobDetails } from "@/queries";

function Actions({ jobId }) {
  const { mutate, data, reset } = usePrintCompleteJobDetails();

  useEffect(() => {
    if (data?.success) {
      window.open(data?.view);
      reset();
    }
  }, [jobId, data, reset]);

  return (
    <div className="flex items-center gap-0.5">
      <Button type="primary" onClick={() => mutate(jobId)}>
        <PrintIcon />
      </Button>
    </div>
  );
}

function Information({ calculation, overdue }) {
  const { grand_total, balance } = calculation || {};
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-lg font-bold">
      <div className="text-[#ff283c]">
        <span>Paid:</span>
        <span className="font-medium pl-4">{overdue}</span>
      </div>

      <div>
        <span>Balance:</span>
        <span className="font-medium pl-4">{balance}</span>
      </div>

      <div>
        <span>Total:</span>
        <span className="font-medium pl-4">{grand_total}</span>
      </div>
    </div>
  );
}

export default function ModalHeader({ calculation, overdue, jobId }) {
  return (
    <div className="grid grid-cols-3 items-start">
      <div className="text-3xl">Completed Job Card Details</div>
      <Actions jobId={jobId} />
      <Information calculation={calculation} overdue={overdue} />
    </div>
  );
}
