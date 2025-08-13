import { Button } from "antd";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { CarsIcon } from "@/assets/icons/sidebar";
import { DollarIcon, PrintIcon } from "@/assets/icons/other";

import { useJobCardPrint } from "@/queries";

function Actions({ onClickCar, onClickCustomer, onClickPayments }) {
  const { mutate, data } = useJobCardPrint();

  useEffect(() => {
    if (data?.view) window.open(data?.view || "");
  }, [data]);

  return (
    <div className="inline-flex">
      <div className="inline-flex items-center gap-0.5 !rounded overflow-hidden">
        <Button
          type="primary"
          className="[&_svg]:w-5 !rounded-none"
          onClick={onClickCar}
        >
          <CarsIcon />
        </Button>

        <Button
          type="primary"
          onClick={onClickCustomer}
          className="[&_svg]:w-5 !bg-[#17a2b8] !rounded-none"
        >
          <FontAwesomeIcon icon={faUser} className="!h-5" />
        </Button>

        <Button
          type="primary"
          className="!rounded-none"
          onClick={onClickPayments}
        >
          <DollarIcon />
        </Button>

        <Button type="primary" onClick={mutate} className="!rounded-none">
          <PrintIcon />
        </Button>
      </div>
    </div>
  );
}

function Information({ calculations }) {
  const t = useTranslations("modals");
  const { balance, grand_total, paid_amount } = calculations || {};

  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-lg font-bold">
      <div>
        <span>{t("Paid:")}</span>
        <span className="font-medium pl-4">{paid_amount}</span>
      </div>
      <div>
        <span>{t("Total:")}</span>
        <span className="font-medium pl-4">{grand_total}</span>
      </div>
      <div className="text-[#ff283c]">
        <span>{t("Balance:")}</span>
        <span className="font-medium pl-4">{balance}</span>
      </div>
    </div>
  );
}

export default function ModalHeader({
  onClickPayments,
  onClickCustomer,
  calculations,
  onClickCar,
}) {
  const t = useTranslations("modals");

  return (
    <div className="grid grid-cols-3 items-start">
      <div className="text-3xl">{t("Job Card Details")}</div>
      <Actions
        onClickCar={onClickCar}
        onClickCustomer={onClickCustomer}
        onClickPayments={onClickPayments}
      />
      <Information calculations={calculations} />
    </div>
  );
}
