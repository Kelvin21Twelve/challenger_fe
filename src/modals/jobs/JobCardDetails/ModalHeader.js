import { Button } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSave, faUser } from "@fortawesome/free-regular-svg-icons";

import { CarsIcon } from "@/assets/icons/sidebar";
import { DollarIcon, PrintIcon } from "@/assets/icons/other";

function Actions({ onClickCar, onClickCustomer }) {
  return (
    <div className="flex items-center gap-0.5">
      <Button
        type="primary"
        className="!bg-[#28a745] !rounded-tr-none !rounded-br-none"
      >
        <FontAwesomeIcon icon={faSave} className="!h-5" />
      </Button>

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

      <Button type="primary" className="!rounded-none">
        <DollarIcon />
      </Button>

      <Button type="primary" className="!rounded-tl-none !rounded-bl-none">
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

export default function ModalHeader({ onClickCar, onClickCustomer }) {
  return (
    <div className="grid grid-cols-3 items-start">
      <div className="text-3xl">Job Card Details</div>
      <Actions onClickCar={onClickCar} onClickCustomer={onClickCustomer} />
      <Information />
    </div>
  );
}
